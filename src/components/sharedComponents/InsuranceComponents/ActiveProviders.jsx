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
import useUser from "@/hooks/useUser";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

function ActiveProviders() {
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
          collection(db, "organizations"),
          where("belongsTo", "==", loggedInUser.userName),
          where("status", "==", "active"),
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
  console.log(activeProviders);

  return (
    <section>
      {activeProviders.length === 0 ? (
        <Table className="flex items-center justify-center text-3xl p-10">
          <TableHeader>
            <TableRow>
              <TableCell>No active providers</TableCell>
            </TableRow>
          </TableHeader>
        </Table>
      ) : (
        <Table>
          <TableCaption>A list of your active providers.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Provider code</TableHead>
              <TableHead>Phone number</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          {error && <p>{error}</p>}
          {loading && <p>Fetching data...</p>}
            {activeProviders.map((active) => (
              <TableBody key={active.id}>
                <TableRow key={active.id}>
                  <TableCell>{active.organizationName}</TableCell>
                  <TableCell>{active.organizationCode}</TableCell>
                  <TableCell>{active.organizationPhone}</TableCell>
                  <TableCell>{active.status}</TableCell>
                </TableRow>
              </TableBody>
            ))}
        </Table>
      )}
    </section>
  );
}

export default ActiveProviders;
