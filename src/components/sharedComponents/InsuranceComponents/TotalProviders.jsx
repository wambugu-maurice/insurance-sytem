import { db } from "@/firebase"
import useUser from "@/hooks/useUser"
import { collection, getCountFromServer,query, where } from "firebase/firestore"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

function TotalProviders() {
  const[loading,setLoading]=useState(false)
  const[error,setError]=useState("")
  const[activeProviders,setActiveProviders]=useState([])
  const{loggedInUser,loading:userLoading}=useUser()

  useEffect(()=>{
    async function fetchData() {
      setError("")
      setLoading(true)
      if (!loggedInUser?.userName) {
        setActiveProviders([])
        setLoading(false)
        return
      }
      try {
        const fetchQuery = query(collection(db,"providers"),
                            where("belongsTo","==",loggedInUser.userName),
                            where("status","==","active"))
      const snapshot = await getCountFromServer(fetchQuery);
      
      setActiveProviders(snapshot.data().count ?? 0)
      } catch (err) {
        setError(err.message)
        toast.error(err.message)
        
      }finally{
        setLoading(false)
      }}
    if (!userLoading) {
      fetchData()
    }
  },[loggedInUser,userLoading])
  return (
    <div className="bg-[#238B45] w-60 h-35 items-center rounded-[10px] text-white ml-4">
            {loading && <p className="flex items-center justify-center pt-10">Feching data...</p>}
            { error ? <p>{error.message}</p>:
            (<div className="flex flex-col justify-center items-center ">
                <h2 className="mt-10 font-bold text-3xl ">{activeProviders}</h2>
                <p>Active Provider(s)</p>
            </div>
            )}  
        </div>
  )
}

export default TotalProviders