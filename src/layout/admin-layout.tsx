import AdminHeader from "@/pages/admin/components/admin-header";
import { Outlet } from "react-router-dom";


const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <AdminHeader />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;