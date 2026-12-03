import { getAuth, signOut } from "firebase/auth"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import UseActivity from "@/hooks/UseActivity"
import useUser from "@/hooks/useUser"

function LogoutModal() {
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState("")
    const{loggedInUser}=useUser()

    const auth = getAuth()
    const navigate = useNavigate()

    async function handleSignOut() {
    setError("")
    setLoading(true)

   

        // Record activity before signing out
        try {
            await UseActivity({
                action: "Logout",
                category: "Security",
                description: "User logged out",
                actor: {
                      uid: auth.currentUser?.uid,
                      userName: loggedInUser?.userName,
                      role: loggedInUser?.role
        }
            })
       

        // Sign out after capturing and logging user information
        await signOut(auth)

        toast.success("Logout successful")
        navigate("/login", { replace: true })

    } catch (err) {
        setError(err.message)
        toast.error(err.message)
    } finally {
        setLoading(false)
    }
}
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className="bg-[#005a32] text-white w-45" variant="outline">
          Log out
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Log out?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to log out of your account?
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button
            className="bg-[#005a32] text-white"
            onClick={handleSignOut}
            disabled={loading}
          >
            {loading ? "Logging out..." : "Log out"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default LogoutModal