import { db } from "@/firebase"
import useUser from "@/hooks/useUser"
import { collection, getCountFromServer, query, where} from "firebase/firestore"
import { useEffect, useState } from "react"

function InsuredClients() {
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const[activeClients,setActiveClients]=useState([])
    const{loggedInUser}=useUser()


    useEffect(()=>{
        async function fetchAtiveUsers (){
            setError("")
            setLoading(true)
            try {
                const insuredRef = query(collection(db,"insuredClients"),
                                    where("belongsTo","==",loggedInUser?.userName))

                const total = await getCountFromServer(insuredRef)
                setActiveClients(total.data().count ?? 0)
                
            } catch (err) {
                setError(err.message)
                
            }finally{
                setLoading(false)
            }     
        }
        fetchAtiveUsers()
    },[loggedInUser?.userName])
  return (
    <div className="bg-[#238B45] w-60 h-35 items-center rounded-[10px] text-white">
            {loading && <p className="flex items-center justify-center pt-10">Feching data...</p>}
            { error ? <p>{error.message}</p>:
            (<div className="flex flex-col justify-center items-center ">
                <h2 className="mt-10 font-bold text-3xl ">{activeClients}</h2>
                <p>Insured client(s)</p>
            </div>
            )}  
        </div>
  )
}

export default InsuredClients