import AddProvider from "../sharedComponents/InsuranceComponents/AddProvider"
import PendingProviders from "../sharedComponents/InsuranceComponents/PendingProviders"
import TotalProviders from "../sharedComponents/InsuranceComponents/TotalProviders"

function InsuranceDashboard() {
  return (
    <section className=" h-full">
      <div className="m-5 flex">
        <div>
          <PendingProviders />
        </div>
        <div>
          <TotalProviders />
        </div>
        <div>
          <AddProvider />
        </div>
      </div>
    </section>
  )
}

export default InsuranceDashboard