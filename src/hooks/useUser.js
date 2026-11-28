import { db } from "@/firebase"
import { getAuth, onAuthStateChanged } from "firebase/auth"
import { collection, doc, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"



function useUser() {
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState("")
    const[loggedInUser,setLoggedInUser]=useState(null)

    const auth = getAuth()

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,user => {
            if(!user){
                setLoggedInUser(null)
                setLoading(false)
                return
            }
            if(user){
                const userRef = doc(doc(collection(db,"users",user.uid)))
                onSnapshot(userRef,snap => {
                    setLoggedInUser( snap.exists() ? {id: user.uid , ...snap.data()} : null)
                    setLoading(false)
                })
            }
        },(err)=>{
            setError(err.message)
        })

        return ()=> unsubscribe()
    },[auth])
  return {loggedInUser , loading, error}
}

export default useUser