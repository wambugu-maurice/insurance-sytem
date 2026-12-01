import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import loginUser from "@/hooks/LoginUser"
import { useState } from "react"
import toast from "react-hot-toast"
import { Link, useNavigate } from "react-router-dom"
import { auth, db } from "@/firebase";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import useUser from "@/hooks/useUser";

function Login() {
  const[loading,setLoading]=useState(false)
  const[error,setError]=useState({})
  const[userData,setUserData]=useState({
    userName:"",
    email:"",
    password:""
  })
  const{loggedInUser}=useUser()

  const navivage = useNavigate()

  function handleFieldUpdate(e){
    const{name,value}=e.target;
    setUserData((prev)=>({...prev,[name]:value}))
  }

  async function handleLogin(e) {
    e.preventDefault()

    setLoading(true)
    setError({})

    const newErrors = {}
    const {userName,email,password}=userData;
    if(!userName){
      newErrors.userName = "Please enter your username"
    
    }
    if(!email){
      newErrors.email = "Please enter your email"
   
    }
    if(!password){
      newErrors.password = "Please enter your password"
    }

    setError(newErrors)
    if(Object.keys(newErrors).length > 0){
      return
    }

    try {
      // dashboard becomes whatever path the loginUser hook returns
      // say LoginUser returns /provider , dashboard becomes /provider
      const dashboard = await loginUser({auth,email,password})
      // this now becomes navigate("/provider")
      const userRef = doc(db,"users",loggedInUser.id)
      await updateDoc(userRef,{lastLoginAt: serverTimestamp()})
      navivage(dashboard,{replace: true})
      
    } catch (err) {
      setError(err.message)
      toast.error(err.message)
      
    }finally{
      setLoading(false)
    }
    
  }
  return (
    <section className=" w-full min-h-screen  flex justify-center items-center bg-[#1e1e1e] ">
      <Card className="w-full max-w-sm bg-[#4d4d4d] text-white">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription className="text-white">
          Enter your credentials to login
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form" onSubmit={handleLogin}>
          <div className="flex flex-col gap-1">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="m@example.com"
                value={userData.email}
                onChange={handleFieldUpdate}
              />
              <div className="p-3">
                {error.email && <p className="text-red-500">{error.email}</p>}
              </div>
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="username">UserName</Label>
              </div>
              <Input
                id="userName"
                type="text"
                name="userName"
                value={userData.userName}
                onChange={handleFieldUpdate}
                placeholder="St John clinic"
              />
              <div className="p-3">
                {error.userName && (
                  <p className="text-red-500">{error.userName}</p>
                )}
              </div>
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password1">Password</Label>
              </div>
              <Input
                id="password"
                type="password"
                name="password"
                value={userData.password}
                onChange={handleFieldUpdate}
              />
              <div className="p-3">
                {error.password && (
                  <p className="text-red-500">{error.password}</p>
                )}
              </div>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          variant="outline"
          className="w-full text-black"
          form="form"
          disabled={loading}
        
        >
          {loading ? "logging in..." : "Login"}
        </Button>
        <p>Don't have ? Signup here</p>
        <div className="text-4 text-blue-700">
          <Link to="/signup/admin" className="p-1 underline" replace>SysAdmin Portal</Link>
          <Link to="/signup/provider" className="p-1 underline" replace>Provider Portal</Link>
          <Link to="/signup/insurance"className="p-1 underline" replace>Insurance Provider</Link>
        </div>
      </CardFooter>
    </Card>
    </section>

  )
}

export default Login