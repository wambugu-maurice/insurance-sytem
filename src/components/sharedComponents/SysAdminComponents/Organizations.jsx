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
  getDoc,
  getDocs,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Organizations() {
  const [loading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [orgData, setOrgData] = useState([]);
 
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
      } catch (err) {
        setError(err.message);
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchedData();
  }, []);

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
    </section>
  );
}

export default Organizations;
