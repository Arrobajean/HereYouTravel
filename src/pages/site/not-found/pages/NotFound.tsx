import Button from "@/components/Button";
import Flaps from "@/components/Flaps";
import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Página no encontrada" description="Esta dirección no existe." />
      <div className="wrap pt-28 md:pt-40">
        <div className="board mb-10 max-w-xl"><Flaps text="404" length={3} intro /></div>
        <PageTitle title="Aquí no hay ningún viaje">La dirección no existe o ha cambiado. Desde el catálogo llegas a todos los destinos.</PageTitle>
        <Button to="/destinos" className="mt-9">Ver los viajes</Button>
      </div>
    </>
  );
}
