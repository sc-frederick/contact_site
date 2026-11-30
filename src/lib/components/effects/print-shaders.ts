/**
 * Fragment shaders for the printed artwork, written in GLSL ES 3.00.
 *
 * Every program receives the shared uniforms declared in `prelude`:
 * `u_resolution` in device pixels, `u_time` in seconds, `u_pointer` in
 * top-left UV space, `u_pointerStrength` easing from 0 to 1 while the pointer
 * is near the artwork, and `u_pixel` as the device pixel ratio. Colors match
 * the Mosaic Press tokens so the canvas lines up with the static SVG beneath.
 *
 * The artwork is drawn as fine engraved line work: hairlines measured in CSS
 * pixels and anti-aliased against their own screen-space derivative, so they
 * stay crisp at any size and never break into a dither pattern.
 */

/** The artwork recipes a shader surface can render. */
export type PrintScene = 'field' | 'signal';

const prelude = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_pointerStrength;
uniform float u_pixel;

out vec4 outColor;

const vec3 VIOLET = vec3(0.357, 0.247, 1.0);
const vec3 VIOLET_DEEP = vec3(0.227, 0.149, 0.78);
const vec3 GREEN = vec3(0.525, 0.957, 0.416);
const vec3 INK = vec3(0.063);
const vec3 PAPER = vec3(0.969, 0.945, 0.875);

// Coverage of lines at every integer of value, drawn width CSS pixels wide.
float hairline(float value, float width) {
  float distance = abs(fract(value + 0.5) - 0.5) / max(fwidth(value), 1e-5);
  float half_width = 0.5 * width * u_pixel;
  return 1.0 - smoothstep(half_width - 0.5, half_width + 0.5, distance);
}

vec2 uvFromFrag() {
  return vec2(gl_FragCoord.x / u_resolution.x, 1.0 - gl_FragCoord.y / u_resolution.y);
}
`;

/**
 * Violet paper engraved with slow contour lines, like the static ink strip.
 * Pale violet hairlines carry the texture; every fifth line is green. The
 * pointer lifts a soft swell that bends the lines beneath it.
 */
const field = /* glsl */ `${prelude}
void main() {
  vec2 uv = uvFromFrag();
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = uv * vec2(aspect, 1.0);
  float t = u_time * 0.6;
  vec2 delta = (uv - u_pointer) * vec2(aspect, 1.0);
  float swell = exp(-dot(delta, delta) * 12.0) * u_pointerStrength;

  float h = p.y * 2.2
    + 0.38 * sin(p.x * 1.4 + t * 0.22 + p.y * 0.9)
    + 0.12 * sin(p.x * 3.1 - t * 0.17 + 1.7)
    - swell * 0.35;

  float bands = h * 4.0;
  float minor = hairline(bands, 1.0);
  float accent = hairline(bands / 5.0 + 0.4, 1.25);

  vec3 color = mix(VIOLET, VIOLET_DEEP, smoothstep(0.0, 1.0, uv.y) * 0.22);
  color = mix(color, mix(VIOLET, PAPER, 0.45), minor * 0.4);
  color = mix(color, GREEN, accent * 0.9);
  outColor = vec4(color, 1.0);
}
`;

/**
 * Hairline green rings drifting out from the transmitter through ink, fading
 * with distance. The pointer nudges the source a little toward itself.
 */
const signal = /* glsl */ `${prelude}
void main() {
  vec2 uv = uvFromFrag();
  float aspect = u_resolution.x / u_resolution.y;
  vec2 origin = vec2(0.5, 0.71);
  vec2 center = mix(origin, clamp(u_pointer, vec2(0.15), vec2(0.85)), 0.2 * u_pointerStrength);
  float d = length((uv - center) * vec2(aspect, 1.0));

  float rings = hairline(d * 14.0 - u_time * 0.18, 1.0);
  float fade = smoothstep(0.03, 0.09, d) * (1.0 - smoothstep(0.15, 0.95, d));
  float core = 1.0 - smoothstep(0.012 - fwidth(d), 0.012, d);

  float value = rings * fade * 0.6 + core * 0.9;
  outColor = vec4(mix(INK, GREEN, value), 1.0);
}
`;

/** Fragment shader source keyed by artwork kind. */
export const printPrograms: Readonly<Record<PrintScene, string>> = {
  field,
  signal,
};
