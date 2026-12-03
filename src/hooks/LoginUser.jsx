import { db } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import {  doc, getDoc } from "firebase/firestore";
import UseActivity from "./UseActivity";


// dashboard to map to after logging in
const dashboardMap = {
  platform_admin: "/admin",
  insurance_admin: "/insurance",
  provider: "/provider",
};
export default async function LoginUser({auth,email,password}) {
    // get user credentials 
    const userCredentials = await signInWithEmailAndPassword(auth,email,password)

    // user object
    const user = userCredentials.user

    // get user data from the object
    const userRef = doc(db,"users",user.uid)
    const userSnap = await getDoc(userRef);

    if(!userSnap.exists()){
        throw new Error("user profile not found")
    }

    const userData = userSnap.data()

    // get user role and map it to their relevant dashboard
    // if user role is provider, dashboard becomes /provider
    const dashboard = dashboardMap[userData.role];

    if(!dashboard){
        throw new Error("Invalid user role")
    }

    // system log func

    await UseActivity({
        action:"Login",
        category:"Security",
        description: "User login",
        actor:{
            uid: user.uid,
            userName: userData?.userName,
            role: userData?.role
        }
    })

    // return the mapped role path
    return {
    dashboard,
    userId: user.uid,
    userData
}
    
}