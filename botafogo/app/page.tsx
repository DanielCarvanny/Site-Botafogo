import Galeria from "@/components/Galeria";
import Hero from "@/components/Hero";
import Historia from "@/components/Historia";
import {titulos} from "@/lib/dados"
import TituloCard from "@/components/TituloCard";
import Titulos from "@/components/Titulos";

export default function Home() {
  return (
    <main>
      <Hero/>
      <Galeria/>
      <Historia/>
      <Titulos/>
    </main>
  );
}
