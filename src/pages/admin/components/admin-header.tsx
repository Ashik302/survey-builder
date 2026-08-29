import { useLogoutMutation } from "@/features/auth/auth-hooks";
import {
  ClipboardList,
  LogOut,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AdminHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const logoutMutation = useLogoutMutation();

  const isSurveyActive =
    location.pathname.startsWith("/admin");

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();

      toast.success("Signed out successfully");

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error("Logout failed:", error);

      toast.error("Failed to sign out. Please try again.");
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        <Link
          to="/admin"
          className="flex items-center gap-2 text-slate-900"
        >
          <ClipboardList className="size-5 text-blue-600" />

          <span className="font-semibold">
            SurveyFlow
          </span>
        </Link>

        <nav className="flex items-center gap-1">

          <Link
            to="/admin"
            title="Surveys"
            aria-label="Surveys"
            className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition ${
              isSurveyActive
                ? "bg-blue-50 text-blue-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <ClipboardList className="size-4" />

            <span className="hidden sm:inline">
              Surveys
            </span>
          </Link>

          <button
            type="button"
            title="Sign out"
            aria-label="Sign out"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            className="ml-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut className="size-4" />

            <span className="hidden sm:inline">
              {logoutMutation.isPending
                ? "Signing out..."
                : "Sign out"}
            </span>
          </button>

        </nav>
      </div>
    </header>
  );
};

export default AdminHeader;