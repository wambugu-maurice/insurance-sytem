import { db } from "@/firebase"
import { collection, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"

function TotalOrganizations() {
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const[total,setTotal]=useState([])

    useEffect(()=>{
        setLoading(true)
        setError("")
        const querySnap = collection(db,"organizations");
        const unsubscribe = onSnapshot(querySnap,(snapshot)=>{
            if(snapshot.empty){
                setTotal([])
                setLoading(false)
                return 
            }
            setTotal(snapshot.size)
            setLoading(false)
        },(err)=>{
            setError(err.message)
        })
        return ()=> unsubscribe()
    },[])
  return (
        <div className="bg-[#238B45] w-60 h-35 m-5 items-center rounded-[10px] text-white">
            {loading && <p>Feching data...</p>}
            { error ? <p>{error.message}</p>:
            (<div className="flex flex-col justify-center items-center ">
                <h2 className="mt-10 font-bold text-3xl ">{total}</h2>
                <p>Registered organizations</p>
            </div>
            )}  
        </div>

  )
}

export default TotalOrganizations