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
import { db } from "@/firebase"
import generateOrganizationCode from "@/hooks/generateCode"
import UseSysActivity from "@/hooks/UseSysActivity"
import useUser from "@/hooks/useUser"
import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore"
import { useState } from "react"
import toast from "react-hot-toast"

function AddCompany() {
    const[open,setOpen]=useState(false)
    const[loading,setLoading]=useState(false)
    const[error,setError]=useState({})
    const[formData,setFormData]=useState({
        name:"",
        email:"",
        phone:"",
    })
    const{loggedInUser}=useUser()
    
    function handleFieldUpadate(e){
        const{name,value}=e.target;
        setFormData((formInput)=>({[name]:value,...formInput}))
        setError({})
    }

    async function handleSubmit(e){
        e.preventDefault()
        setError({})

        const newErrors = {}
        const{name,email,phone}=formData;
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
        setLoading(true)

        try {
            const providerRef = doc(collection(db,"InsuredCompanies"))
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

            
        } catch (err) {
            setError(err.message)
            toast.error(err.message || "Failed to submit form")
            
        }
    }
  return (
    <section>
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <Button variant="outline">+ Add Company</Button>
            </AlertDialogTrigger>
            <form onSubmit={handleSubmit}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Add a company to insure</AlertDialogTitle>
                <AlertDialogDescription>
                    
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <Button>
                    { loading ? "Adding...":"Add"}
                </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
            </form>
    </AlertDialog>
    </section>
  )
}

export default AddCompany