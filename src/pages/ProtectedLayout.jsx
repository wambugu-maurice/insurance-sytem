import { db } from "@/firebase"
import { getAuth, onAuthStateChanged } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { SpinnerSize } from "@/components/sharedComponents/Loader"
import { useEffect, useState } from "react"
import { Navigate, Outlet } from "react-router-dom"

function ProtectedLayout({allowdRoles}) {
  const[loading,setLoading]=useState(true)
  const[error,setError]=useState("")
  const[loggedUser,setLoggedUser]=useState(null)

  const auth = getAuth()
  
  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,async(user)=>{
      if(!user){
        setLoggedUser(null)
        setLoading(false)
        return
      }
      
      const userRef = doc(db,"users",user.uid);
      const snapshot = await getDoc(userRef)

      if(!snapshot.exists()){
        setLoggedUser(null)
        setLoading(false)
      }

      setLoggedUser({uid: user.uid,...snapshot.data()});
      setLoading(false)
    },(err)=>{
      setError(err.message)
    })

    return ()=> unsubscribe()
  },[auth])

  if(loading) return <SpinnerSize />
  if(!loggedUser) return <Navigate to='/login' replace />
  if(!allowdRoles.includes(loggedUser.role)){
    return <Navigate to='/unathourized' replace={true} />
  }
  return (
    <>
      { error && <p>{error.message}</p>}
      <Outlet />
    </>
  )
}

export default ProtectedLayout