/** Fotos de `public/fotos`: cada una tiene su versión `-800` para tarjetas y móvil. */
export const photos = {
  dubai: { width: 1600, height: 1066, alt: "Vista aérea del centro de Dubái y su lago" },
  egipto: { width: 1200, height: 798, alt: "Las pirámides de Giza sobre la arena" },
  estambul: { width: 1920, height: 1080, alt: "El puente de Gálata y la Mezquita Nueva de Estambul al atardecer" },
  japon: { width: 1600, height: 1066, alt: "Una mujer con quimono camina bajo los arcos rojos de Fushimi Inari, en Kioto" },
  miami: { width: 1600, height: 1066, alt: "Barcos amarrados en la bahía de Miami" },
  "miami-playa": { width: 1340, height: 600, alt: "Dos palmeras frente a los rascacielos de Miami" },
  peru: { width: 1600, height: 666, alt: "Las terrazas de Machu Picchu con niebla en las montañas" },
  "republica-dominicana": { width: 1600, height: 1066, alt: "Playa de palmeras y agua turquesa en Punta Cana" },
  "santa-sofia": { width: 1024, height: 634, alt: "Santa Sofía entre árboles y flores, en Estambul" },
  shibuya: { width: 1600, height: 900, alt: "El cruce de Shibuya lleno de gente, en Tokio" },
  tailandia: { width: 1600, height: 1066, alt: "Una barca de madera ante los acantilados de las islas Phi Phi" },
  turquia: { width: 1412, height: 978, alt: "La mezquita de Ortaköy y una bandera turca al anochecer" },
} as const;

export type PhotoName = keyof typeof photos;
