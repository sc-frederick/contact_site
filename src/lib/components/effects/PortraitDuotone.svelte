<script lang="ts">
  let { src }: { src: string } = $props();

  const id = $props.id();

  const filterId = `portrait-duotone-${id}`;
</script>

<div class="portrait-print" aria-hidden="true">
  <svg class="portrait-filter" width="0" height="0" focusable="false">
    <defs>
      <filter
        id={filterId}
        x="0"
        y="0"
        width="100%"
        height="100%"
        color-interpolation-filters="sRGB"
      >
        <feColorMatrix
          type="matrix"
          values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0"
        />
        <!-- A gentle S-curve from ink (#101010) to warm paper (#f7f1df). -->
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.063 0.199 0.516 0.806 0.969" />
          <feFuncG type="table" tableValues="0.063 0.195 0.504 0.786 0.945" />
          <feFuncB type="table" tableValues="0.063 0.185 0.469 0.729 0.875" />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
  <img
    {src}
    alt=""
    width="960"
    height="960"
    decoding="async"
    class="h-full w-full object-cover"
    style:filter={`url(#${filterId})`}
  />
</div>
