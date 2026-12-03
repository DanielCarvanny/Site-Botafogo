import Image from "next/image";
import Animar from "./Animar";
import {fotos} from "@/lib/dados"

export default function Galeria(){
    return(
        <section className="space-y-8 bg-black px-6 py-24">
            {fotos.map((f, i) => (
                <Animar key={f.src} de={{clipPath: i % 2 ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)"}}>
                    <figure className="relative mx-auto h-[70vh] max-w-6xl">
                        <Image src={f.src} alt={f.legenda} fill sizes="100vw" className="object-cover grayscale" />
                        <figcaption className="absolute bottom-6 left-6 bg-black/70 px-4 py-2 text-white">
                            {f.legenda}
                        </figcaption>
                    </figure>
                </Animar>
            ))}
        </section>
    );
}