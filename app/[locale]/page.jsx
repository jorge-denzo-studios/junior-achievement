import Hero from "../../components/home/Hero";
import Legado from "../../components/home/Legado";
import Timeline from "../../components/home/Timeline";
import MisionVisionSection from "../../components/home/MisionVisionSection";
import ValoresCards from "../../components/home/ValoresCards";
import Mensaje from "../../components/home/Mensaje";
import Join from "../../components/home/Join";

export default function Home() {

  return (
      <>
        <Hero />
        <Legado />
        <Timeline />
        <MisionVisionSection />
        <ValoresCards />
        <Mensaje />
        <Join />
      </>
  );
}
