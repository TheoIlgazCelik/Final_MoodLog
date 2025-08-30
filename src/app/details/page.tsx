'use client';

import { useState } from 'react';

import { updateDetails  } from '@/app/details/actions/details';

export default function UpdateDetailsPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName , setLastName ] = useState('');
  
  return (
    <form action={updateDetails}>
      <label htmlFor='firstName'>First Name</label>
      <input id='firstName' name='firstName' type='text' onChange={e => setFirstName(e.target.value)}/>

      <label htmlFor='lastName'>Last Name</label>
      <input id='lastName' name='lastName' type='text' onChange={e => setLastName(e.target.value)}/>  
    
      <button type='submit'>Submit</button>
    </form>
  );
}
