import InsuranceSidebar from "@/components/sharedComponents/InsuranceComponents/InsuranceSidebar"
import { Outlet } from "react-router-dom"

function InsuranceLayout() {
  return (
    <section className=" flex w-full h-screen">
      <InsuranceSidebar />
      <main className="flex-1 bg-[#A1D99B]">
        <Outlet />
      </main>
    </section>
  )
}

export default InsuranceLayout