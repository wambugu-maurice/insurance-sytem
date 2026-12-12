import { db } from "@/firebase"
import useUser from "@/hooks/useUser"
import { collection, getCountFromServer,  query, where } from "firebase/firestore"
import { useEffect, useState } from "react"

function PendingProviders() {
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const[pendingProviders,setPendingProviders]=useState([])
    const{loggedInUser,loading:userLoading}=useUser()

    useEffect(()=>{
        async function fetchProviders() {
            setError("")
            setLoading(true)
            if (userLoading) return
            if (!loggedInUser?.userName) {
                setPendingProviders([])
                setLoading(false)
                return
            }
        try {
            const dataQuery = query(collection(db,"providers"),
                            where("belongsTo","==",loggedInUser.userName),
                            where("status","==","pending"))
            const snaphot = await getCountFromServer(dataQuery)
            setPendingProviders(snaphot.data().count ?? 0) 
            
        } catch (err) {
            setError(err.message)
            
        }finally{
            setLoading(false)
        }         
        }
        fetchProviders()  
    },[loggedInUser,userLoading])
  return (
        <div className="bg-[#238B45] w-60 h-35 items-center rounded-[10px] text-white">
            {loading && <p className="flex items-center justify-center pt-10">Feching data...</p>}
            { error ? <p>{error.message}</p>:
            (<div className="flex flex-col justify-center items-center ">
                <h2 className="mt-10 font-bold text-3xl ">{pendingProviders}</h2>
                <p>Provider(s) pending approval</p>
            </div>
            )}  
        </div>
  )
}

export default PendingProviders