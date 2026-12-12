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
        setFormData((formInput)=>({...formInput,[name]:value}))
        setError({})
    }

    async function handleSubmit(e){
        e.preventDefault()
        setError({})

        const newErrors = {}
        const{name,email,phone}=formData;
        if(!name.trim()){
            newErrors.name = "Please provide company name"
        }
        if(!email.trim()){
            newErrors.email = "Please provide company email"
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
            const insuredRef = doc(collection(db,"InsuredCompanies"))
                        await setDoc(insuredRef, {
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
                                action: "Company Addition",
                                category: "General",
                                description: "Registration of a company",
                                actor: {
                                uid: loggedInUser.id,
                                userName: loggedInUser?.userName,
                                role: loggedInUser?.role,
                                },
                            });
                            setFormData({name:"",email:"",phone:"",})
                            setOpen(false)
                            toast.success("Company added!")

            
        } catch (err) {
            setError(err.message)
            toast.error(err.message || "Failed to submit form")
            
        }
    }
  return (
    <section>
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <Button variant="outline" className="bg-[#238B45] text-white p-2 w-40 ml-3 mt-2">+ Add Company</Button>
            </AlertDialogTrigger>
            
            <AlertDialogContent>
            <form onSubmit={handleSubmit}>
                <AlertDialogHeader>
                <AlertDialogTitle>Add a company to insure</AlertDialogTitle>
                <AlertDialogDescription>

                <label htmlFor="comapnyName">Company Name</label>
                <Input type="text" name="name" placeholder="Safaricom PLC" value={formData.name} onChange={handleFieldUpadate} />
                <div className="p-2 text-red-500">
                {error.name && <p>{error.name}</p>}
                </div>

                <label htmlFor="companyEmail">Company Email</label>
                <Input type="email" name="email" placeholder="safaricomplc@gmail.com" value={formData.email} onChange={handleFieldUpadate} />
                <div className="p-2 text-red-500">
                {error.email && <p >{error.email}</p>}
                </div>

                <label htmlFor="companyPhone">Company Phone</label>
                <Input type="number" name="phone" placeholder="0710303840" value={formData.phone} onChange={handleFieldUpadate} />
                <div className="p-2 text-red-500">
                {error.phone && <p >{error.phone}</p>}
                </div>
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <Button>
                    { loading ? "Adding...":"Add"}
                </Button>
                </AlertDialogFooter>
            </form>
            </AlertDialogContent>
    </AlertDialog>
    </section>
  )
}

export default AddCompany