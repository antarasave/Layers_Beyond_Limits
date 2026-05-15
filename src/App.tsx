import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PillarsStrip } from "./components/PillarsStrip";
import { Mission } from "./components/Mission";
import { Story } from "./components/Story";
import { ExploreStrip } from "./components/ExploreStrip";
import { ImpactBarron } from "./components/ImpactBarron";
import { PathwaysTabs } from "./components/PathwaysTabs";
import { Programs } from "./components/Programs";
import { SummerCamps } from "./components/SummerCamps";
import { Donate } from "./components/Donate";
import { Partner } from "./components/Partner";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <PillarsStrip />
        <Mission />
        <Story />
        <ExploreStrip />
        <ImpactBarron />
        <PathwaysTabs />
        <Programs />
        <SummerCamps />
        <Donate />
        <Partner />
      </main>
      <Footer />
    </div>
  );
}
