
import { Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tenants from "./pages/Tenants";
import TenantDetails from "./pages/TenantDetails";
import Rooms from "./pages/Rooms";
import RoomDetails from "./pages/RoomDetails";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import Finances from "./pages/Finances";
import TenantFees from "./pages/TenantFees";
import Maintenance from "./pages/Maintenance";
import Suppliers from "./pages/Suppliers";
import Inventory from "./pages/Inventory";
import OutingsAndLeaves from "./pages/OutingsAndLeaves";
import Mess from "./pages/Mess";
import Onboarding from "./pages/Onboarding";
import Support from "./pages/Support";
import Unauthorized from "./pages/Unauthorized";
import PrivateRoute from "./components/security/PrivateRoute";
import { useAuth } from "./contexts/AuthContext";
import Messaging from "./pages/Messaging";

function App() {
  const { isLoading } = useAuth();

  // Show loading state while auth is initializing
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/30 border-t-primary"></div>
          <p className="text-sm text-muted-foreground">Loading secure environment...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      {/* Onboarding Routes */}
      <Route path="/onboarding/*" element={<Onboarding />} />
      
      {/* Authenticated Routes */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <AppLayout />
          </PrivateRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="tenants" element={<Tenants />} />
        <Route path="tenants/:id" element={<TenantDetails />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="rooms/:id" element={<RoomDetails />} />
        <Route 
          path="finances" 
          element={
            <PrivateRoute requiredPermission="view_finances">
              <Finances />
            </PrivateRoute>
          }
        />
        <Route path="tenant-fees" element={<TenantFees />} />
        <Route path="maintenance" element={<Maintenance />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="outings" element={<OutingsAndLeaves />} />
        <Route path="mess" element={<Mess />} />
        <Route path="messaging" element={<Messaging />} />
        <Route path="support" element={<Support />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
