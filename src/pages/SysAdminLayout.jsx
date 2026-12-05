import SysAdminSidebar from "@/components/sharedComponents/SysAdminComponents/SysAdminSidebar"
import { Outlet } from "react-router-dom"

function SysAdminLayout() {
  return (
    <section className="flex w-full h-screen">
      <SysAdminSidebar />
      <main className="flex-1 bg-[#edf8e9]">
        <Outlet />
      </main>
    </section>
  )
}

export default SysAdminLayout