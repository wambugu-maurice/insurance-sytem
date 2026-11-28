import SysAdminSidebar from "@/components/sharedComponents/SysAdminSidebar"
import { Outlet } from "react-router-dom"

function SysAdminLayout() {
  return (
    <section className="flex w-full h-full">
      <SysAdminSidebar />
      <main className="flex-1">
        <Outlet />
      </main>
    </section>
  )
}

export default SysAdminLayout