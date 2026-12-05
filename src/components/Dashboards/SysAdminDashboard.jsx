import AddOrganization from "../sharedComponents/SysAdminComponents/AddOrganization"
import SysDashboardStats from "../sharedComponents/SysAdminComponents/SysDashboardStats"
import TotalOrganizations from "../sharedComponents/SysAdminComponents/TotalOrganizations"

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