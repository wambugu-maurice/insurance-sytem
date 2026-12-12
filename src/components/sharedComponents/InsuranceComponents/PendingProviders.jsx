import { db } from "@/firebase"
import useUser from "@/hooks/useUser"
import { collection, onSnapshot, query, where } from "firebase/firestore"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

function PendingProviders() {
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const[pendingProviders,setPendingProviders]=useState([])
    const{loggedInUser,loading:userLoading}=useUser()

    useEffect(()=>{
        setError("")
        setLoading(true)
        if (userLoading) return
        if (!loggedInUser?.userName) {
            setPendingProviders([])
            setLoading(false)
            return
        }
        
        const dataQuery = query(collection(db,"organizations"),
                            where("belongsTo","==",loggedInUser.userName),
                            where("status","==","pending"))
        const unsubscribe = onSnapshot(dataQuery,async (snapshot) => {
            if(snapshot.empty){
                setPendingProviders([])
                setLoading(false)
                return}
                setPendingProviders(snapshot.docs.map((snap)=>
                ({id: snap.id,...snap.data()})))
                setLoading(false)    
            },(err)=>{
                setError(err.message)
                toast.error(err.message)
            }) 
        return ()=> unsubscribe()
    },[loggedInUser,userLoading])
  return (
        <div className="bg-[#238B45] w-60 h-35 items-center rounded-[10px] text-white">
            {loading && <p>Feching data...</p>}
            { error ? <p>{error.message}</p>:
            (<div className="flex flex-col justify-center items-center ">
                <h2 className="mt-10 font-bold text-3xl ">{pendingProviders.length}</h2>
                <p>Provider(s) pending approval</p>
            </div>
            )}  
        </div>
  )
}

export default PendingProviders