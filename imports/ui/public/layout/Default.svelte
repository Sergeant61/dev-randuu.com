<script lang="ts">
  import Navbar from '../../common/components/Navbar.svelte'
  import type { Snippet } from 'svelte'

  interface IProps {
    children: Snippet
  }

  let { children }: IProps = $props()
</script>

<header class="grow-0">
  <Navbar />
</header>

<main class="grow flex flex-col">
  {@render children()}
</main>
