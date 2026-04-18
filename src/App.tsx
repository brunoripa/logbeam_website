import { NavBar } from "./components/NavBar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-primary/30">
      <NavBar />
      <Hero />
      <Features />
      <Pricing />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent" />
      <Footer />
    </div>
  );
}
