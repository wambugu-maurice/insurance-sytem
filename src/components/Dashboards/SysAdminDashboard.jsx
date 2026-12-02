import AddOrganization from "../sharedComponents/AddOrganization"
import SysDashboardStats from "../sharedComponents/SysDashboardStats"
import TotalOrganizations from "../sharedComponents/TotalOrganizations"

function SysAdminDashboard() {
  return (
    <section >
      <div className="flex">
          <div className="flex">
            <TotalOrganizations />
            <SysDashboardStats />
          </div>

          <div className="mt-6">
            <AddOrganization />
          </div>
      </div> 
    </section>
  )
}

export default SysAdminDashboard