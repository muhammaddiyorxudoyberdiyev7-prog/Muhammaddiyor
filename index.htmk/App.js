import AdminPanel from "./pages/AdminPanel";
import AdminRoute from "./components/AdminRoute";
<Route 
  path="/admin" 
  element={
    <AdminRoute>
      <AdminPanel />
    </AdminRoute>
  } 
/>