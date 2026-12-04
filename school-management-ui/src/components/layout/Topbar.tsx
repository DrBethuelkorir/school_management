import { LogOut, Menu } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ROLE_LABELS } from "../../utils/constants";

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    const role = user?.role ?? "student";
    logout();
    navigate(`/login/${role}`, { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between">
      <button className="lg:hidden p-2 -ml-2 text-slate-600" onClick={onMenu}>
        <Menu size={22} />
      </button>
      <div className="hidden lg:block" />

      <div className="flex items-center gap-4">
        {/* <div className="text-right leading-tight">
          <p className="text-sm font-semibold capitalize">{user?.name}</p>
          <p className="text-xs text-muted">{user && ROLE_LABELS[user.role]}</p>
        </div> */}
        <div className="flex items-center gap-4">
          <Link
            to={`/${user?.role}/profile`}
            className="flex items-center gap-3 rounded-lg px-2 py-1 hover:bg-slate-100"
          >
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold capitalize">{user?.name}</p>
              <p className="text-xs text-muted">
                {user && ROLE_LABELS[user.role]}
              </p>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-brand-100 font-semibold uppercase text-brand-700">
              {user?.name[0]}
            </div>
          </Link>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
