<script lang="ts">
  import ShaderSurface from './ShaderSurface.svelte';

  let { class: className = '' }: { class?: string } = $props();
</script>

<div class={`ink-artwork ${className}`} aria-hidden="true">
  <svg
    viewBox="0 0 600 200"
    preserveAspectRatio="xMidYMid slice"
    class="print-artwork"
  >
    <rect width="600" height="200" fill="#5b3fff" />
    <g fill="none"
      >{#each Array.from({ length: 20 }, (_, i) => i) as i (i)}<path
          d={`M-40 ${i * 12 - 20}C140 ${i * 12 - 44} 260 ${i * 12 + 18} 400 ${i * 12 - 6}S560 ${i * 12 - 30} 640 ${i * 12 - 14}`}
          stroke={i % 5 === 2 ? '#86f46a' : '#a796ff'}
          stroke-width={i % 5 === 2 ? 1.25 : 1}
          vector-effect="non-scaling-stroke"
          opacity={i % 5 === 2 ? 0.9 : 0.6}
        />{/each}</g
    >
  </svg>
  <ShaderSurface scene="field" />
</div>
