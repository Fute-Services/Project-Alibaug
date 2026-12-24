import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Image, Info, Video } from "lucide-react";
import RailLink, { type RailItem } from "./RailLink";

const navItems: RailItem[] = [
  { path: "/project-info", label: "Project Info", icon: Info },
  { path: "/walkthrough", label: "Walkthrough", icon: Video },
  { path: "/gallery", label: "Gallery", icon: Image },
];

const RightNavbar = () => (
  <div className="fixed right-4 md:right-5 lg:right-8 top-1/2 -translate-y-1/2 z-50 scale-[.5] md:scale-[.72] lg:scale-100">
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "tween", ease: [0.25, 1, 0.5, 1], duration: 1.2, delay: 0.2 }}
      className="flex flex-col items-center gap-2.5"
    >
      <nav className="rail" aria-label="More">
        {navItems.map((item) => <RailLink key={item.path} {...item} />)}
      </nav>
      <Link to="/360" className="rail-round" aria-label="360° view">360°</Link>
    </motion.div>
  </div>
);

export default RightNavbar;
