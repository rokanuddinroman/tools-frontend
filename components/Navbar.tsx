import { useEffect, useState } from "react"

export default function Navbar(){
    const [userEmail, setUserEmail]=useState("")
    useEffect(()=>{
        const user=localStorage.getItem("userSession")
        setUserEmail(user || "")
    },[])
    return(
        <div className="flex items-center justify-between p-4">
            <div>My todos</div>
            <div>{userEmail}</div>
        </div>
    )
}