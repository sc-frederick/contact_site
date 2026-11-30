<script lang="ts">
  import PortraitDuotone from './PortraitDuotone.svelte';

  let { src, alt }: { src: string; alt: string } = $props();
</script>

<!-- The portrait is printed in ink on paper; hovering the tile brings back the
     photograph's colour. -->
<div class="portrait-reveal">
  <img
    {src}
    {alt}
    width="960"
    height="960"
    fetchpriority="high"
    class="h-full w-full object-cover"
  />
  <PortraitDuotone {src} />
</div>
