import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import bgImage from "../../assets/Home/Screen/screen 2,3.webp";
import homepageBg from "../../assets/homepagefinal1.webp";

interface IntroSequenceProps {
    onComplete: () => void;
}

const TITLE_DURATION = 2800; // how long the title stays up once its image is visible
const MAX_IMAGE_WAIT = 6000; // never hold the visitor longer than this for a slow image

/** Opening page: the Coral Reserve title over the aerial view, then the main page. */
export default function IntroSequence({ onComplete }: IntroSequenceProps) {
    const [ready, setReady] = useState(false);

    // Preload the homepage background image to prevent blink when navigating to it
    useEffect(() => {
        const img = new Image();
        img.src = homepageBg;
    }, []);

    useEffect(() => {
        const t = ready
            ? setTimeout(onComplete, TITLE_DURATION)
            : setTimeout(() => setReady(true), MAX_IMAGE_WAIT);
        return () => clearTimeout(t);
    }, [ready, onComplete]);

    return (
        <div className="relative w-screen h-screen overflow-hidden bg-black select-none z-[9999]">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: ready ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
            >
                {/* The image is three screens tall; the aerial view is its bottom third */}
                <img
                    src={bgImage}
                    alt="Aerial view of Coral Reserve"
                    onLoad={() => setReady(true)}
                    className="absolute bottom-0 left-0 w-full h-[300vh] max-w-none object-cover"
                />

                {/* Dark Elegant Overlay */}
                <div className="absolute inset-0 bg-black/45" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <h1
                        className="text-white text-xl md:text-3xl lg:text-[40px] font-medium tracking-[0.12em] uppercase leading-snug mb-6"
                        style={{ fontFamily: "'Cinzel', serif" }}
                    >
                        CORAL RESERVE
                    </h1>
                    <p
                        className="text-white/90 text-xs md:text-sm lg:text-[15px] font-normal tracking-[0.2em] uppercase leading-relaxed max-w-[750px]"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                        FINEST PLOTTED DEVELOPMENT AT HIRANANDANI SANDS, ALIBAUG
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
