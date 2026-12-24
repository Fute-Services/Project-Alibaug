import { Undo2 } from "lucide-react";

// Hiranandani Sands main interface: same link as Azure Bay and the Villa interface
const SANDS_HOME = "https://sands-glass-gallery.vercel.app";

/** Top-right button back to the Hiranandani Sands main interface. */
const HomeLink = () => (
    <a className="home-link" href={SANDS_HOME} aria-label="Back to Home, Hiranandani Sands">
        <Undo2 size={18} strokeWidth={1.6} /><span>Back to Home</span>
    </a>
);

export default HomeLink;
