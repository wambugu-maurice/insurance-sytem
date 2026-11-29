import { Link } from "react-router-dom"
import { RxDashboard } from "react-icons/rx";
import { SiWorldhealthorganization } from "react-icons/si";
import { AiOutlineAudit } from "react-icons/ai";



function SysAdminSidebar() {
  const links = [
    {
      title: "Dashboard",
      path:"",
      icon: RxDashboard
    },
    {
      title:"organizations",
      path:"organizations",
      icon: SiWorldhealthorganization 
    },{
      title: "System Logs",
      path:"logs",
      icon: AiOutlineAudit
    }
  ]
  return (
    <section className="flex w-50 bg-[#c7e9c0] ">
      <ul className="mt-10">
        {
          links.map((link)=>
          <div key={link.path} className="flex ml-10 mt-5">
            <li className="flex items-center gap-2 ">
              <link.icon>{link.icon}</link.icon>
              <Link to={link.path}>{link.title}</Link>
            </li>

          </div>
        )
        }
      </ul>
    </section>
  )
}

export default SysAdminSidebar