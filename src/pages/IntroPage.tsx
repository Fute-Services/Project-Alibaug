import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import IntroSequence from "../components/Home/IntroSequence";

export default function IntroPage() {
    const navigate = useNavigate();
    // replace: the intro advances by itself, so leaving it in the history would
    // bounce the browser's Back button straight forward to /home again.
    const enter = useCallback(() => navigate("/home", { replace: true }), [navigate]);
    return <IntroSequence onComplete={enter} />;
}
