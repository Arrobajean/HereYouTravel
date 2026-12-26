import PageTitle from "@/components/PageTitle";
import Seo from "@/components/Seo";
import QuoteSection from "@/components/trips/QuoteSection";
import TripCatalogue from "@/components/trips/TripCatalogue";

export default function Destinations() {
  return (
    <>
      <Seo title="Destinos" description="Catálogo de viajes desde Miami: filtra por tipo, presupuesto y duración, y calcula el precio en la misma página." />
      <div className="wrap pt-28 md:pt-40">
        <PageTitle title="Seis viajes desde Miami">Filtra por lo que quieres gastar o por los días que tienes. El precio es por persona, con vuelos.</PageTitle>
        <h2 className="sr-only">Catálogo</h2>
        <div className="mt-10 md:mt-16"><TripCatalogue /></div>
        <div className="air"><QuoteSection /></div>
      </div>
    </>
  );
}
