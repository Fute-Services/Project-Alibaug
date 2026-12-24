import HomeLink from "./HomeLink";

/** Page header: Back to Home on the right, and the brand on the left, as on Azure Bay and the Villa interface:
    CORAL RESERVE | HIRANANDANI SANDS, ALIBAUG on one line (stacked on small screens).
    onPhoto: white and light gold, for pages with a dark, busy photo behind it. */
const BrandMark = ({ className = "z-50", onPhoto = false }: { className?: string; onPhoto?: boolean }) => (
    <>
        <p className={`brand-mark ${onPhoto ? "on-photo" : ""} absolute top-4 left-10 md:top-5 md:left-16 lg:top-4 lg:left-[clamp(12px,2vw,40px)] pointer-events-none select-none ${className}`}>
            Coral Reserve<small>Hiranandani Sands, Alibaug</small>
        </p>
        <HomeLink />
    </>
);

export default BrandMark;
