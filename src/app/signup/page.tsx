"use client";

import React, { useState } from 'react';
import { requestOneTimePassword, createAccount } from '@/app/signup/actions/auth';

export default function SignUpPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName,  setLastName] = useState("");
    const [email,     setEmail] = useState("");
    const [otp,       setOtp] = useState("");

    return (
      <form action={createAccount}>

        <label htmlFor="First Name">First Name</label>
        <input id="First Name" name="firstname" type='text' value={firstName} onChange={e => setFirstName(e.target.value)}/>

        <label htmlFor='Last Name'>Last Name</label>
        <input id="Last Name" name="lastname"type='text' value={lastName} onChange={e => setLastName(e.target.value)}/>

        <label htmlFor='email'>Email</label>
        <input id='email' name="email" type='email' value={email} onChange={e => setEmail(e.target.value)}/>

        <label htmlFor='OTP'>One Time Password</label>
        <input id='OTP' name="otp" type='text' value={otp} onChange={e => setOtp(e.target.value)}/>
        
        <button formAction={requestOneTimePassword}>Request OTP</button>
        
        <button type='submit'>Submit</button>       
      </form>
    );
};
