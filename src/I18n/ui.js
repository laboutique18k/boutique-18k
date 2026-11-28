export const ui = {
  es: {
    'nav.coleccion': 'Colección',
    'nav.envios': 'Envíos',
    'nav.contacto': 'Contacto',
    'hero.subtitulo': 'Joyeria de piezas de oro 18K',
    'hero.titulo': 'Elegancia',
    'hero.titulo2': 'Atemporal.',
    'hero.descripcion': 'La mejor calidad con garantía. Piezas exclusivas diseñadas para perdurar de generación en generación.',
    'hero.boton': 'Descubrir Colección'
  },
  fr: {
    'nav.coleccion': 'Collection',
    'nav.envios': 'Expéditions',
    'nav.contacto': 'Contact',
    'hero.subtitulo': 'Bijouterie en or 18 carats',
    'hero.titulo': 'Élégance',
    'hero.titulo2': 'Intemporelle.',
    'hero.descripcion': 'La meilleure qualité garantie. Des pièces exclusives conçues pour durer de génération en génération.',
    'hero.boton': 'Découvrir la Collection'
  },
  it: {
    'nav.coleccion': 'Collezione',
    'nav.envios': 'Spedizioni',
    'nav.contacto': 'Contatti',
    'hero.subtitulo': 'Gioielleria in oro 18K',
    'hero.titulo': 'Eleganza',
    'hero.titulo2': 'Senza Tempo.',
    'hero.descripcion': 'La migliore qualità garantita. Pezzi esclusivi progettati per durare di generazione in generazione.',
    'hero.boton': 'Scopri la Collezione'
  },
  en: {
    'nav.coleccion': 'Collection',
    'nav.envios': 'Shipping',
    'nav.contacto': 'Contact',
    'hero.subtitulo': '18K Gold Jewelry',
    'hero.titulo': 'Timeless',
    'hero.titulo2': 'Elegance.',
    'hero.descripcion': 'The best quality guaranteed. Exclusive pieces designed to last from generation to generation.',
    'hero.boton': 'Discover Collection'
  },
  nl: {
    'nav.coleccion': 'Collectie',
    'nav.envios': 'Verzendingen',
    'nav.contacto': 'Contact',
    'hero.subtitulo': '18K Gouden Sieraden',
    'hero.titulo': 'Tijdloze',
    'hero.titulo2': 'Elegantie.',
    'hero.descripcion': 'De beste kwaliteit gegarandeerd. Exclusieve stukken ontworpen om van generatie op generatie mee te gaan.',
    'hero.boton': 'Ontdek Collectie'
  },
  pt: {
    'nav.coleccion': 'Coleção',
    'nav.envios': 'Envios',
    'nav.contacto': 'Contato',
    'hero.subtitulo': 'Joias em Ouro 18K',
    'hero.titulo': 'Elegância',
    'hero.titulo2': 'Intemporal.',
    'hero.descripcion': 'A melhor qualidade garantida. Peças exclusivas desenhadas para durar de geração em geração.',
    'hero.boton': 'Descobrir a Coleção'
  }
};

export function useTranslations(lang) {
  return function t(key) {
    return ui[lang]?.[key] || ui['es'][key];
  }
}