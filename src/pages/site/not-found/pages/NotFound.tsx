import { Link } from "react-router-dom";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Página no encontrada" description="Esta dirección no existe." />
      <div className="wrap pb-24 pt-36 md:pb-32 md:pt-44">
        <PageTitle title="Aquí no hay ningún viaje">La dirección no existe o ha cambiado. Desde el catálogo llegas a todos los destinos.</PageTitle>
        <Link to="/destinos" className="btn btn-brand mt-9">Ver los viajes</Link>
      </div>
    </>
  );
}
