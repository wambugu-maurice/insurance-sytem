import { Link } from "react-router-dom"

function SysAdminSidebar() {
  const links = [
    {
      title: "Dashboard",
      path:""
    },
    {
      title:"organizations",
      path:"organizations"
    },{
      title: "System Logs",
      path:"logs"
    }
  ]
  return (
    <section>
      <ul>
        {
          links.map((link)=>
          <div key={link.path}>
            <li>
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