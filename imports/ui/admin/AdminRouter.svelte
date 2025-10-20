<script lang="ts">
  import { Route } from 'tinro5'

  // Layouts
  import Default from './layout/Default.svelte'

  // Pages
  import Dashboard from './pages/Dashboard.svelte'
  import Users from './pages/Users.svelte'
</script>

<Default>
  {/* @ts-ignore */ null}
  <Route path="/dashboard">
    <Dashboard />
  </Route>

  {/* @ts-ignore */ null}
  <Route path="/users">
    <Users />
  </Route>
</Default>
