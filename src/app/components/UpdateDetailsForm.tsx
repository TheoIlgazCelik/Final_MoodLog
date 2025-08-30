'use client';

import { useState } from 'react';
import { updateDetails } from '@/app/details/actions/details'; 

interface User {
  firstName: string;
  lastName: string;
}

interface ClientComponentProps {
  user: User | null;
}

export default function UpdateDetailsForm({ user }: ClientComponentProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName , setLastName ] = useState('');
  
  return (
    <form action={updateDetails}>
      <label htmlFor='firstName'>First Name</label>
      <input id='firstName' name='firstName' type='text' value={user?.firstName}  onChange={e => setFirstName(e.target.value)}/>

      <label htmlFor='lastName'>Last Name</label>
      <input id='lastName' name='lastName' type='text' value={user?.lastName} onChange={e => setLastName(e.target.value)}/>  
    
      <button type='submit'>Submit</button>
    </form>
  );
}
