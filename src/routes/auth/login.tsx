import { signIn } from '@/server/rpc/authRpc';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/auth/login')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json();
        return await signIn(body);
      },
    },
  },
  component: LoginComponent,
})

function LoginComponent() {
  return (
    <form method='POST'>
      <label htmlFor='email'>Email</label>
      <input type='email' id='email' />

      <label htmlFor='password'>Password</label>
      <input type='password' id='password' />

      <input type="submit" />
    </form>
  );
}
