import AddOrganization from "../sharedComponents/SysAdminComponents/AddOrganization"
import PendingOrganizations from "../sharedComponents/SysAdminComponents/PendingOrganizations"
import SysDashboardStats from "../sharedComponents/SysAdminComponents/SysDashboardStats"
import TotalOrganizations from "../sharedComponents/SysAdminComponents/TotalOrganizations"

function SysAdminDashboard() {
  return (
    <section className="w-full h-screen">
      <div className="flex">
          <div className="flex">
            <TotalOrganizations />
            <SysDashboardStats />
          </div>

          <div className="mt-6">
            <AddOrganization />
          </div>
      </div> 
      <div className="w-full  h-103">
        <div className="bg-[#74C476] w-3/5 h-full rounded-2xl">
          <PendingOrganizations />
        </div>
        <div></div>
      </div>
    </section>
  )
}

export default SysAdminDashboard