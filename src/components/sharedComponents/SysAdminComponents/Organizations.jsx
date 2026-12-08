import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { db } from "@/firebase";
import formatDate from "@/hooks/useDate";
import {
  collection,
  doc,
  endBefore,
  getDoc,
  getDocs,
  limit,
  limitToLast,
  orderBy,
  query,
  startAfter,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Organizations() {
  const [loading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [orgData, setOrgData] = useState([]);
  const[firstDoc,setFirstDoc]=useState(null)
  const[lastDoc,setLastDoc]=useState(null)
  const[hasMore,setHasMore]=useState(true)
  const[currentPage,setCurrentPage]=useState(1)
  const page_Size = 10
 
  useEffect(() => {
    async function fetchedData() {
      setError("");
      setIsLoading(true);
      try {
        const querySnap = await getDocs(collection(db, "organizations"));
        const data = await Promise.all(
          querySnap.docs.map(async (orgsnap) => {
            const orgData = orgsnap.data();
            const userSnap = await getDoc(doc(db, "users", orgData.createdBy));
            return {
              id: orgsnap.id,
              ...orgData,
              userName: userSnap.exists() ? userSnap.data().userName : "",
            };
          }),
        );
        setOrgData(data);
        setHasMore(querySnap.docs.length === page_Size)
        setLastDoc(querySnap.docs[querySnap.docs.length - 1] || null)
      } catch (err) {
        setError(err.message);
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchedData();
  }, []);

  async function handleNext(){
    if(!hasMore || loading) return;
    setError("")
    setIsLoading(true)

    try {
        const nextQuery = query(collection(db,"organizations"),orderBy("createdOn","desc"),startAfter(lastDoc),limit(page_Size));

        const snapshot = await getDocs(nextQuery);
        if(snapshot.empty){
          setHasMore(false)
        }
        setOrgData(snapshot.docs.map(doc =>({id: doc.id,...doc.data()})));
        setHasMore(snapshot.docs.length === page_Size)
        setCurrentPage(prev => prev + 1)
        setLastDoc(snapshot.docs[snapshot.docs.length - 1] || null)
        setFirstDoc(snapshot.docs[0])
    } catch (err) {
      setError(err.message || "Failed to fetch data")
      
    }finally{
      setIsLoading(true)
    }
  }

  async function handlePrevious() {
    if(currentPage === 1 || loading) return;
    setError("")
    setIsLoading(true)
    try {
      const previousQuery = query(collection(db,"organizations"),orderBy("createdOn","desc"),endBefore(firstDoc),limitToLast(page_Size));

      const snapshot = await getDocs(previousQuery);
      setOrgData(snapshot.docs.map((doc)=>({id: doc.id,...doc.data()})))
      setLastDoc(snapshot.docs.at(-1))
      setFirstDoc(snapshot.docs[0])
      setCurrentPage(prev => prev - 1)
    } catch (err) {
      setError(err.message || "Failed to fetch")
    }finally{
      setIsLoading(false)
    }
    
  }

  return (
    <section >
      {loading && <p className="text-center mx-auto">Fecthing data...</p>}
     
      {error ? (
        <p className="text-center mx-auto">{error}</p>
      ) : (
        <Table className="mt-10">
          <TableCaption>A list of all registered organizations.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead >Organization Name</TableHead>
              <TableHead>Organization Type</TableHead>
              <TableHead>Registered By</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Registered On</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Phone Number</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orgData.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No organizations found
                </TableCell>
              </TableRow>
            ) : (
              orgData.map((org) => (
                <TableRow key={org.id}  className="even:bg-muted/50 hover:bg-muted cursor-pointer">
                  <TableCell className="font-medium">
                    {org.organizationName}
                  </TableCell>
                  <TableCell>{org.organizationType}</TableCell>
                  <TableCell>{org.userName}</TableCell>
                  <TableCell>{org.email}</TableCell>
                  <TableCell>{formatDate(org.createdOn)}</TableCell>
                  <TableCell>{org.organizationCode}</TableCell>
                  <TableCell>{org.organizationPhone}</TableCell>
                  <TableCell>{org.status}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      )}
      <div className="mx-auto flex static">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1 || loading}
          className="bg-[#1F2937] p-1 w-15 rounded-[10px] text-white"
        >
          Back
        </button>
        <span className="p-2">Page {currentPage}</span>
        <button
          onClick={handleNext}
          disabled={loading || !hasMore}
          className="bg-[#1F2937] p-1 w-15 rounded-[10px] text-white"
        >
          Next
        </button>
      </div>
    </section>
  );
}

export default Organizations;
