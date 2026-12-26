import type { PhotoName } from "./photos";

export interface Experience {
  slug: string;
  title: string;
  /** Cómo sigue la frase del filtro: «Quiero ir a Japón, en grupo…». */
  label: string;
  tagline: string;
  description: string;
  photo: PhotoName;
  included: string[];
  steps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const experiences: Experience[] = [
  {
    slug: "viajes-en-grupo",
    title: "Viajes en grupo",
    label: "en grupo",
    tagline: "Con guía, fechas cerradas y gente con las mismas ganas.",
    description:
      "Salidas a Japón, Perú, Tailandia, Turquía y Egipto con un guía que habla español. Los grupos son de 10 a 20 personas, el itinerario está cerrado y cada día queda un rato libre para ir a tu aire. Mucha gente viene sola.",
    photo: "shibuya",
    included: [
      "Vuelos de ida y vuelta desde Miami",
      "Hotel con desayuno",
      "Traslados entre el aeropuerto y el hotel",
      "Excursiones y entradas del itinerario",
      "Guía en español en el destino",
      "Seguro de viaje",
    ],
    steps: [
      { title: "Eliges destino y mes", description: "Míralo en el catálogo y calcula el precio para los que vais." },
      { title: "Reservas con el 30 %", description: "Tu plaza queda guardada. El resto se paga 30 días antes de salir." },
      { title: "Recibes el plan", description: "Itinerario día a día, datos del grupo y una lista de qué meter en la maleta." },
      { title: "Salimos", description: "El guía os espera en el aeropuerto de destino y os acompaña en las visitas." },
    ],
    faqs: [
      {
        question: "¿Puedo ir solo?",
        answer: "Sí. Puedes compartir habitación con otra persona del grupo o pagar un suplemento y dormir solo.",
      },
      {
        question: "¿Y si tengo que cancelar?",
        answer:
          "Hasta 60 días antes te devolvemos la señal menos los gastos de gestión. Entre 60 y 30 días, la mitad. Después no hay devolución, así que conviene añadir un seguro de cancelación.",
      },
      {
        question: "No vivo en Miami. ¿Puedo unirme en el destino?",
        answer: "Sí. Te descontamos el vuelo del grupo y te buscamos uno desde tu ciudad que llegue a la misma hora.",
      },
    ],
  },
  {
    slug: "viajes-de-lujo",
    title: "Viajes de lujo",
    label: "de lujo",
    tagline: "Un itinerario solo para vosotros, al ritmo que queráis.",
    description:
      "Partimos de uno de nuestros viajes y lo cambiamos entero: hoteles de cinco estrellas, traslados privados, guía para vosotros solos y las paradas que os apetezcan. También preparamos destinos que no están en el catálogo, como Dubái.",
    photo: "dubai",
    included: [
      "Itinerario hecho desde cero",
      "Vuelos en clase preferente si los quieres",
      "Hoteles de cinco estrellas o pequeños con encanto",
      "Traslados privados",
      "Visitas con guía propio",
      "Un asesor al teléfono durante el viaje",
    ],
    steps: [
      { title: "Nos cuentas el viaje", description: "Fechas, presupuesto y qué os gusta. En la oficina o por videollamada." },
      { title: "Te mandamos una propuesta", description: "En 48 horas tienes el plan día a día, los hoteles y el precio." },
      { title: "La ajustamos", description: "Cambiamos lo que haga falta. Las revisiones no se cobran." },
      { title: "Viajáis", description: "El mismo asesor que lo preparó responde si surge algo." },
    ],
    faqs: [
      {
        question: "¿Hay un presupuesto mínimo?",
        answer: "No. Como referencia, una semana con hoteles de cinco estrellas suele empezar en unos $3,000 por persona.",
      },
      {
        question: "¿Preparáis aniversarios y pedidas de mano?",
        answer: "Sí. Hablamos con el hotel para la cena, la habitación o lo que tengas en la cabeza.",
      },
    ],
  },
  {
    slug: "bodas-punta-cana",
    title: "Bodas en Punta Cana",
    label: "a casarme",
    tagline: "Vosotros os casáis. De los vuelos de los invitados nos ocupamos nosotros.",
    description:
      "Os ayudamos a elegir hotel, reservamos las habitaciones de los invitados a precio de grupo y coordinamos los vuelos para que lleguen el mismo día. El equipo de bodas del hotel monta la ceremonia y nosotros hablamos con ellos por vosotros.",
    photo: "republica-dominicana",
    included: [
      "Comparativa de hoteles con sus menús y espacios",
      "Habitaciones para invitados a precio de grupo",
      "Vuelos desde varias ciudades",
      "Trato directo con el equipo de bodas del hotel",
      "Noches extra para la luna de miel",
    ],
    steps: [
      { title: "Nos contáis la idea", description: "Número de invitados, fecha aproximada y presupuesto." },
      { title: "Os enseñamos tres hoteles", description: "Con fotos, precios por habitación y lo que incluye cada boda." },
      { title: "Avisamos a los invitados", description: "Cada uno recibe su reserva y paga la suya." },
      { title: "Llega el día", description: "Alguien de la agencia está pendiente de los vuelos y los traslados." },
    ],
    faqs: [
      {
        question: "¿Con cuánto tiempo hay que empezar?",
        answer: "Entre 9 y 12 meses antes, sobre todo si os casáis de noviembre a abril. Con menos margen hay menos hoteles donde elegir.",
      },
      {
        question: "¿Pueden venir invitados de otros países?",
        answer: "Sí. Buscamos el vuelo de cada uno y juntamos los traslados por horas de llegada.",
      },
      {
        question: "¿El fotógrafo está incluido?",
        answer: "Depende del hotel. La decoración básica y el banquete suelen entrar; el fotógrafo casi siempre se paga aparte.",
      },
    ],
  },
  {
    slug: "reunificacion-familiar",
    title: "Reunificación familiar",
    label: "a ver a los míos",
    tagline: "Traemos a los tuyos, vengan de donde vengan.",
    description:
      "Buscamos los vuelos de tus padres, tus hijos o tus hermanos, cuadramos las escalas y te explicamos qué documentos pide cada aerolínea. El día del viaje seguimos el vuelo y te avisamos si cambia algo.",
    photo: "miami",
    included: [
      "Búsqueda de vuelos para uno o varios pasajeros",
      "Escalas con tiempo suficiente",
      "Lista de documentos según el país de salida",
      "Seguimiento el día del vuelo",
      "Atención en español por teléfono y WhatsApp",
    ],
    steps: [
      { title: "Nos cuentas quién viaja", description: "Desde dónde, cuándo y si alguien necesita ayuda en el aeropuerto." },
      { title: "Te mandamos opciones", description: "En 24 horas tienes dos o tres vuelos con su precio." },
      { title: "Reservamos", description: "Tú eliges y nosotros enviamos los billetes a quien viaja." },
      { title: "Seguimos el vuelo", description: "Si hay un retraso o un cambio, te llamamos." },
    ],
    faqs: [
      {
        question: "¿Tramitáis visados?",
        answer: "No. Te decimos qué suele pedir cada país, pero el trámite se hace con la embajada o con un abogado.",
      },
      {
        question: "¿Pueden viajar desde ciudades distintas?",
        answer: "Sí. Cuadramos los vuelos para que lleguen con pocas horas de diferencia.",
      },
    ],
  },
];

export const findExperience = (slug?: string) => experiences.find((experience) => experience.slug === slug);
