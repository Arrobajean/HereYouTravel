import { Link } from "react-router-dom";
import ExperienceTiles from "@/components/ExperienceTiles";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import { experiences } from "@/data/experiences";

export default function Experiences() {
  return (
    <>
      <Seo title="Experiencias" description="Viajes en grupo, de lujo, bodas en Punta Cana y reunificación familiar, desde Miami." />
      <div className="wrap pb-20 pt-32 md:pb-32 md:pt-40">
        <PageTitle title="Cuatro formas de viajar">Con un grupo, a vuestro aire, para casaros o para volver a juntar a la familia.</PageTitle>
        <h2 className="sr-only">Experiencias</h2>
        <div className="mt-12"><ExperienceTiles experiences={experiences} /></div>
        <div className="mt-16 flex flex-col items-start gap-6 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[50ch] text-xl leading-relaxed">¿Prefieres empezar por el destino? En el catálogo puedes filtrar por tipo de viaje, precio y días.</p>
          <Link to="/destinos" className="btn btn-brand shrink-0">Ver el catálogo</Link>
        </div>
      </div>
    </>
  );
}
