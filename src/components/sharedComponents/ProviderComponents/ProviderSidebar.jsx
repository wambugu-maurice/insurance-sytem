import { Link } from "react-router-dom"

function ProviderSidebar() {
  const links = [
    {
      title:"Dashboard",
      path:""
    },{
      title:"Start visit",
      path:"visit"
    },{
      title:"Preauths",
      path:"preauths"
    },{
      title:"Reports",
      path:"providerreports"
    }
  ]
  return (
   
    <section className="flex w-50 bg-[#c7e9c0] flex-col h-screen 
     fixed  inset-y-0 left-0 overflow-y-auto">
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

export default ProviderSidebar