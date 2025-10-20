<script lang="ts">
  import { fade } from 'svelte/transition'
  import { Spinner } from 'flowbite-svelte'
  import loadingOverlay from '../../stores/loading-overlay'
</script>

{#if $loadingOverlay}
  <div class="loading-overlay" transition:fade>
    <Spinner size="8" />
  </div>
{/if}

<style>
  .loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  }
</style>
