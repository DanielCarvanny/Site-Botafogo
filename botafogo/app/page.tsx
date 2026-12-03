import Galeria from "@/components/Galeria";
import Hero from "@/components/Hero";
import Historia from "@/components/Historia";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero/>
      <Historia/>
      <Galeria/>
    </main>
  );
}
