import { motion } from "framer-motion";
import { FileText, House, LandPlot, MapPin, WavesLadder } from "lucide-react";
import RailLink, { type RailItem } from "./RailLink";

const navItems: RailItem[] = [
  { path: "/home", label: "Home", icon: House },
  { path: "/location", label: "Location", icon: MapPin },
  { path: "/amenities", label: "Amenities", icon: WavesLadder },
  { path: "/project-details", label: "Project Details", icon: LandPlot },
  { path: "/brochure", label: "Brochure", icon: FileText },
];

const LeftNavbar = () => (
  <motion.nav
    aria-label="Sections"
    initial={{ x: -100, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ type: "tween", ease: [0.25, 1, 0.5, 1], duration: 1.2, delay: 0.2 }}
    className="rail"
  >
    {navItems.map((item) => <RailLink key={item.path} {...item} />)}
  </motion.nav>
);

export default LeftNavbar;
