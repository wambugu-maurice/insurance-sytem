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
import { collection, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"

function SysAdminLogs() {
  const[loading,setLoading]=useState(false)
  const[error,setError]=useState("")
  const[data,setData]=useState([])

  useEffect(()=>{
    async function fetch() {
      setError("")
      setLoading(true)
      try {
            const adminSnap = collection(db,"SysAdminLogs");
             const unsubscribe = onSnapshot(adminSnap,async(snapshot)=>{
            if(snapshot.empty){
              setData([])
              setError("No logs found in the database")
              setLoading(false)
              return
            }
            const fetchedData = snapshot.docs.map((snap)=>({id: snap.id,...snap.data()}))
            setData(fetchedData)
            setLoading(false)
          },(err)=>{
            setError(err.message)
          })
        return ()=>unsubscribe()
      } catch (err) {
        setError(err.message)  
      }finally{
        setLoading(false)
      }
      
    }
    fetch()
  },[])

  let rowNo = 1;
  return (
    <section className="w-full flex flex-col h-full">
      {
        loading && <p className="flex flex-col items-center justify-center">Fetching data...</p>
      }
      {
        error && <p className="flex flex-col items-center justify-center text-red-400">{error}</p>
      }
      {
        data.length <= 0 ? (
          <TableRow className="flex flex-col items-center justify-center h-full text-5xl">
                <TableCell>
                  No sytem logs
                </TableCell>
              </TableRow>
        ):(
          <Table className='mt-10 cursor-pointer bg-[#74C476] w-5/6 ml-5'>
            <TableCaption>System audit logs.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>No</TableHead>
                <TableHead >Action</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {
                data.map((log)=>(
                    <TableRow key={log.id}>
                      <TableCell>{ rowNo ++}</TableCell>
                      <TableCell >{log.action}</TableCell>
                      <TableCell>{formatDate(log.createdAt)}</TableCell>
                      <TableCell>{log.description}</TableCell>
                      <TableCell>{log.performedBy.role}</TableCell>
                      <TableCell >{log.performedBy.userName}</TableCell>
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

export default SysAdminLogs