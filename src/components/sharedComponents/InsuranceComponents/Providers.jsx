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
import useUser from "@/hooks/useUser";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Providers() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeProviders, setActiveProviders] = useState([]);
  const { loggedInUser, loading: userLoading } = useUser();

  useEffect(() => {
    async function fetchData() {
      setError("");
      setLoading(true);
      if (!loggedInUser?.userName) {
        setActiveProviders([]);
        setLoading(false);
        return;
      }
      try {
        const fetchQuery = query(
          collection(db, "providers"),
          where("belongsTo", "==", loggedInUser?.userName)
        );
        const snapshot = await getDocs(fetchQuery);
        setActiveProviders(
          snapshot.docs.map((snap) => ({ id: snap.id, ...snap.data() })),
        );
      } catch (err) {
        setError(err.message);
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (!userLoading) {
      fetchData();
    }
  }, [loggedInUser, userLoading]);

  let rowNo = 1;
  

  return (
    <section className="ml-50">
      {activeProviders.length === 0 ? (
        <Table className="flex items-center justify-center text-3xl p-10">
          <TableHeader>
            <TableRow>
              <TableCell>No active providers</TableCell>
            </TableRow>
          </TableHeader>
        </Table>
      ) : (
        <Table className='bg-[#EDF8E9] mt-10 w-250 ml-5'>
          <TableCaption>A list of your providers.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>No</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Phone number</TableHead>
              <TableHead>Addded on</TableHead>
              <TableHead>Status</TableHead>
              
            </TableRow>
          </TableHeader>
          {error && <p>{error}</p>}
          {loading && <p>Fetching data...</p>}
            <TableBody>
              {activeProviders?.map((active) => (
                <TableRow key={active.id}>
                  <TableCell>{rowNo ++}</TableCell>
                  <TableCell>{active.organizationName}</TableCell>
                  <TableCell>{active.organizationPhone}</TableCell>
                  <TableCell>{formatDate(active.createdOn)}</TableCell>
                  <TableCell className={active.status === "pending" ? "text-red-500": "text-green-400"}>{active.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
        </Table>
      )}
    </section>
  );
}

export default Providers;
