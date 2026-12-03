import Galeria from "@/components/Galeria";
import Hero from "@/components/Hero";
import Historia from "@/components/Historia";
import Image from "next/image";
import {titulos} from "@/lib/dados"
import TituloCard from "@/components/TituloCard";

export default function Home() {
  return (
    <main>
      <Hero/>
      <Historia/>
      <section id="titulos" className="grid gap-8 bg-black px-6 py-24 text-white md:grid-cols-3">
        {titulos.map((t) =>(
          <TituloCard key={t.slug} {...t} />
        ))}
      </section>
      <Galeria/>
    </main>
  );
}
