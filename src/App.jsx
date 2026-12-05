import { BrowserRouter, Route, Routes } from "react-router-dom"
import ProtectedLayout from "./pages/ProtectedLayout"
import ProviderLayout from "./pages/ProviderLayout"
import ProviderDashboard from "./components/Dashboards/ProviderDashboard"
import SysAdminLayout from "./pages/SysAdminLayout"
import SysAdminDashboard from "./components/Dashboards/SysAdminDashboard"
import InsuranceLayout from "./pages/InsuranceLayout"
import InsuranceDashboard from "./components/Dashboards/InsuranceDashboard"
import Organizations from "./components/sharedComponents/SysAdminComponents/Organizations"
import SystemLogs from "./components/sharedComponents/SysAdminComponents/SysAdminLogs"
import Visits from "./components/sharedComponents/Visits"
import Preauths from "./components/sharedComponents/Preauths"
import ProviderReports from "./components/sharedComponents/ProviderReports"
import ActiveClaims from "./components/sharedComponents/ActiveClaims"
import ActiveProviders from "./components/sharedComponents/ActiveProviders"
import Login from "./pages/auth/Login"
import { SysAdminSignup } from "./pages/auth/SysAdminSignup"
import { ProviderSignup } from "./pages/auth/ProviderSignup"
import { InsuranceSignup } from "./pages/auth/InsuranceSignup"
import Unathourized from "./pages/Unathourized"

function App() {
  return (
    <BrowserRouter>
       <Routes>
      <Route element={<ProtectedLayout allowdRoles={["provider"]}/>}>
        <Route path="/provider" element={<ProviderLayout />} >
          <Route path="" element={<ProviderDashboard />} />
          <Route path="visit" element={<Visits />}/>
          <Route path="preauths" element={<Preauths />}/>
          <Route path="providerreports" element={<ProviderReports />}/>
        </Route>
      </Route>

      <Route element={<ProtectedLayout allowdRoles={["platform_admin"]}/>}>
        <Route path="/admin" element={<SysAdminLayout />} >
          <Route path="" element={<SysAdminDashboard />} />
          <Route path="organizations" element={<Organizations />}/>
          <Route path="logs" element={<SystemLogs />}/>
        </Route>
      </Route>

      <Route element={<ProtectedLayout allowdRoles={["insurance_admin"]}/>}>
        <Route path="/insurance" element={<InsuranceLayout />} >
          <Route path="" element={<InsuranceDashboard />} />
          <Route path="active" element={<ActiveClaims />}/>
          <Route path="providers" element={<ActiveProviders />}/>
        </Route>
      </Route>

      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unathourized" element={<Unathourized />}/>
    <Route path="/signup/admin" element={<SysAdminSignup />} />
    <Route path="/signup/provider" element={<ProviderSignup />} />
    <Route path="/signup/insurance" element={<InsuranceSignup />} />
    </Routes>
    </BrowserRouter>
   
  )
}

export default App