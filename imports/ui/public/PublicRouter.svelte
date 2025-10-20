<script lang="ts">
  import { Route } from 'tinro5'

  // Layouts
  import Default from './layout/Default.svelte'

  // Pages
  import Home from './pages/Home.svelte'
  import About from './pages/About.svelte'
  import Privacy from './pages/Privacy.svelte'
</script>

{/* @ts-ignore */ null}
<Route path="/">
  <Default>
    <Home />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route fallback>
  <h4>404</h4>
</Route>

{/* @ts-ignore */ null}
<Route path="/about">
  <Default>
    <About />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route path="/privacy">
  <Default>
    <Privacy />
  </Default>
</Route>
