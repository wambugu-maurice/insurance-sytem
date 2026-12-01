import { db } from "@/firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

function useUser() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(null);

  const auth = getAuth();

  useEffect(() => {
    let unsubscribeUser = null;
    const unsubscribeAuth = onAuthStateChanged(auth,(user) => {
        if (unsubscribeUser) {
          unsubscribeUser();
          unsubscribeUser = null;
        }
        setLoading(true);
        setError("")
        if (!user) {
          setLoggedInUser(null);
          setLoading(false);
          return;
        }

        const userRef = doc(db, "users", user.uid);
        unsubscribeUser = onSnapshot(userRef,(snap) => {
            setLoggedInUser(snap.exists()? { id: snap.id, ...snap.data() }: null);
            setLoading(false)},
          (err) => {
            setError(err.message);
            setLoading(false);
          }
        );
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => {
      unsubscribeAuth();

      if (unsubscribeUser) {
        unsubscribeUser();
      }
    };
  }, [auth]);

  return { loggedInUser, loading, error };
}

export default useUser;