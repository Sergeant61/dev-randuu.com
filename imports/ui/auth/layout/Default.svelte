<script lang="ts">
  import Footer from '../../common/components/Footer.svelte'
  import type { Snippet } from 'svelte'

  interface IProps {
    children: Snippet
  }

  let { children }: IProps = $props()
</script>

<header class="grow-0"></header>

<main class="grow flex flex-col">{@render children()}</main>

<footer class="grow-0"><Footer /></footer>
