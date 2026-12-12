import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { db } from "@/firebase"
import UseSysActivity from "@/hooks/UseSysActivity"
import useUser from "@/hooks/useUser"
import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore"
import { useState } from "react"
import toast from "react-hot-toast"

function AddClient() {
    const[error,setError]=useState({})
    const[loading,setLoading]=useState(false)
    const[newClient,setNewClient]=useState({name:"",phone:"",email:"",amount:""})
    const[isOpen,setIsOpen]=useState(false)
    const{loggedInUser}=useUser()

    function handleFieldUpadate(e){
        const{name,value}=e.target;
        setNewClient((formInput)=>({...formInput,[name]:value}))
        setError({})
    }

    async function handleAddClient(e){
        e.preventDefault()

        setError({})
        const newErrors = {}
        const{name,email,phone,amount}=newClient;
        if(!name.trim()){
            newErrors.name = "Please provide client name"
        }
        if(!email.trim()){
            newErrors.email = "Please provide client email"
        }
        if (!/^\d{10}$/.test(phone.trim())) {
        newErrors.phone = "Please enter a valid phone number";
        }
        if(amount.trim() === ""){
            newErrors.amount = "Please enter an amount";
        }
        if(!Number.isFinite(Number(amount))){
            newErrors.amount = "Please enter a valid number";
        }
            
        setError(newErrors)
        if(Object.keys(newErrors).length > 0){
            return
        }
        setLoading(true)

        try {
            const clientsRef = doc(collection(db,"insuredClients"))
            await setDoc(clientsRef, {
                                            createdBy: loggedInUser?.id,
                                            createdOn: serverTimestamp(),
                                            email: email.trim(),
                                            organizationName: name.trim(),
                                            organizationNameLower: name.trim().toLowerCase(),
                                            organizationType: "healthCare",
                                            organizationPhone: phone.trim(),
                                            status: "pending",
                                            updatedOn: serverTimestamp(),
                                            belongsTo: loggedInUser?.userName,
                                            inusredAmount: amount.trim()
                                          });
                                        await UseSysActivity({
                                            action: "Client Addition",
                                            category: "General",
                                            description: "Registration of a client",
                                            actor: {
                                            uid: loggedInUser.id,
                                            userName: loggedInUser?.userName,
                                            role: loggedInUser?.role,
                                            },
                                        })
                setNewClient({name:"",phone:"",email:"",amount:""})
                setIsOpen(false)
                toast.success("Client added")
            
        } catch (err) {
            setError({general: err.message})
            
        }finally{
            setLoading(false)
        }
    }
  return (
    <section>
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
            <AlertDialogTrigger asChild>
                <Button variant="outline" className="bg-[#238B45] text-white p-2 w-40 
                ml-3 mt-2">+ Add Client</Button>
            </AlertDialogTrigger>
            
            <AlertDialogContent>
            <form onSubmit={handleAddClient}>
                <AlertDialogHeader>
                <AlertDialogTitle>Add a client to insure</AlertDialogTitle>
                <AlertDialogDescription>

                <label htmlFor="clientName">Client Name</label>
                <Input type="text" name="name" placeholder="John Doe" value={newClient.name} onChange={handleFieldUpadate} />
                <div className="p-2 text-red-500">
                {error.name && <p>{error.name}</p>}
                </div>

                <label htmlFor="clientEmail">Client Email</label>
                <Input type="email" name="email" placeholder="johndoe@gmail.com" value={newClient.email} onChange={handleFieldUpadate} />
                <div className="p-2 text-red-500">
                {error.email && <p >{error.email}</p>}
                </div>

                <label htmlFor="clientPhone">Client Phone</label>
                <Input type="number" name="phone" placeholder="0710303840" value={newClient.phone} onChange={handleFieldUpadate} />
                <div className="p-2 text-red-500">
                {error.phone && <p >{error.phone}</p>}
                </div>

                <label htmlFor="clientAmount">Client Insured Amount</label>
                <Input type="number" name="amount" placeholder="kes 100,000" value={newClient.amount} onChange={handleFieldUpadate} />
                <div className="p-2 text-red-500">
                {error.amount && <p >{error.amount}</p>}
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

export default AddClient