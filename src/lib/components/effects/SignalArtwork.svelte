<script lang="ts">
  import ShaderSurface from './ShaderSurface.svelte';
  import { getMotion } from './motion.svelte.ts';

  let { sent }: { sent: boolean } = $props();

  const motion = getMotion();
</script>

<div
  class="signal-artwork"
  data-sent={sent}
  data-motion={motion.motionAllowed}
  aria-hidden="true"
>
  <svg viewBox="0 0 420 240" class="print-artwork">
    <g fill="none" stroke="#86f46a" stroke-width="1"
      >{#each [30, 60, 90, 120, 150, 180] as r, i (r)}<circle
          cx="210"
          cy="170"
          {r}
          opacity={0.55 - i * 0.08}
        />{/each}</g
    >
    <circle cx="210" cy="170" r="5" fill="#86f46a" opacity="0.9" />
  </svg>
  <ShaderSurface scene="signal" />
  <span class="signal-outgoing"></span>
</div>
