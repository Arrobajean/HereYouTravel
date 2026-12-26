import Button from "@/components/Button";
import ExperienceTiles from "@/components/ExperienceTiles";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { experiences } from "@/data/experiences";

export default function Experiences() {
  return (
    <>
      <Seo title="Experiencias" description="Viajes en grupo, de lujo, bodas en Punta Cana y reunificación familiar, desde Miami." />
      <div className="wrap pt-28 md:pt-40">
        <PageTitle title="Cuatro formas de viajar">Con un grupo, a vuestro aire, para casaros o para volver a juntar a la familia.</PageTitle>
        <h2 className="sr-only">Experiencias</h2>
        <div className="mt-12 md:mt-20"><ExperienceTiles experiences={experiences} /></div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 md:mt-32">
          <p className="max-w-[30ch] text-2xl font-bold leading-[1.15] tracking-[-0.03em] md:text-4xl md:leading-[1.1]">¿Prefieres empezar por el destino? En el panel filtras por precio y por días.</p>
          <Button to="/destinos">Ver el catálogo</Button>
        </div>
      </div>
    </>
  );
}
