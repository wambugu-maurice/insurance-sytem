import { db } from "@/firebase"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"

export default async function UseSysActivity({
    actor,action,category,description,target = null,metadata = {}
}){
    try {
        await addDoc(collection(db,"SysAdminLogs"),{
            action,
            category,
            description,
            performedBy:{
                id: actor?.uid,
                userName: actor?.userName,
                role: actor?.role
            },
            target,
            metadata,
            createdAt: serverTimestamp()
        })
        
    } catch (error) {
        console.error(error)
        
    }
}