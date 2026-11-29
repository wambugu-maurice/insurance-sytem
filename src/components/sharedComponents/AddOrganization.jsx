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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import { IoIosAdd } from "react-icons/io";
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useState } from "react";

function AddOrganization() {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    email: "",
    phone: "",
  })
  const[loading,setLoading]=useState(true)
  const[error,setError]=useState({})

  const handleFieldUpdate = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};


  return (
    <section>
        <AlertDialog >
      <AlertDialogTrigger asChild>
        <Button variant="outline" className='bg-[#238b45] text-white'><IoIosAdd />Add Organization</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-[#edf8e9]">
        <form >
          <AlertDialogHeader>
          <AlertDialogTitle>Add Organization details</AlertDialogTitle>
          <AlertDialogDescription >
            <Label className="p-2">Choose organization type</Label>
            <NativeSelect className="bg-white" name="type" value={formData.type}
              onChange={handleFieldUpdate}>
              <NativeSelectOption value="">Select organization type</NativeSelectOption>
              <NativeSelectOption value="healthCare">Healthcare</NativeSelectOption>
              <NativeSelectOption value="insurance">Insurance</NativeSelectOption>
            </NativeSelect>
            <div className="p-2 text-red-500">
              {error.type && <p>{error.type}</p>}
            </div>
            <Label htmfor="organizationName" className="p-2">Organization Name</Label>
            <Input id="organizationName" className="bg-white" placeholder="ST James clinic" value={formData.name}
            onChange={handleFieldUpdate}/>
            <div className="p-2 text-red-500">
              {error.name && <p>{error.name}</p>}
            </div>
            <Label></Label>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button type='submit' className='bg-[#238b45]'>Add</Button>
        </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
    </section>
  )
}

export default AddOrganization