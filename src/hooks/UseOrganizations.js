import { db } from "@/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function useOrganizations(){
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const[data,setData]=useState([])

    useEffect(()=>{
            setError("")
            setLoading(true)
            const orgSnap = collection(db,"organizations");
            const unsubscribe = onSnapshot(orgSnap,(snapshot)=>{
                if(snapshot.empty){
                    setData([])
                    setLoading(false)
                    return

                }
                const fetchedData = snapshot.docs.map((snap)=>({id: snap.id,...snap.data()}))
                setData(fetchedData)
                setLoading(false)

            },(err)=>{
                setError({general: err.message})
                toast.error(err.message)
            }
        )
        return ()=> unsubscribe()
    },[])
    return {data,error,loading}
}