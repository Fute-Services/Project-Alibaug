import logo from "../assets/Home/Coral reserve logo.png";

/** Top-left brand: the Coral Reserve wordmark with the township line below it.
    onPhoto: light gold line for pages with a dark, busy photo behind it. */
const BrandMark = ({ className = "z-50", onPhoto = false }: { className?: string; onPhoto?: boolean }) => (
    <div className={`brand-mark ${onPhoto ? "on-photo" : ""} absolute top-4 left-10 md:top-5 md:left-16 lg:top-7 lg:left-24 pointer-events-none select-none ${className}`}>
        {/* The source is a wide ~12:1 wordmark: fix the height, let the width scale */}
        <img src={logo} alt="Coral Reserve" className="h-[12px] md:h-[16px] lg:h-[19px] w-auto object-contain" />
        <p>Hiranandani Sands, Alibaug</p>
    </div>
);

export default BrandMark;
