import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { CursorDot } from "./components/ui/CursorDot";
import { OpeningReveal } from "./components/ui/OpeningReveal";
import { Footer } from "./layout/Footer";
import { Navbar } from "./layout/Navbar";
import { AppRouter } from "./routes/AppRouter";

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <OpeningReveal />
        <CursorDot />
        <a className="skip-link" href="#about">Skip introduction</a>
        <Navbar />
        <main>
          <AppRouter />
        </main>
        <Footer />
      </MotionConfig>
    </BrowserRouter>
  );
}
