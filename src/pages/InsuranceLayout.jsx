import InsuranceSidebar from "@/components/sharedComponents/InsuranceComponents/InsuranceSidebar"
import { Outlet } from "react-router-dom"

function InsuranceLayout() {
  return (
    <section className="flex w-full h-screen">
      <InsuranceSidebar />
      <main className="flex-1 bg-[#edf8e9]">
        <Outlet />
      </main>
    </section>
  )
}

export default InsuranceLayout