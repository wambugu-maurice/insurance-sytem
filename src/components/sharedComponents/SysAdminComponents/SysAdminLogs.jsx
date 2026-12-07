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

import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
} from "firebase/firestore"

import { useEffect, useState } from "react"

function SysAdminLogs() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [data, setData] = useState([])
  const [lastDoc, setLastDoc] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)

  
 async function fetchLogs() {
  setLoading(true)
  setError("")
  try {
    const fetchQuery = query(collection(db,"SysAdminLogs"),
                              orderBy("createdAt","desc"),limit(10))
    const snapshot = await getDocs(fetchQuery);
    if(snapshot.empty){
      setHasMore(false)
      setData([])
      return
    }
    setData(
      snapshot.docs.map((snap)=>({id: snap.id,...snap.data()}))
    )
    setLastDoc(
      snapshot.docs[snapshot.docs.length - 1] || null
    )
    setHasMore(snapshot.docs.length ===  10)
   
  } catch (err) {
    setError(err.message || "Failed to fetch logs")
    
  }finally{
    setLoading(false)
  }
  
 }


 async function handleNext() {
  if(!hasMore || loading) return
  setError("")
  setLoading(true)

  try {
      const fetchQuery = query(collection(db,"SysAdminLogs"),orderBy("createdAt","desc"),
                              startAfter(lastDoc),limit(10))
      const snapshot = await getDocs(fetchQuery)
      if(snapshot.empty){
        setHasMore(false)
        return
      }
      setData(
    snapshot.docs.map((snap)=>({id: snap.id,...snap.data()}))
      )
      setLastDoc(
        snapshot.docs[snapshot.docs.length - 1]
      )
      setHasMore(snapshot.docs.length === 10)
      setCurrentPage(prev => prev + 1)
  
  } catch (err) {
    setError(err.message || "Failed to fetch logs")
    
  }finally{
    setLoading(false)
  }
 }




 useEffect(()=>{
  fetchLogs()
 },[])

 

  

  return (
    <section className="w-full flex flex-col h-full">

      {loading && (
        <p className="flex items-center justify-center">
          Fetching data...
        </p>
      )}

      {error && (
        <p className="flex items-center justify-center text-red-400">
          {error}
        </p>
      )}

      {data.length === 0 && !loading ? (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="text-center">
                No system logs
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ) : (
        <Table className="mt-10 cursor-pointer bg-[#74C476] w-5/6 ml-5">
          <TableCaption>System audit logs.</TableCaption>

          <TableHeader>
            <TableRow>
              <TableHead>No</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>By</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.map((log ,index)=> (
              <TableRow key={log.id}>
                <TableCell> {(currentPage - 1) * 10 + index + 1}</TableCell>
                <TableCell>{log.action}</TableCell>
                <TableCell>{formatDate(log.createdAt)}</TableCell>
                <TableCell>{log.description}</TableCell>
                <TableCell>{log.performedBy?.role}</TableCell>
                <TableCell>{log.performedBy?.userName}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <div className="mx-auto">
        <span className="p-2">Page {currentPage}</span>
        <button onClick={handleNext}>Next</button>
      </div>

    </section>
  )
}

export default SysAdminLogs
