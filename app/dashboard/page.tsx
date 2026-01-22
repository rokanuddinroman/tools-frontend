"use client"

import Navbar from "@/components/Navbar";
import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Form, useForm } from "react-hook-form";

export default function Dashboard(){

    const [todos, setTodos] = useState(null);
    const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/todos');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setTodos(result);
        alert(null);
      } catch (err) {
        alert(err.message);
        setTodos(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

  }, []);

  
      const { register, handleSubmit } = useForm()
const onSubmit = handleSubmit((data) => {
    data.isCompleted=false;
    data.userEmail=localStorage.getItem("userSession")
console.log(data)
const todo=data

    async function pushItemToBackend(item) {
  try {
    const response = await fetch('http://localhost:5000/todos', {
      method: 'POST', 
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(item)
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const result = await response.json();
    console.log('Success:', result);

  } catch (error) {
    console.error('Error:', error);
  }
}

pushItemToBackend(todo)
})



    return(
        <div><Navbar/>
            <div className="max-w-5xl mx-auto mt-8">
            <h2 className="text-center mb-8 text-3xl font-medium">Add your todos</h2>
            <form  onSubmit={onSubmit}
    >
            <div className='flex flex-col gap-4 mb-4' >
                <div className=''>
                <label className="block mb-2.5 text-sm font-medium text-heading">Add todos</label>
      <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="John" {...register("todo", { required: true })} />
            </div>
      <button className="text-white bg-gray-500 box-border border border-transparent hover:bg-dark-strong focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Add item</button>
            </div>
    </form>
            <div className="grid grid-cols-2 gap-4 min-h-60">
                <div className="rounded-sm bg-gray-200 p-2 flex flex-col gap-4">
                    <div className="bg-white rounded-sm p-4 flex justify-between items-center font-medium">
                    To study
                        <div className="flex items-center gap-2">
                            <div className="h-10 w-10 rounded-full flex items-center justify-center bg-red-200"><X color="red" size={23}/></div>
                            <div className="h-10 w-10 rounded-full flex items-center justify-center bg-green-200"><Check  color="green" size={23}/></div>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="rounded-sm bg-gray-200 p-2 flex flex-col gap-4">
                    <div className="bg-green-100 rounded-sm p-4 flex justify-between items-center font-medium">
                    To study
                    <div className="text-sm italic">Completed</div>
                    </div>
                </div>
                </div>
            </div>
        </div>
        </div>
    )
}