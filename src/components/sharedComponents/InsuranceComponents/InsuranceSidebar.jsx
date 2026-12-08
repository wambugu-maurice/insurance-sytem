import { RxDashboard } from "react-icons/rx"
import { MdMoreTime } from "react-icons/md";
import { TbUsersGroup } from "react-icons/tb";
import { Link } from "react-router-dom"
import LogoutModal from "../LogoutModal";
import useUser from "@/hooks/useUser";

function InsuranceSidebar() {
  const{loggedInUser}=useUser()
  const links = [
    {
      title:"Dashboard",
      path:"",
      icon: RxDashboard
    },
    {
      title:"Active claims",
      path:"active",
      icon: MdMoreTime
    },{
      title:"Providers",
      path:"providers",
      icon: TbUsersGroup
    }
  ]
  return (
     <section className="flex w-50 bg-[#c7e9c0] flex-col">
      <ul className="mt-10 fixed">
        {
          links.map((link)=>
          <div key={link.path} className="flex ml-10 mt-5">
            <li className="flex items-center gap-2"> 
              <link.icon>{link.icon}</link.icon>
              <Link to={link.path}>{link.title}</Link>
            </li>

          </div>
        )
        }
      </ul>
      <div className="mt-auto mb-7 p-4">
        <p className="">Hello,{loggedInUser?.userName}</p>
        <p className="pb-2">{loggedInUser?.role}</p>
      <LogoutModal />
      </div>
    </section>
  )
}

export default InsuranceSidebar