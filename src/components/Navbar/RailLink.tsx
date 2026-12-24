import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

export interface RailItem {
    path: string;
    label: string;
    icon: LucideIcon;
}

/** One entry of a side rail: round icon with its label, gold-tinted when active. */
const RailLink = ({ path, label, icon: Icon }: RailItem) => (
    <NavLink to={path} className="rail-item">
        <span className="rail-icon"><Icon size={18} strokeWidth={1.6} /></span>
        <span>{label}</span>
    </NavLink>
);

export default RailLink;
