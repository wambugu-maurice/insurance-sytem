import ProviderSidebar from "@/components/sharedComponents/ProviderComponents/ProviderSidebar"
import { Outlet } from "react-router-dom"

function ProviderLayout() {
  return (
    <section className="flex w-full h-full">
      <ProviderSidebar />
      <main className="flex-1">
        <Outlet />
      </main>
    </section>
  )
}

export default ProviderLayout