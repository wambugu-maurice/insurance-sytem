import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { db } from "@/firebase"
import formatDate from "@/hooks/useDate"
import { collection, doc,onSnapshot, query, updateDoc } from "firebase/firestore"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

function ApproveProvider() {
  const[loading,setLoading]=useState(false)
  const[error,setError]=useState("")
  const[pending,setPending]=useState([])

  useEffect(()=>{
    async function fetchPending() {
      setLoading("")
      setError("")

      const pendingQuery = query(collection(db,"providers"))
      const unsubscribe = onSnapshot(pendingQuery,async(snapshot)=>{
        if(snapshot.empty){
          setPending([])
          return}
          setPending(snapshot.docs.map((snap)=>({id: snap.id,...snap.data()})))
        },(err)=>{
          setError(err.message)
        })
      
      return ()=> unsubscribe()
    }
    fetchPending()
  },[])

  async function handleUpdate(id){
    setError("")
    setLoading(true)

    try {
      const updateQuery = doc(db,"providers",id)
      await updateDoc(updateQuery,{status:"active"})
      toast.success("Provider approved!")  
    } catch (err) {
      setError(err.message)
      toast.error(err.message || "Failed to update")
    }finally{
      setLoading(false)
    } 
  }

  const filtered = pending.filter((provider)=> provider.status === "pending")
  let rowNo = 1
  return (
   <section>
        { loading && <p className="text-xl">Fetching...</p>}
        {error && <p>{error}</p>}
        {
            filtered.length <= 0 ? (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell colSpan={5} className="text-center">
                            All good. No pending approvals
                        </TableCell>
                    </TableRow>
                    </TableBody>
                </Table>
            ):(
                <Table className="text-black bg-[#EDF8E9] mt-10 w-250 ml-5">
                    <TableCaption className='text-black'>Pending approvals.</TableCaption>
                    <TableHeader>
                        <TableRow >
                        <TableHead className="font-bold">No</TableHead>
                        <TableHead className="font-bold">Name</TableHead>
                        <TableHead className="font-bold">Registered on</TableHead>
                        <TableHead className="font-bold">Type</TableHead>
                        <TableHead className="font-bold">Code</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                        <TableHead className="font-bold">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {
                            filtered.map((org)=>(
                                <TableRow key={org.id} >
                                    <TableCell>{rowNo ++}</TableCell>
                                    <TableCell>{org.organizationName}</TableCell>
                                    <TableCell>{formatDate(org.createdOn)}</TableCell>
                                    <TableCell>{org.organizationType}</TableCell>
                                    <TableCell>{org.organizationCode}</TableCell>
                                    <TableCell className={org.status === "pending" ? "text-red-500" : "text-black"}>{org.status}</TableCell>
                                    <TableCell>
                                        <button className="bg-[#238b45] p-3 rounded-[10px] text-white" disabled={loading} onClick={()=>handleUpdate(org.id)}>
                                            {loading ? "Updating...":"Activate"}
                                        </button>
                                    </TableCell>
                                </TableRow>
                            ))
                        }
                    </TableBody>
                </Table>
            )
        }
    </section>
  )
}

export default ApproveProvider