<script lang="ts">
  import { Route } from 'tinro5'

  // Routers
  import PublicRouter from './public/PublicRouter.svelte'
  import AdminRouter from './admin/AdminRouter.svelte'
  import AuthRouter from './auth/AuthRouter.svelte'
  import UserRouter from './user/UserRouter.svelte'

  // Components
  import LoadingOverlay from './common/components/LoadingOverlay.svelte'
</script>

<PublicRouter />

{/* @ts-ignore */ null}
<Route path="/admin/*">
  <AdminRouter />
</Route>

{/* @ts-ignore */ null}
<Route path="/auth/*">
  <AuthRouter />
</Route>

{/* @ts-ignore */ null}
<Route path="/user/*">
  <UserRouter />
</Route>

<LoadingOverlay />
