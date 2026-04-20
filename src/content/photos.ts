export type PhotoCategory = 'bedrooms' | 'living' | 'kitchen' | 'outdoor';

// Roles let components pick a specific photo without relying on filenames.
export type PhotoRole = 'hero' | 'about-accent' | 'persona-family' | 'persona-business' | 'persona-friends';

export interface Photo {
  src: string;
  category: PhotoCategory;
  alt: { fr: string; en: string; nl: string };
  role?: PhotoRole;
}

const P = '/photos';

export const PHOTOS: Photo[] = [
  // --- Living & dining ---
  {
    src: `${P}/1000008181.jpg.jpeg`,
    category: 'living',
    alt: {
      fr: 'Salle à manger avec grande table en marbre noir, chaises et bouquet de tulipes',
      en: 'Dining room with large black marble table, chairs and a bouquet of tulips',
      nl: 'Eetkamer met grote zwarte marmeren tafel, stoelen en tulpen',
    },
    role: 'hero',
  },
  {
    src: `${P}/1000009985.jpg.jpeg`,
    category: 'living',
    alt: {
      fr: 'Salon avec armoire en bois ancienne, canapé en cuir noir et table basse en verre',
      en: 'Living room with antique wooden wardrobe, black leather sofa and glass coffee table',
      nl: 'Woonkamer met antieke houten kast, zwarte leren bank en glazen salontafel',
    },
    role: 'about-accent',
  },
  {
    src: `${P}/1000010028.jpg.jpeg`,
    category: 'living',
    alt: {
      fr: 'Espace ouvert salon et salle à manger avec fauteuils papillon en cuir',
      en: 'Open-plan living and dining area with leather butterfly chairs',
      nl: 'Open woon- en eetruimte met leren butterfly-stoelen',
    },
    role: 'persona-family',
  },

  // --- Bedrooms ---
  {
    src: `${P}/1000008854.jpg.jpeg`,
    category: 'bedrooms',
    alt: {
      fr: 'Chambre avec cheminée en marbre, armoire en bois ancienne et literie orange',
      en: 'Bedroom with marble fireplace, antique wooden wardrobe and orange bedding',
      nl: 'Slaapkamer met marmeren schouw, antieke houten kast en oranje beddengoed',
    },
  },
  {
    src: `${P}/1000008845.jpg.jpeg`,
    category: 'bedrooms',
    alt: {
      fr: 'Chambre lumineuse avec cheminée en marbre rose, bureau et literie orange',
      en: 'Bright bedroom with pink marble fireplace, desk and orange bedding',
      nl: 'Lichte slaapkamer met roze marmeren schouw, bureau en oranje beddengoed',
    },
    role: 'persona-business',
  },
  {
    src: `${P}/1000008839.jpg.jpeg`,
    category: 'bedrooms',
    alt: {
      fr: 'Chambre mansardée avec lit double, literie orange et parquet chêne',
      en: 'Attic bedroom with double bed, orange bedding and oak floor',
      nl: 'Zolderslaapkamer met tweepersoonsbed, oranje beddengoed en eiken vloer',
    },
  },
  {
    src: `${P}/1000008020.jpg.jpeg`,
    category: 'bedrooms',
    alt: {
      fr: 'Chambre avec literie orange, têtes de lit capitonnée noire et tables de chevet en métal',
      en: 'Bedroom with orange bedding, black tufted headboard and wire bedside tables',
      nl: 'Slaapkamer met oranje beddengoed, zwart capitonnée hoofdeinde en metalen nachtkastjes',
    },
  },
  {
    src: `${P}/1000008022.jpg.jpeg`,
    category: 'bedrooms',
    alt: {
      fr: 'Chambre avec lit double, literie orange, têtes de lit capitonnée et cadres décoratifs',
      en: 'Bedroom with double bed, orange bedding, tufted headboard and framed artwork',
      nl: 'Slaapkamer met tweepersoonsbed, oranje beddengoed, capitonnée hoofdeinde en lijstwerk',
    },
  },
  {
    src: `${P}/1000009219.jpg.jpeg`,
    category: 'bedrooms',
    alt: {
      fr: 'Chambre élégante avec cheminée en marbre, commode ancienne et literie grise',
      en: 'Elegant bedroom with marble fireplace, antique chest of drawers and grey bedding',
      nl: 'Elegante slaapkamer met marmeren schouw, antieke commode en grijs beddengoed',
    },
  },
  {
    src: `${P}/1000009973.jpg.jpeg`,
    category: 'bedrooms',
    alt: {
      fr: 'Chambre avec cheminée en marbre, bureau en bois et literie grise',
      en: 'Bedroom with marble fireplace, wooden desk and grey bedding',
      nl: 'Slaapkamer met marmeren schouw, houten bureau en grijs beddengoed',
    },
  },

  // --- Kitchen ---
  {
    src: `${P}/1000009801.jpg.jpeg`,
    category: 'kitchen',
    alt: {
      fr: 'Cuisine moderne entièrement équipée avec four, lave-vaisselle, lave-linge et plaques de cuisson',
      en: 'Modern fully-equipped kitchen with oven, dishwasher, washing machine and hob',
      nl: 'Moderne volledig uitgeruste keuken met oven, vaatwasser, wasmachine en kookplaat',
    },
  },

  // --- Outdoor ---
  {
    src: `${P}/1000010057.jpg.jpeg`,
    category: 'outdoor',
    alt: {
      fr: 'Terrasse privée ensoleillée avec table pour six et arbre verdoyant',
      en: 'Sunny private terrace with a table for six and a green tree',
      nl: 'Zonnig privéterras met tafel voor zes en een groene boom',
    },
    role: 'persona-friends',
  },
  {
    src: `${P}/1000010061.jpg.jpeg`,
    category: 'outdoor',
    alt: {
      fr: 'Terrasse avec salon de jardin, espace repas et cour privée clôturée',
      en: 'Terrace with outdoor lounge, dining area and fenced private courtyard',
      nl: 'Terras met tuinmeubilair, eetruimte en omheinde privébinnenplaats',
    },
  },
];

const byRole = (role: PhotoRole): Photo =>
  PHOTOS.find((p) => p.role === role) ?? PHOTOS[0];

export const HERO_PHOTO = byRole('hero');
export const ABOUT_ACCENT = byRole('about-accent');
export const PERSONA_PHOTOS = {
  family: byRole('persona-family'),
  business: byRole('persona-business'),
  friends: byRole('persona-friends'),
} as const;
