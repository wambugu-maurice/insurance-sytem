import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { IoIosAdd } from "react-icons/io";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import toast from "react-hot-toast";
import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "@/firebase";
import useUser from "@/hooks/useUser";
import generateOrganizationCode from "@/hooks/generateCode";
import UseActivity from "@/hooks/UseSysActivity";

function AddOrganization() {
  const[open,setOpen]=useState(false)
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const { loggedInUser } = useUser(auth.currentUser?.uid);

  const handleFieldUpdate = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError({});
  };

  async function handleAddOrganization(e) {
    e.preventDefault();
    setError({});

    const newErrors = {};

    const { name, type, email, phone } = formData;
    if (!name.trim()) {
      newErrors.name = "Please add organization name";
    }
    if (!type) {
      newErrors.type = "Please select organization type";
    }
    if (!email.trim()) {
      newErrors.email = "Please add organization email";
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      newErrors.phone = "Please enter a valid phone number";
    }
    setError(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);
    try {
      const organizationRef = doc(collection(db, "organizations"));
      await setDoc(organizationRef, {
        createdBy: loggedInUser?.id,
        createdOn: serverTimestamp(),
        email: email.trim(),
        organizationCode: generateOrganizationCode(),
        organizationName: name.trim(),
        organizationNameLower: name.trim().toLowerCase(),
        organizationType: type.trim(),
        organizationPhone: phone.trim(),
        status: "pending",
        updatedOn: serverTimestamp(),
      });

      await UseActivity({
        action: "Organization Addition",
        category: "General",
        description: "Registration of an organization",
        actor: {
          uid: loggedInUser.id,
          userName: loggedInUser?.userName,
          role: loggedInUser?.role,
        },
      });

      toast.success("Organization added");
      setFormData({name: "",
                    type: "",
                    email: "",
                    phone: "",})
    } catch (err) {
      setError({ general: err.message });
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger asChild>
          <Button variant="outline" className="bg-[#238b45] text-white">
            <IoIosAdd />
            Add Organization
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-[#edf8e9]">
          <form onSubmit={handleAddOrganization}>
            <AlertDialogHeader>
              <AlertDialogTitle>Add Organization details</AlertDialogTitle>
              <AlertDialogDescription>
                <Label className="p-2">Choose organization type</Label>
                <NativeSelect
                  className="bg-white"
                  name="type"
                  value={formData.type}
                  onChange={handleFieldUpdate}
                >
                  <NativeSelectOption value="">
                    Select organization type
                  </NativeSelectOption>
                  <NativeSelectOption value="healthCare">
                    Healthcare
                  </NativeSelectOption>
                  <NativeSelectOption value="insurance">
                    Insurance
                  </NativeSelectOption>
                </NativeSelect>
                <div className="p-2 text-red-500">
                  {error.type && <p>{error.type}</p>}
                </div>
                <Label htmfor="organizationName" className="p-2">
                  Organization Name
                </Label>
                <Input
                  id="organizationName"
                  name="name"
                  className="bg-white"
                  placeholder="ST James clinic"
                  value={formData.name}
                  onChange={handleFieldUpdate}
                />
                <div className="p-2 text-red-500">
                  {error.name && <p>{error.name}</p>}
                </div>
                <Label htmfor="email" className="p-2">
                  Organization Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="stjames@gmail.com"
                  className="bg-white"
                  value={formData.email}
                  onChange={handleFieldUpdate}
                />
                <div className="p-2 text-red-500">
                  {error.email && <p>{error.email}</p>}
                </div>
                <Label htmfor="phone" className="p-2">
                  Organization Phone number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="0700112288"
                  className="bg-white"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFieldUpdate}
                />
                <div className="p-2 text-red-500">
                  {error.phone && <p>{error.phone}</p>}
                </div>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <Button type="submit" className="bg-[#238b45]" disabled={loading}>
                {loading ? "Adding..." : "Add"}
              </Button>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

export default AddOrganization;
