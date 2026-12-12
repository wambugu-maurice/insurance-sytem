import AddClient from "../sharedComponents/InsuranceComponents/AddClient"
import AddCompany from "../sharedComponents/InsuranceComponents/AddCompany"
import AddProvider from "../sharedComponents/InsuranceComponents/AddProvider"
import ApproveProvider from "../sharedComponents/InsuranceComponents/ApproveProvider"
import InsuredClients from "../sharedComponents/InsuranceComponents/InsuredClients"
import PendingProviders from "../sharedComponents/InsuranceComponents/PendingProviders"
import TotalProviders from "../sharedComponents/InsuranceComponents/TotalProviders"

function InsuranceDashboard() {
  return (
    <section className="h-full ml-50 ">

      <div className="m-5 flex gap-2">
        <div className="">
          <PendingProviders />
        </div>
        <div className="flex gap-3">
          <TotalProviders />
          <InsuredClients />
        </div>
        <div>
          <AddProvider />
          <AddCompany />
          <AddClient />
        </div>
      </div>

      <div>
        <ApproveProvider />
      </div>
    </section>
  )
}

export default InsuranceDashboard