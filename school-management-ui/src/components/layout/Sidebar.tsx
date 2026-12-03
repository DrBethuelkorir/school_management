import { NavLink } from "react-router-dom";
import { GraduationCap, X } from "lucide-react";
import { NAV_ITEMS } from "../../utils/constants";
import type { Role } from "../../types";

interface Props {
  role: Role;
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ role, open, onClose }: Props) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col
        transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200">
          <div className="flex items-center gap-2.5 text-[15px] font-semibold text-brand-700">
            <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-accent bg-brand-600 text-accent">
              <GraduationCap size={18} />
            </span>
            Soliat Boys
          </div>
          <button className="lg:hidden text-muted" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS[role].map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === `/${role}`}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition
                ${isActive ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100"}`
              }
            >
              <Icon size={19} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
