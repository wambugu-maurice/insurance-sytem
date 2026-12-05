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
import { collection, doc, onSnapshot, updateDoc } from "firebase/firestore"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

function PendingOrganizations() {
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const[pendingOrgs,SetPendingOrgs]=useState([])

    useEffect(()=>{
        async function fetchData() {
            setError("")
            setLoading(true)
            try {
                const orgsSnap = collection(db,"organizations");
                const unsubscribe = onSnapshot(orgsSnap,(snapshot)=>{
                    if(snapshot.empty){
                        SetPendingOrgs([])
                        setError("No Pending organizations")
                        return
                    }
                    const data = snapshot.docs.map((snap)=>({id: snap.id,...snap.data()}))
                    SetPendingOrgs(data)
                    setLoading(false)

                },(err)=>{
                    setError(err.message)
                })
                return ()=> unsubscribe()
            } catch (err) {
                setError(err.message)
                
            }finally{
                setLoading(false)
            }
            
        }
        fetchData()
    },[])

    async function handleUpdate(id){
        setError("")
        setLoading(true)
        try {
            const colSnap =  doc(db,"organizations",id);
            await updateDoc(colSnap,{status: "active"})
            toast.success("Organization activated!")    
        } catch (err) {
            setError(err.message)
            console.error(err.message)
            toast.error("Failed to update",err)   
        }  finally{
            setLoading(false)
        }  
    }

    const filtered = pendingOrgs.filter((org)=> org.status === "pending")
    let rowNo = 1;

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
                <Table className="mt-10 text-white">
                    <TableCaption className='text-black'>Pending approvals.</TableCaption>
                    <TableHeader>
                        <TableRow >
                        <TableHead className="text-white font-bold">No</TableHead>
                        <TableHead className="text-white font-bold">Name</TableHead>
                        <TableHead className="text-white font-bold">Registered on</TableHead>
                        <TableHead className="text-white font-bold">Type</TableHead>
                        <TableHead className="text-white font-bold">Status</TableHead>
                        <TableHead className="text-white font-bold">Action</TableHead>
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
                                    <TableCell>{org.status}</TableCell>
                                    <TableCell>
                                        <button className="bg-[#238b45] p-3 rounded-[10px]" disabled={loading} onClick={()=>handleUpdate(org.id)}>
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

export default PendingOrganizations