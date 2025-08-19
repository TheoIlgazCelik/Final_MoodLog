'use client'

import { signin } from '@/app/actions/auth';
import { useActionState } from 'react';

export default function SignupForm() {
  const [state, action, pending] = useActionState(signin, undefined);
  
  return (
    <form action={action}>
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" placeholder="Email"/>
      </div>
      {state?.errors?.email && <p>{state.errors.email}</p>}
  
      <div>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" />
      </div>
      {state?.errors?.password && ( 
        <div>
          <p>Password must:</p>
          <ul>
            {state.errors.password.map((error) => (
              <li key={error}>- {error}</li>
            ))}
          </ul>
        </div>
      )}

      {state?.errors?.misc && <p>{state.errors.misc}</p>}
      
      <button disabled={pending} type="submit">Sign Up</button>
    </form>
  );
}
