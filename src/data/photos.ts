/** Fotos de `public/fotos`: cada una tiene su versión `-800` para tarjetas y móvil. `focus`: qué parte se ve por la ventanilla. */
export const photos = {
  dubai: { width: 1600, height: 1066, focus: "14% 50%", alt: "Vista aérea del centro de Dubái y su lago" },
  egipto: { width: 1200, height: 798, focus: "52% 50%", alt: "Las pirámides de Giza sobre la arena" },
  japon: { width: 1600, height: 1066, focus: "50% 50%", alt: "Una mujer con quimono camina bajo los arcos rojos de Fushimi Inari, en Kioto" },
  miami: { width: 1600, height: 1066, focus: "22% 50%", alt: "Barcos amarrados en la bahía de Miami" },
  "miami-playa": { width: 1340, height: 600, focus: "17% 50%", alt: "Dos palmeras frente a los rascacielos de Miami" },
  peru: { width: 1600, height: 666, focus: "35% 50%", alt: "Las terrazas de Machu Picchu con niebla en las montañas" },
  "republica-dominicana": { width: 1600, height: 1066, focus: "52% 50%", alt: "Playa de palmeras y agua turquesa en Punta Cana" },
  "santa-sofia": { width: 1024, height: 634, focus: "56% 50%", alt: "Santa Sofía entre árboles y flores, en Estambul" },
  shibuya: { width: 1600, height: 900, focus: "44% 50%", alt: "El cruce de Shibuya lleno de gente, en Tokio" },
  tailandia: { width: 1600, height: 1066, focus: "36% 50%", alt: "Una barca de madera ante los acantilados de las islas Phi Phi" },
  turquia: { width: 1920, height: 1080, focus: "44% 50%", alt: "El puente de Gálata y la Mezquita Nueva de Estambul al atardecer" },
} as const;

export type PhotoName = keyof typeof photos;
