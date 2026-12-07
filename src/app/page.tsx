import Header from "@/components/Header";
import { headerIcons } from "@/components/serverIcons";
import Hero from "@/sections/Hero";
import FranjaDestinos from "@/sections/FranjaDestinos";
import Beneficios from "@/sections/Beneficios";
import Destinos from "@/sections/Destinos";
import ComoFunciona from "@/sections/ComoFunciona";
import Galeria from "@/sections/Galeria";
import Preguntas from "@/sections/Preguntas";
import Contacto from "@/sections/Contacto";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <Header icons={headerIcons} />
      <main id="contenido">
        <Hero />
        <FranjaDestinos />
        <Beneficios />
        <Destinos />
        <ComoFunciona />
        <Galeria />
        <Preguntas />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
