// components/SignupForm.tsx
'use client';
import { useState } from 'react';
import { Form, useForm } from 'react-hook-form';

export default function SignupForm() {
    const { register, control ,watch} = useForm()
    const userEmailMain = watch("email");

  return (
          <div className='max-w-72 mx-auto py-20 h-screen'>
            <h2 className='text-2xl font-semibold text-center mb-8'>Sign up My todo</h2>
      <Form
      action="http://localhost:5000/signup" 
      encType={'application/json'} 
      onSuccess={(value) => {
        alert("Your application is updated.")
        localStorage.setItem("userSession", JSON.stringify(userEmailMain));
      }}
      onError={() => {
        alert("Submission has failed.")
      }}
      control={control}
    >
            <div className='flex flex-col gap-4'>
                <div className=''>
                <label className="block mb-2.5 text-sm font-medium text-heading">First name</label>
      <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="John" {...register("name", { required: true })} />
            </div>
               <div>
                 <label className="block mb-2.5 text-sm font-medium text-heading">Email Address</label>
      <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="user@gmail.com" {...register("email", { required: true })} />
               </div>
               <div>
                 <label className="block mb-2.5 text-sm font-medium text-heading">Password</label>
      <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="****" {...register("password", { required: true })} />
               </div>
      <button className="text-white bg-gray-500 box-border border border-transparent hover:bg-dark-strong focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Sign Up</button>
            </div>
    </Form>
      </div>
  )
}

