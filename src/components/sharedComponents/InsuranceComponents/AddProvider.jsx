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
import { Input } from "@/components/ui/input"
import { db } from "@/firebase"
import generateOrganizationCode from "@/hooks/generateCode"
import UseSysActivity from "@/hooks/UseSysActivity"
import useUser from "@/hooks/useUser"
import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import toast from "react-hot-toast"

function AddProvider() {
    const[open,setOpen]=useState(false)
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState({})
    const[providerData,setProviderData]=useState({
        name: "",
        email: "",
        phone: "",
    })
    const{loggedInUser}=useUser()

    function handleFieldUpdate(e){
        const{name,value}=e.target;
        setProviderData((formInput)=>({...formInput,[name]:value}))
        setError({})
    }

    async function handleAddProvider(e){
        e.preventDefault()

        setError({})
       

        const newErrors = {}
        const{name,email,phone}=providerData;
        if(!name.trim()){
            newErrors.name = "Please provide provider name"
        }
        if(!email.trim()){
            newErrors.email = "Please provider email"
        }
        if (!/^\d{10}$/.test(phone.trim())) {
        newErrors.phone = "Please enter a valid phone number";
        }
        setError(newErrors)
        if(Object.keys(newErrors).length > 0){
            return
        }
         setLoading(true);
        try {
            const providerRef = doc(collection(db,"organizations"))
            await setDoc(providerRef, {
                    createdBy: loggedInUser?.id,
                    createdOn: serverTimestamp(),
                    email: email.trim(),
                    organizationCode: generateOrganizationCode(),
                    organizationName: name.trim(),
                    organizationNameLower: name.trim().toLowerCase(),
                    organizationType: "healthCare",
                    organizationPhone: phone.trim(),
                    status: "pending",
                    updatedOn: serverTimestamp(),
                    belongsTo: loggedInUser?.userName
                  });
                await UseSysActivity({
                    action: "Provider Addition",
                    category: "General",
                    description: "Registration of a provider",
                    actor: {
                    uid: loggedInUser.id,
                    userName: loggedInUser?.userName,
                    role: loggedInUser?.role,
                    },
                });

            toast.success("Provider added");
            setProviderData({
                name: "",
                email: "",
                phone: "",
            })
            setOpen(false)
            
        } catch (err) {
            setError({general: err.message})
            toast.error(err.message)
        }finally{
            setLoading(false)
        }
    }

    
  return (
    <section>
        <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="outline " className="bg-[#238B45] text-white p-2 w-40 ml-3"> + Add Provider</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <form onSubmit={handleAddProvider}>
            <AlertDialogHeader>
            <AlertDialogTitle>Add provider details</AlertDialogTitle>
            <AlertDialogDescription>
                Enter the provider's name and contact details.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <Label htmlFor="providerName" className="p-2">
              Provider Name
            </Label>
            <Input
              id="providerName"
              name="name"
              type="text"
              className="bg-white"
              placeholder="ST James clinic"
              value={providerData.name}
              onChange={handleFieldUpdate}
            />
            <div className="p-2 text-red-500">
              {error.name && <p>{error.name}</p>}
            </div>
            <Label htmlFor="providerEmail" className="p-2">
              Provider Email
            </Label>
            <Input
              id="providerEmail"
              type="email"
              name="email"
              className="bg-white"
              placeholder="stjamesclinic@gmail.com"
              value={providerData.email}
              onChange={handleFieldUpdate}
            />
            <div className="p-2 text-red-500">
              {error.email && <p>{error.email}</p>}
            </div>
            <Label htmlFor="providerphone" className="p-2">
              Provider Phone Number
            </Label>
            <Input
              id="providerphone"
              type="tel"
              name="phone"
              className="bg-white"
              placeholder="0710304830"
              value={providerData.phone}
              onChange={handleFieldUpdate}
            />
            <div className="p-2 text-red-500">
              {error.phone && <p>{error.phone}</p>}
            </div>
            <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button type="submit" disabled={loading} className="bg-[#238b45]">
                { loading ? "Adding...": "Add"}
            </Button>
            </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
    </section>
  )
}

export default AddProvider