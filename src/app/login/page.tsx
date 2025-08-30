'use client';

import React, { useState } from 'react';
import styles from './LoginPage.module.css';

import { login, requestOneTimePassword } from '@/app/login/actions/auth';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [otp,   setOtp  ] = useState("");

  return (
    <form action={login}>
      <label htmlFor='email'>Email</label>
      <input id='email' name="email" type='email' value={email} onChange={e => setEmail(e.target.value)}/>
     
      <label htmlFor='otp'>One Time Password</label>
      <input id='otp' name="otp" type='text' value={otp} onChange={e => setOtp(e.target.value)}/>
      
      <button formAction={requestOneTimePassword}>Request OTP</button>
        
      <button type='submit'>Submit</button>       
    </form>
  );
}

