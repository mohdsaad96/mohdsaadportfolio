import Hero from "./Hero";
import ServicesSection from "./ServicesSection";
import ToolsShowcase from "./ToolsShowcase";

export default function Home() {
  return (
    <div className="bg-background">
      <Hero />
      <ServicesSection />
      <ToolsShowcase />
    </div>
  );
}