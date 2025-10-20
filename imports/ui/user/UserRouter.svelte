<script lang="ts">
  import { Route } from 'tinro5'

  // Layouts
  import Default from './layout/Default.svelte'

  // Pages
  import Profile from './pages/Profile.svelte'
  import Security from './pages/Security.svelte'
</script>

{/* @ts-ignore */ null}
<Route path="/profile">
  <Default>
    <Profile />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route path="/security">
  <Default>
    <Security />
  </Default>
</Route>
