import { Link } from "react-router-dom"

function InsuranceSidebar() {
  const links = [
    {
      title:"Dashboard",
      path:""
    },
    {
      title:"Active claims",
      path:"active"
    },{
      title:"Providers",
      path:"providers"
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

export default InsuranceSidebar