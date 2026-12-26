export interface Trip {
  /** También es el nombre de su foto en `data/photos.ts`. */
  slug: "japon" | "peru" | "tailandia" | "republica-dominicana" | "turquia" | "egipto";
  country: string;
  /** Cómo sale en el panel: diez láminas como mucho. */
  board: string;
  /** Ciudad de llegada y su código de aeropuerto, para la tarjeta de embarque. */
  city: string;
  code: string;
  route: string;
  days: number;
  /** Dólares por persona. */
  price: number;
  /** Slugs de `data/experiences.ts`: con ellos se filtra el catálogo. */
  styles: string[];
  description: string;
  highlights: string[];
  /** Un elemento por día: título y plan. */
  itinerary: [title: string, plan: string][];
  included: string[];
  notIncluded: string[];
}

export const trips: Trip[] = [
  {
    slug: "japon",
    country: "Japón",
    board: "Japón",
    city: "Tokio",
    code: "TYO",
    route: "Tokio, Kioto, Osaka e Hiroshima en tren bala",
    days: 10,
    price: 4899,
    styles: ["viajes-en-grupo", "viajes-de-lujo"],
    description:
      "Cuatro noches en Tokio y cinco entre Kioto y Osaka. Se viaja en tren bala, se come en sitios pequeños y hay un día entero para el monte Fuji.",
    highlights: ["Fushimi Inari", "Monte Fuji", "Tren bala", "Templos de Kioto", "Ciervos de Nara", "Isla de Miyajima"],
    itinerary: [
      ["Llegada a Tokio", "Te recogemos en el aeropuerto. Tarde libre para dar una vuelta por el barrio del hotel."],
      ["Tokio nuevo", "Shibuya, Harajuku, Shinjuku y Akihabara. Cena en una taberna japonesa."],
      ["Tokio antiguo", "El templo Senso-ji, los jardines del Palacio Imperial y Ginza."],
      ["Monte Fuji", "Excursión de día completo al lago Kawaguchi, con vistas al Fuji si el cielo lo permite."],
      ["En tren bala a Kioto", "El Pabellón Dorado y paseo por Gion al anochecer."],
      ["Templos de Kioto", "Los arcos rojos de Fushimi Inari, Kiyomizu-dera y el bosque de bambú de Arashiyama."],
      ["Nara", "El Gran Buda del templo Todai-ji y los ciervos sueltos por el parque."],
      ["Osaka", "El castillo por la mañana y Dotonbori por la noche, con takoyaki en la calle."],
      ["Hiroshima y Miyajima", "El Parque de la Paz y el arco rojo que se levanta sobre el mar."],
      ["Vuelta a casa", "Traslado al aeropuerto de Osaka."],
    ],
    included: [
      "Vuelos de ida y vuelta desde Miami",
      "9 noches en hoteles de 3 y 4 estrellas",
      "Desayunos",
      "Traslados entre aeropuerto y hotel",
      "Billetes de tren bala",
      "Guía en español en las excursiones",
      "Entradas a templos y visitas",
      "Seguro de viaje",
    ],
    notIncluded: ["Comidas y cenas, salvo la del segundo día", "Gastos personales", "Actividades fuera del itinerario"],
  },
  {
    slug: "peru",
    country: "Perú",
    board: "Perú",
    city: "Lima",
    code: "LIM",
    route: "Lima, Machu Picchu, Titicaca y Arequipa",
    days: 15,
    price: 2799,
    styles: ["viajes-en-grupo"],
    description:
      "De la costa a los Andes, subiendo poco a poco para acostumbrarse a la altura. Machu Picchu se visita con guía y se duerme al pie de la montaña.",
    highlights: ["Machu Picchu", "Cusco", "Valle Sagrado", "Lago Titicaca", "Cañón del Colca", "Cocina limeña"],
    itinerary: [
      ["Llegada a Lima", "Traslado al hotel y paseo de noche por Miraflores y Barranco."],
      ["Centro de Lima", "La Plaza de Armas, la catedral y una comida en el mercado."],
      ["Vuelo a Cusco", "Día tranquilo para acostumbrarse a la altura. Paseo por el barrio de San Blas."],
      ["Valle Sagrado", "Pisac, Chinchero y la fortaleza de Ollantaytambo."],
      ["Machu Picchu", "Tren a Aguas Calientes y visita con guía. Se duerme en el pueblo."],
      ["Vuelta a Cusco", "Mañana libre y tren de regreso por la tarde."],
      ["Alrededores de Cusco", "Qorikancha, Sacsayhuamán y Tambomachay."],
      ["Camino de Puno", "En autobús, con paradas en Andahuaylillas y Raqchi."],
      ["Lago Titicaca", "En barco a las islas flotantes de los Uros y a Taquile."],
      ["Arequipa", "Vuelo y visita al monasterio de Santa Catalina."],
      ["Cañón del Colca", "Carretera entre volcanes. Se duerme en Chivay."],
      ["Cruz del Cóndor", "Los cóndores salen a volar por la mañana. Vuelta a Arequipa."],
      ["Arequipa a pie", "La Plaza de Armas y el mirador de Yanahuara."],
      ["Vuelta a Lima", "Vuelo y tarde libre para compras."],
      ["Vuelta a casa", "Traslado al aeropuerto."],
    ],
    included: [
      "Vuelos desde Miami y vuelos internos",
      "14 noches en hoteles de 3 estrellas",
      "Desayunos",
      "Traslados entre aeropuerto y hotel",
      "Tren a Machu Picchu",
      "Guía en español en las excursiones",
      "Entradas a las visitas del itinerario",
      "Seguro de viaje",
    ],
    notIncluded: ["Comidas y cenas", "Propinas", "Gastos personales", "Subida al Huayna Picchu"],
  },
  {
    slug: "tailandia",
    country: "Tailandia",
    board: "Tailandia",
    city: "Bangkok",
    code: "BKK",
    route: "Bangkok, los templos del norte y las playas de Phuket",
    days: 15,
    price: 2899,
    styles: ["viajes-en-grupo", "viajes-de-lujo"],
    description:
      "Primero la ciudad, luego las montañas del norte y al final casi una semana de playa. Hay dos vuelos internos para no pasar horas en autobús.",
    highlights: ["Gran Palacio", "Ayutthaya", "Chiang Mai", "Elefantes en libertad", "Islas Phi Phi", "Playas de Phuket"],
    itinerary: [
      ["Llegada a Bangkok", "Traslado al hotel y tarde libre."],
      ["Bangkok", "El Gran Palacio, el Buda Esmeralda y Wat Pho."],
      ["Mercados", "El mercado flotante de Damnoen Saduak y el que se aparta cuando pasa el tren."],
      ["Ayutthaya", "Las ruinas de la antigua capital, en bici o en furgoneta."],
      ["Vuelo a Chiang Mai", "El templo Doi Suthep al atardecer, con la ciudad abajo."],
      ["Elefantes", "Día en un refugio donde se les ve de cerca sin montarlos."],
      ["Templos de Chiang Mai", "Wat Chedi Luang, Wat Phra Singh y el mercado nocturno."],
      ["Chiang Rai", "El Templo Blanco y el Triángulo de Oro."],
      ["Vuelo a Phuket", "Tarde de playa."],
      ["Islas Phi Phi", "En barco, con paradas para nadar y bucear con tubo."],
      ["Bahía de Phang Nga", "Kayak entre peñascos y cuevas."],
      ["Día libre", "Playa, masaje o nada."],
      ["Casco antiguo de Phuket", "Casas de colores, el Gran Buda y el cabo Promthep al ponerse el sol."],
      ["Último baño", "Día libre."],
      ["Vuelta a casa", "Traslado al aeropuerto."],
    ],
    included: [
      "Vuelos desde Miami y dos vuelos internos",
      "14 noches en hoteles de 3 y 4 estrellas",
      "Desayunos",
      "Traslados entre aeropuerto y hotel",
      "Excursiones del itinerario",
      "Guía en español",
      "Entradas a los templos",
      "Seguro de viaje",
    ],
    notIncluded: ["Comidas y cenas", "Propinas", "Gastos personales", "Masajes y deportes de agua"],
  },
  {
    slug: "republica-dominicana",
    country: "República Dominicana",
    board: "Punta Cana",
    city: "Punta Cana",
    code: "PUJ",
    route: "Una semana de playa en Punta Cana, con todo incluido",
    days: 7,
    price: 2125,
    styles: ["bodas-punta-cana"],
    description:
      "Hotel a pie de playa con comidas y bebidas incluidas. Hay una excursión a la isla Saona y el resto de días decides tú si te mueves o no.",
    highlights: ["Playa Bávaro", "Todo incluido", "Isla Saona", "Kayak y tubo", "Santo Domingo", "Circuito de aguas"],
    itinerary: [
      ["Llegada a Punta Cana", "Traslado al hotel."],
      ["Playa", "Día libre."],
      ["Isla Saona", "Excursión en catamarán con comida en la playa y guía en español."],
      ["En el agua", "Kayak, tabla de remo y tubo, prestados por el hotel."],
      ["Santo Domingo", "Día libre o excursión opcional a la zona colonial."],
      ["Descanso", "Circuito de aguas en el hotel."],
      ["Vuelta a casa", "Traslado al aeropuerto."],
    ],
    included: [
      "Vuelos de ida y vuelta desde Miami",
      "6 noches en hotel de 4 estrellas",
      "Todas las comidas y bebidas",
      "Traslados entre aeropuerto y hotel",
      "Excursión a isla Saona con guía en español",
      "Kayak, tabla de remo y tubo",
      "Seguro de viaje",
    ],
    notIncluded: ["Excursión a Santo Domingo", "Propinas", "Gastos personales", "Deportes de agua con motor"],
  },
  {
    slug: "turquia",
    country: "Turquía",
    board: "Turquía",
    city: "Estambul",
    code: "IST",
    route: "Estambul, Capadocia, Pamukkale y la costa",
    days: 12,
    price: 3570,
    styles: ["viajes-en-grupo", "viajes-de-lujo"],
    description:
      "Tres noches en Estambul, tres en Capadocia y luego hacia el oeste hasta el mar. El globo es opcional y se decide allí, según el viento.",
    highlights: ["Santa Sofía", "Globos de Capadocia", "Pamukkale", "Éfeso", "Barco por el Bósforo", "Playas de Bodrum"],
    itinerary: [
      ["Llegada a Estambul", "Traslado al hotel y tarde libre en Sultanahmet."],
      ["Estambul", "Santa Sofía, la Mezquita Azul y el palacio Topkapi."],
      ["Gran Bazar y Bósforo", "Compras por la mañana y barco por la tarde."],
      ["Vuelo a Capadocia", "El valle de Göreme y sus chimeneas de roca."],
      ["Globo y ciudades bajo tierra", "Vuelo al amanecer para quien quiera. Después, Derinkuyu."],
      ["Valle de Ihlara", "Paseo junto al río entre iglesias excavadas en la roca."],
      ["Pamukkale", "Las terrazas blancas y las ruinas de Hierápolis."],
      ["Éfeso", "La biblioteca de Celso, el teatro y las casas romanas."],
      ["Bodrum", "El castillo de San Pedro y el puerto."],
      ["Playa", "Día libre."],
      ["Vuelta a Estambul", "Vuelo y tarde libre."],
      ["Vuelta a casa", "Traslado al aeropuerto."],
    ],
    included: [
      "Vuelos desde Miami y dos vuelos internos",
      "11 noches en hoteles de 3 y 4 estrellas",
      "Desayunos y cuatro cenas",
      "Traslados entre aeropuerto y hotel",
      "Excursiones del itinerario",
      "Guía en español",
      "Entradas y barco por el Bósforo",
      "Seguro de viaje",
    ],
    notIncluded: ["Comidas y el resto de cenas", "Globo en Capadocia", "Propinas", "Gastos personales"],
  },
  {
    slug: "egipto",
    country: "Egipto",
    board: "Egipto",
    city: "El Cairo",
    code: "CAI",
    route: "El Cairo y cuatro noches de barco por el Nilo",
    days: 10,
    price: 3230,
    styles: ["viajes-en-grupo", "viajes-de-lujo"],
    description:
      "Las pirámides primero y después el Nilo en barco, de Asuán a Luxor, bajando a ver un templo distinto cada día. El guía es egiptólogo.",
    highlights: ["Pirámides de Giza", "Abu Simbel", "Barco por el Nilo", "Valle de los Reyes", "Karnak", "Museo Egipcio"],
    itinerary: [
      ["Llegada a El Cairo", "Traslado al hotel."],
      ["Pirámides de Giza", "Keops, Kefrén, Micerinos y la Esfinge."],
      ["Museo Egipcio", "Mañana en el museo y tarde en el bazar Khan el-Khalili."],
      ["Vuelo a Asuán", "El templo de Filé y embarque en el barco."],
      ["Abu Simbel", "Se madruga mucho y compensa. Por la tarde, a navegar."],
      ["Kom Ombo y Edfu", "Dos templos a la orilla del río."],
      ["Valle de los Reyes", "Las tumbas, el templo de Hatshepsut y los colosos de Memnón."],
      ["Karnak y Luxor", "Los dos grandes templos. Se deja el barco y se duerme en Luxor."],
      ["Vuelta a El Cairo", "Vuelo y tarde libre."],
      ["Vuelta a casa", "Traslado al aeropuerto."],
    ],
    included: [
      "Vuelos desde Miami y dos vuelos internos",
      "5 noches de hotel y 4 de barco",
      "Todas las comidas en el barco",
      "Desayunos en los hoteles",
      "Traslados entre aeropuerto y hotel",
      "Guía egiptólogo en español",
      "Entradas a templos y museo",
      "Seguro de viaje",
    ],
    notIncluded: ["Comidas y cenas en tierra", "Propinas", "Gastos personales", "Entrar en las pirámides por dentro"],
  },
];

export const findTrip = (slug?: string | null) => trips.find((trip) => trip.slug === slug);
