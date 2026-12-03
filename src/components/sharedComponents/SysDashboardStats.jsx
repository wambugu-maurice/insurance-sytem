import { db } from "@/firebase"
import { collection, onSnapshot, } from "firebase/firestore"
import { useEffect, useState } from "react"

function SysDashboardStats() {
    const[active,setActive]=useState([])
    const[pending,setPending]=useState([])
    
    useEffect(()=>{
        const orgSnap = collection(db,"organizations")
        const unsub = onSnapshot(orgSnap,async(snapshot)=>{
            const activeOrgs = snapshot.docs.filter((doc)=>
            doc.data().status === "active").length
            setActive(activeOrgs)

            const pendingOrgs = snapshot.docs.filter((doc)=>
            doc.data().status === "pending").length
            setPending(pendingOrgs)
        })
        return ()=> unsub()
    },[])
  return (
    <section className="flex">
        <div className="bg-[#238B45] w-60 h-35 m-5 items-center rounded-[10px] text-white">
            <div className="flex flex-col justify-center items-center ">
                <h2 className="mt-10 font-bold text-3xl ">{active}</h2>
                <p>Active organizations</p>
            </div>
        </div>
        <div className="bg-[#F4B942] w-60 h-35 m-5 items-center rounded-[10px]">
            <div className="flex flex-col justify-center items-center ">
                <h2 className="mt-10 font-bold text-3xl ">{pending}</h2>
                <p className="max-w-55 pl-4">Organizations pending approval</p>
            </div>
        </div>
    </section>
    
  )
}

export default SysDashboardStats