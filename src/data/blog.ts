import type { PhotoName } from "./photos";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  photo: PhotoName;
  date: string;
  intro: string;
  plans: { name: string; description: string }[];
  tip: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "turquia",
    title: "Turquía: seis paradas para un primer viaje",
    description: "Estambul, Capadocia, Éfeso y Pamukkale en un mismo viaje, y cuándo ir para no pasar calor.",
    photo: "santa-sofia",
    date: "Junio de 2025",
    intro:
      "Turquía es grande y en doce días no cabe todo. Estas son las seis paradas que ponemos en casi todos los itinerarios, en el orden en que las haríamos.",
    plans: [
      {
        name: "Santa Sofía y la Mezquita Azul",
        description: "Están una enfrente de la otra. Ve a primera hora y lleva los hombros cubiertos; el pañuelo te lo prestan en la entrada de la mezquita.",
      },
      {
        name: "El Bósforo en barco",
        description: "Un paseo de hora y media entre Europa y Asia. Al atardecer se ve la ciudad encenderse.",
      },
      {
        name: "Capadocia en globo",
        description: "Se vuela al amanecer y dura cerca de una hora. Si hay viento se cancela, así que resérvalo para tu primera mañana y te quedará otra de margen.",
      },
      {
        name: "La ciudad subterránea de Derinkuyu",
        description: "Varios pisos excavados en la roca, con cuadras, cocinas y pozos. Los pasillos son estrechos: si te agobian los sitios cerrados, sáltatela.",
      },
      {
        name: "Pamukkale",
        description: "Terrazas blancas de agua templada. Se camina descalzo. Arriba están las ruinas de Hierápolis, que mucha gente se pierde.",
      },
      {
        name: "Éfeso",
        description: "La biblioteca de Celso y un teatro romano enorme. Casi no hay sombra: gorra y agua.",
      },
    ],
    tip: "Los mejores meses son de abril a junio, y septiembre y octubre. En agosto el interior pasa de los 35 grados.",
  },
  {
    slug: "miami",
    title: "Seis planes en Miami si tienes una escala larga",
    description: "Qué ver en la ciudad desde la que salen todos nuestros viajes, con uno o dos días libres.",
    photo: "miami-playa",
    date: "Mayo de 2025",
    intro:
      "Todos nuestros vuelos salen de aquí, y muchos viajeros llegan el día antes. Estos son los planes que recomendamos a quien tiene una tarde o un fin de semana.",
    plans: [
      {
        name: "South Beach y sus edificios art déco",
        description: "Ocean Drive se recorre a pie en una hora. Ve antes de las diez, cuando la luz da en las fachadas y aún no hay gente.",
      },
      {
        name: "Los murales de Wynwood",
        description: "Un barrio de almacenes pintados de arriba abajo. Alrededor hay cafés y galerías para toda la tarde.",
      },
      {
        name: "La Calle Ocho",
        description: "Café cubano en la ventanilla y partidas de dominó en el parque Máximo Gómez.",
      },
      {
        name: "Los Everglades en hidrodeslizador",
        description: "A menos de una hora en coche. Se ven caimanes, garzas y mucha hierba. Lleva repelente.",
      },
      {
        name: "El museo Pérez",
        description: "Arte contemporáneo con una terraza sobre la bahía. Buen plan para las horas de más calor.",
      },
      {
        name: "Kayak en la bahía Vizcaína",
        description: "Agua tranquila, manglares y los rascacielos al fondo. Se alquila por horas.",
      },
    ],
    tip: "De diciembre a abril llueve poco y el calor se lleva bien. En verano hay tormenta casi todas las tardes: deja los planes de playa para la mañana.",
  },
  {
    slug: "dubai",
    title: "Seis planes en Dubái además de los rascacielos",
    description: "El barrio antiguo, el desierto y una excursión a Abu Dabi. Y sí, también el Burj Khalifa.",
    photo: "dubai",
    date: "Abril de 2025",
    intro:
      "Dubái no está en el catálogo, pero nos lo piden mucho para viajes a medida. Con cuatro días da tiempo a ver la ciudad nueva y la vieja.",
    plans: [
      {
        name: "El Burj Khalifa al atardecer",
        description: "El mirador más visitado está en la planta 124. La franja de la puesta de sol se agota: compra la entrada con días de margen.",
      },
      {
        name: "El barrio de Al Fahidi",
        description: "Casas de adobe con torres de viento, patios y museos pequeños. Es el Dubái de antes del petróleo.",
      },
      {
        name: "Cruzar el canal en abra",
        description: "Una barca de madera te lleva de Al Fahidi a los zocos por un dírham. Lleva monedas.",
      },
      {
        name: "Los zocos de Deira",
        description: "El de las especias y el del oro están pegados. Se regatea, y sin prisa sale mejor.",
      },
      {
        name: "Una tarde en el desierto",
        description: "Dunas en todoterreno y cena al aire libre. Si no te gustan las curvas, pide la versión sin dunas.",
      },
      {
        name: "La mezquita Sheikh Zayed, en Abu Dabi",
        description: "Está a hora y media en coche. La entrada es gratis, pero hay que reservarla e ir tapado.",
      },
    ],
    tip: "Ve de noviembre a marzo. En verano se pasa de 40 grados y la vida se hace dentro de los edificios.",
  },
];

export const findPost = (slug?: string) => blogPosts.find((post) => post.slug === slug);
