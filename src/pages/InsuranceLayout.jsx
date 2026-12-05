import InsuranceSidebar from "@/components/sharedComponents/InsuranceComponents/InsuranceSidebar"
import { Outlet } from "react-router-dom"

function InsuranceLayout() {
  return (
    <section className="flex w-full h-full">
      <InsuranceSidebar />
      <main className="flex-1">
        <Outlet />
      </main>
    </section>
  )
}

export default InsuranceLayout