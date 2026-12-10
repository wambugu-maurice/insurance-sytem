import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { db } from "@/firebase"
import useUser from "@/hooks/useUser"
import { collection, getDocs, query, where } from "firebase/firestore"
import { Section } from "lucide-react"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

function ActiveProviders() {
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
        const fetchQuery = query(collection(db,"organizations"),
                            where("belongsTo","==",loggedInUser.userName),
                            where("status","==","active"))
      const snapshot = await getDocs(fetchQuery);
      setActiveProviders(snapshot.docs.map((snap)=>({id: snap.id,...snap.data()})))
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
  console.log(activeProviders)
 
  return (
    <Section>
      {
        activeProviders.length === 0 ?
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No active providers</TableHead>
            </TableRow>
          </TableHeader>
        </Table> 
        :
        
          <Table>
            <TableCaption>A list of your active providers.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead >Name</TableHead>
                <TableHead>Provider code</TableHead>
                <TableHead>Phone number</TableHead>
                <TableHead >Status</TableHead>
              </TableRow>
            </TableHeader>
              { activeProviders.map((active)=>(
             <TableBody key={active.id}>
               <TableRow key={active.id}>
                <TableCell >{active.organizationName}</TableCell>
                <TableCell>{active.organizationCode}</TableCell>
                <TableCell>{active.organizationPhone}</TableCell>
                <TableCell>{active.status}</TableCell>
              </TableRow>
            </TableBody>
              ))}
          </Table>
      
      }
    </Section>
  )
}

export default ActiveProviders