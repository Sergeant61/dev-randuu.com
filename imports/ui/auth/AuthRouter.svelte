<script lang="ts">
  import { Route } from 'tinro5'

  // Layouts
  import Default from './layout/Default.svelte'

  // Pages
  import Login from './pages/SignIn.svelte'
  import SignUp from './pages/SignUp.svelte'
  import ForgotPassword from './pages/ForgotPassword.svelte'
  import ResetPassword from './pages/ResetPassword.svelte'
  import VerifyEmail from './pages/VerifyEmail.svelte'
  import SetPassword from './pages/SetPassword.svelte'
</script>

{/* @ts-ignore */ null}
<Route path="/sign-in">
  <Default>
    <Login />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route path="/sign-up">
  <Default>
    <SignUp />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route path="/forgot-password">
  <Default>
    <ForgotPassword />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route path="/reset-password">
  <Default>
    <ResetPassword />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route path="/verify-email">
  <Default>
    <VerifyEmail />
  </Default>
</Route>

{/* @ts-ignore */ null}
<Route path="/set-password">
  <Default>
    <SetPassword />
  </Default>
</Route>
