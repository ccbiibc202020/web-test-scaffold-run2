export interface Palette {
  id: string;
  name: string;
  vars: {
    bg: string;
    surface: string;
    text: string;
    soft: string;
    accent: string;
    gold: string;
    cta: string;
    border: string;
  };
}

// Paletas profesionales orientadas a confianza y conversión (sin verde).
export const PALETTES: Palette[] = [
  {
    id: 'clinico',
    name: 'Azul Confianza',
    vars: {
      bg: '#F6F9FC',
      surface: '#FFFFFF',
      text: '#10243D',
      soft: '#52647C',
      accent: '#1C5D99',
      gold: '#E8A13C',
      cta: '#EC6446',
      border: '#D7E2F0',
    },
  },
  {
    id: 'marino',
    name: 'Marino Premium',
    vars: {
      bg: '#F4F6FB',
      surface: '#FFFFFF',
      text: '#0E1E36',
      soft: '#4F5E78',
      accent: '#21477E',
      gold: '#D4A24A',
      cta: '#E8A13C',
      border: '#D5DEEC',
    },
  },
  {
    id: 'tierra',
    name: 'Tierra Cálida',
    vars: {
      bg: '#FBF7F3',
      surface: '#FFFFFF',
      text: '#2E2620',
      soft: '#6E5D4F',
      accent: '#A85A38',
      gold: '#C69C6D',
      cta: '#C9613F',
      border: '#E8DCCF',
    },
  },
  {
    id: 'grafito',
    name: 'Grafito & Ámbar',
    vars: {
      bg: '#F5F6F8',
      surface: '#FFFFFF',
      text: '#1A1F26',
      soft: '#56606E',
      accent: '#33414F',
      gold: '#D98A2B',
      cta: '#D98A2B',
      border: '#DBDEE3',
    },
  },
  {
    id: 'ciruela',
    name: 'Ciruela Elegante',
    vars: {
      bg: '#FAF6F9',
      surface: '#FFFFFF',
      text: '#2B1B2C',
      soft: '#6A5468',
      accent: '#7A3F6B',
      gold: '#C9A66B',
      cta: '#D97742',
      border: '#E7D8E3',
    },
  },
];

// Paletas específicas para la demo de psicología.
export const PSI_PALETTES: Palette[] = [
  {
    id: 'psi-salvia',
    name: 'Salvia & Dorado',
    vars: {
      bg: '#FAF9F6',
      surface: '#FFFFFF',
      text: '#2C3E3D',
      soft: '#5A6564',
      accent: '#4A6C6F',
      gold: '#C9A87C',
      cta: '#4A6C6F',
      border: '#E5E0D8',
    },
  },
  {
    id: 'psi-sereno',
    name: 'Azul Sereno',
    vars: {
      bg: '#F7F9FA',
      surface: '#FFFFFF',
      text: '#2C3A40',
      soft: '#5B6B72',
      accent: '#5B7B8A',
      gold: '#C2A878',
      cta: '#5B7B8A',
      border: '#E2E5E8',
    },
  },
  {
    id: 'psi-terracota',
    name: 'Terracota Suave',
    vars: {
      bg: '#FBF8F6',
      surface: '#FFFFFF',
      text: '#3D2E27',
      soft: '#6F5D55',
      accent: '#A2735F',
      gold: '#C9A87C',
      cta: '#A2735F',
      border: '#EBE1DA',
    },
  },
  {
    id: 'psi-arena',
    name: 'Oliva & Arena',
    vars: {
      bg: '#F9F8F3',
      surface: '#FFFFFF',
      text: '#2F3326',
      soft: '#5C6051',
      accent: '#6B7253',
      gold: '#C7A86B',
      cta: '#6B7253',
      border: '#E3DFD3',
    },
  },
  {
    id: 'psi-bruma',
    name: 'Malva Bruma',
    vars: {
      bg: '#FAF8FA',
      surface: '#FFFFFF',
      text: '#352D37',
      soft: '#6B6070',
      accent: '#7A6B82',
      gold: '#C2A878',
      cta: '#7A6B82',
      border: '#E6E0E6',
    },
  },
];

// Paletas específicas para la demo de fisioterapia.
export const FISIO_PALETTES: Palette[] = [
  {
    id: 'fisio-indigo',
    name: 'Índigo Vital',
    vars: {
      bg: '#f5f7ff',
      surface: '#ffffff',
      text: '#1a2040',
      soft: '#586083',
      accent: '#5b6ee0',
      gold: '#15b8d8',
      cta: '#3f4fc0',
      border: '#dfe3f2',
    },
  },
  {
    id: 'fisio-magenta',
    name: 'Magenta & Cian',
    vars: {
      bg: '#f4fbff',
      surface: '#ffffff',
      text: '#172033',
      soft: '#657086',
      accent: '#c84fd6',
      gold: '#15b8d8',
      cta: '#a52eb7',
      border: '#e2e6ee',
    },
  },
  {
    id: 'fisio-aqua',
    name: 'Aguamarina',
    vars: {
      bg: '#f0fbfd',
      surface: '#ffffff',
      text: '#15323b',
      soft: '#4f6e77',
      accent: '#15b8d8',
      gold: '#5bd1c0',
      cta: '#0e93ad',
      border: '#d9eef2',
    },
  },
  {
    id: 'fisio-coral',
    name: 'Coral & Turquesa',
    vars: {
      bg: '#fff8f7',
      surface: '#ffffff',
      text: '#3b211d',
      soft: '#7b5f59',
      accent: '#f0654f',
      gold: '#15b8d8',
      cta: '#d24a36',
      border: '#f0deda',
    },
  },
  {
    id: 'fisio-lima',
    name: 'Verde Vital',
    vars: {
      bg: '#f4fbf7',
      surface: '#ffffff',
      text: '#162b1f',
      soft: '#4e6b5e',
      accent: '#3fb56a',
      gold: '#15b8d8',
      cta: '#2e9354',
      border: '#dceee3',
    },
  },
];

// Paletas específicas para la demo de veterinaria.
export const VET_PALETTES: Palette[] = [
  {
    id: 'vet-teal',
    name: 'Teal Boomer',
    vars: {
      bg: '#f0fdfa',
      surface: '#ffffff',
      text: '#134e4a',
      soft: '#52647c',
      accent: '#0d9488',
      gold: '#2dd4bf',
      cta: '#0f766e',
      border: '#d7e2f0',
    },
  },
  {
    id: 'vet-oceano',
    name: 'Azul Océano',
    vars: {
      bg: '#f0f7ff',
      surface: '#ffffff',
      text: '#0e2a47',
      soft: '#4f6b8a',
      accent: '#1c7ed6',
      gold: '#74c0fc',
      cta: '#1864ab',
      border: '#d5e3f2',
    },
  },
  {
    id: 'vet-bosque',
    name: 'Verde Bosque',
    vars: {
      bg: '#f1f8f3',
      surface: '#ffffff',
      text: '#14331b',
      soft: '#4d6b55',
      accent: '#2f9e44',
      gold: '#8ce99a',
      cta: '#2b8a3e',
      border: '#d7eadd',
    },
  },
  {
    id: 'vet-coral',
    name: 'Coral Cálido',
    vars: {
      bg: '#fff6f2',
      surface: '#ffffff',
      text: '#3d1a0f',
      soft: '#7b5649',
      accent: '#e8590c',
      gold: '#ffc078',
      cta: '#d9480f',
      border: '#f0ddd5',
    },
  },
  {
    id: 'vet-violeta',
    name: 'Violeta Suave',
    vars: {
      bg: '#f6f3ff',
      surface: '#ffffff',
      text: '#241444',
      soft: '#5e5480',
      accent: '#7048e8',
      gold: '#b197fc',
      cta: '#5f3dc4',
      border: '#e0d9f5',
    },
  },
];

// Paletas específicas para la demo de odontología.
export const ODONTO_PALETTES: Palette[] = [
  {
    id: 'odonto-azul',
    name: 'Azul Marino Premium',
    vars: {
      bg: '#F5F7FA',
      surface: '#FFFFFF',
      text: '#0F1E33',
      soft: '#546279',
      accent: '#1B3A5F',
      gold: '#C9A86C',
      cta: '#B8914F',
      border: '#D8DEE6',
    },
  },
  {
    id: 'odonto-navy',
    name: 'Navy & Dorado',
    vars: {
      bg: '#F2F4F8',
      surface: '#FFFFFF',
      text: '#0B1628',
      soft: '#4F5D72',
      accent: '#142946',
      gold: '#D4AF68',
      cta: '#B88A4B',
      border: '#D4DAE4',
    },
  },
  {
    id: 'odonto-arena',
    name: 'Arena & Cobre',
    vars: {
      bg: '#FAF8F5',
      surface: '#FFFFFF',
      text: '#2B221C',
      soft: '#6F6258',
      accent: '#8B5E3C',
      gold: '#C9A86C',
      cta: '#A67C52',
      border: '#E8E0D6',
    },
  },
  {
    id: 'odonto-gris',
    name: 'Gris Plata',
    vars: {
      bg: '#F4F5F7',
      surface: '#FFFFFF',
      text: '#1A1F24',
      soft: '#59636D',
      accent: '#3D4F5F',
      gold: '#A89F91',
      cta: '#5C6B7A',
      border: '#D9DDE2',
    },
  },
  {
    id: 'odonto-turquesa',
    name: 'Turquesa Clínica',
    vars: {
      bg: '#F0F7F8',
      surface: '#FFFFFF',
      text: '#0F2E33',
      soft: '#4D6B70',
      accent: '#1E6B76',
      gold: '#C9A86C',
      cta: '#2A8E9C',
      border: '#D5E4E6',
    },
  },
];

// Paletas específicas para la demo de farmacia.
export const FARMACIA_PALETTES: Palette[] = [
  {
    id: 'farmacia-verde',
    name: 'Verde Botánico',
    vars: {
      bg: '#F4F9F5',
      surface: '#FFFFFF',
      text: '#1B3B2B',
      soft: '#4A6B58',
      accent: '#2D6A4F',
      gold: '#B7A56B',
      cta: '#40916C',
      border: '#D4E8DB',
    },
  },
  {
    id: 'farmacia-salvia',
    name: 'Salvia & Crema',
    vars: {
      bg: '#FAF8F4',
      surface: '#FFFFFF',
      text: '#2B3428',
      soft: '#5C6B55',
      accent: '#6B8F71',
      gold: '#C4A96A',
      cta: '#52796F',
      border: '#E2E6DC',
    },
  },
  {
    id: 'farmacia-menta',
    name: 'Menta Fresca',
    vars: {
      bg: '#F0F7F4',
      surface: '#FFFFFF',
      text: '#1A2E28',
      soft: '#4D6B60',
      accent: '#358F80',
      gold: '#D4A84B',
      cta: '#2D8A6E',
      border: '#CDE6DB',
    },
  },
  {
    id: 'farmacia-tierra',
    name: 'Tierra & Romero',
    vars: {
      bg: '#F9F6F0',
      surface: '#FFFFFF',
      text: '#2E2820',
      soft: '#6B5F4F',
      accent: '#7A5C3E',
      gold: '#C69C6D',
      cta: '#8B6B4A',
      border: '#E5DCCF',
    },
  },
  {
    id: 'farmacia-azul',
    name: 'Azul Farmacéutico',
    vars: {
      bg: '#F4F7FA',
      surface: '#FFFFFF',
      text: '#152238',
      soft: '#4A6078',
      accent: '#1E5A7A',
      gold: '#C9A86C',
      cta: '#2C7DA0',
      border: '#D6E2EC',
    },
  },
];

// Paletas específicas para la demo de psicología 2.
export const PSI2_PALETTES: Palette[] = [
  {
    id: 'psi2-original',
    name: 'Terracota Serena',
    vars: {
      bg: '#FBF7F3',
      surface: '#FFFDFC',
      text: '#332925',
      soft: '#665852',
      accent: '#8F5F4B',
      gold: '#C9A57C',
      cta: '#774A3A',
      border: '#E8DCD4',
    },
  },
  {
    id: 'psi2-sage',
    name: 'Salvia Natural',
    vars: {
      bg: '#F5F7F2',
      surface: '#FCFDFB',
      text: '#29342C',
      soft: '#5C685F',
      accent: '#55705B',
      gold: '#B89B6D',
      cta: '#3F5A47',
      border: '#DCE4DA',
    },
  },
  {
    id: 'psi2-azul',
    name: 'Azul Niebla',
    vars: {
      bg: '#F4F7F8',
      surface: '#FCFDFD',
      text: '#26343A',
      soft: '#596A72',
      accent: '#527383',
      gold: '#B69A73',
      cta: '#3D5D6C',
      border: '#D9E2E5',
    },
  },
  {
    id: 'psi2-malva',
    name: 'Malva Mineral',
    vars: {
      bg: '#F8F5F8',
      surface: '#FFFDFE',
      text: '#332E38',
      soft: '#665F6D',
      accent: '#735F7C',
      gold: '#B99A74',
      cta: '#594762',
      border: '#E4DDE6',
    },
  },
  {
    id: 'psi2-tierra',
    name: 'Arena & Oliva',
    vars: {
      bg: '#F8F6F1',
      surface: '#FFFDF9',
      text: '#342F27',
      soft: '#675F52',
      accent: '#766B4F',
      gold: '#B38D5D',
      cta: '#5D523B',
      border: '#E4DED0',
    },
  },
];

// Paletas específicas para la demo de autoescuela.
export const AUTOESCUELA_PALETTES: Palette[] = [
  {
    id: 'autoescuela-rojo',
    name: 'Rojo Intenso',
    vars: {
      bg: '#FAF8F7',
      surface: '#FFFFFF',
      text: '#1F1816',
      soft: '#5C4F4B',
      accent: '#C62828',
      gold: '#D4A24A',
      cta: '#B71C1C',
      border: '#E8DCD8',
    },
  },
  {
    id: 'autoescuela-azul',
    name: 'Azul Confianza',
    vars: {
      bg: '#F4F7FA',
      surface: '#FFFFFF',
      text: '#152238',
      soft: '#4A6078',
      accent: '#1A56DB',
      gold: '#D4A24A',
      cta: '#1E40AF',
      border: '#D6E2EC',
    },
  },
  {
    id: 'autoescuela-naranja',
    name: 'Naranja Energético',
    vars: {
      bg: '#FFF9F5',
      surface: '#FFFFFF',
      text: '#2D1F16',
      soft: '#6B5647',
      accent: '#E65100',
      gold: '#F59E0B',
      cta: '#D84315',
      border: '#F0E0D5',
    },
  },
  {
    id: 'autoescuela-verde',
    name: 'Verde Moderno',
    vars: {
      bg: '#F5F9F6',
      surface: '#FFFFFF',
      text: '#1A2E22',
      soft: '#4D6B58',
      accent: '#2E7D32',
      gold: '#C9A86C',
      cta: '#1B5E20',
      border: '#D8E8DB',
    },
  },
  {
    id: 'autoescuela-grafito',
    name: 'Grafito & Rojo',
    vars: {
      bg: '#F5F6F8',
      surface: '#FFFFFF',
      text: '#1A1F26',
      soft: '#56606E',
      accent: '#C62828',
      gold: '#D98A2B',
      cta: '#B71C1C',
      border: '#DBDEE3',
    },
  },
];

// Paletas específicas para la demo de academia infantil.
export const INFANTIL_PALETTES: Palette[] = [
  {
    id: 'infantil-arcoiris',
    name: 'Arcoíris Alegre',
    vars: {
      bg: '#FFF9F5',
      surface: '#FFFFFF',
      text: '#2D1F16',
      soft: '#6B5647',
      accent: '#E65100',
      gold: '#F59E0B',
      cta: '#D84315',
      border: '#F0E0D5',
    },
  },
  {
    id: 'infantil-pastel',
    name: 'Pastel Dulce',
    vars: {
      bg: '#FDF6FC',
      surface: '#FFFFFF',
      text: '#3D2C3A',
      soft: '#6E5C6B',
      accent: '#C2185B',
      gold: '#F8BBD0',
      cta: '#AD1457',
      border: '#F0E0EC',
    },
  },
  {
    id: 'infantil-marino',
    name: 'Azul Marino',
    vars: {
      bg: '#F0F7FF',
      surface: '#FFFFFF',
      text: '#0E2A47',
      soft: '#4F6B8A',
      accent: '#1E88E5',
      gold: '#FFB300',
      cta: '#1565C0',
      border: '#D5E3F2',
    },
  },
  {
    id: 'infantil-verde',
    name: 'Verde Naturaleza',
    vars: {
      bg: '#F1F8F3',
      surface: '#FFFFFF',
      text: '#14331B',
      soft: '#4D6B55',
      accent: '#43A047',
      gold: '#FFB300',
      cta: '#2E7D32',
      border: '#D7EADD',
    },
  },
  {
    id: 'infantil-lila',
    name: 'Lila Mágico',
    vars: {
      bg: '#F8F5FC',
      surface: '#FFFFFF',
      text: '#2D1B3D',
      soft: '#5E4D6E',
      accent: '#7B1FA2',
      gold: '#FFB300',
      cta: '#6A1B9A',
      border: '#E8DCF0',
    },
  },
];

// Paletas específicas para la demo de reformas / servicios del hogar.
export const REFORMAS_PALETTES: Palette[] = [
  {
    id: 'reformas-grafito',
    name: 'Grafito & Naranja',
    vars: {
      bg: '#F6F5F3',
      surface: '#FFFFFF',
      text: '#1F1E1C',
      soft: '#5A5854',
      accent: '#3D3D3B',
      gold: '#E07B39',
      cta: '#D66829',
      border: '#E3E0DB',
    },
  },
  {
    id: 'reformas-tierra',
    name: 'Tierra Cálida',
    vars: {
      bg: '#FAF7F2',
      surface: '#FFFFFF',
      text: '#2D2620',
      soft: '#6B5E52',
      accent: '#8B5E3C',
      gold: '#C69C6D',
      cta: '#A86B42',
      border: '#E9E0D6',
    },
  },
  {
    id: 'reformas-azul',
    name: 'Azul Técnico',
    vars: {
      bg: '#F2F5F8',
      surface: '#FFFFFF',
      text: '#15202B',
      soft: '#4E5D6B',
      accent: '#2E4A62',
      gold: '#D4A24A',
      cta: '#2C7DA0',
      border: '#D7DDE4',
    },
  },
  {
    id: 'reformas-verde',
    name: 'Verde Sostenible',
    vars: {
      bg: '#F4F7F3',
      surface: '#FFFFFF',
      text: '#1D2A1F',
      soft: '#4F5E52',
      accent: '#4A6B4E',
      gold: '#B89B6D',
      cta: '#3D6B42',
      border: '#DBE4DA',
    },
  },
];

// Mapa de paletas por sector.
export const SECTOR_PALETTES: Record<string, Palette[]> = {
  psicologo: PSI_PALETTES,
  psicologo2: PSI2_PALETTES,
  fisioterapeuta: FISIO_PALETTES,
  veterinario: VET_PALETTES,
  odontologo: ODONTO_PALETTES,
  farmacia: FARMACIA_PALETTES,
  educacion: [...INFANTIL_PALETTES, ...AUTOESCUELA_PALETTES],
  reformas: REFORMAS_PALETTES,
};

// Universo completo de paletas para búsquedas por id.
export const ALL_PALETTES: Palette[] = [
  ...PALETTES,
  ...PSI_PALETTES,
  ...PSI2_PALETTES,
  ...FISIO_PALETTES,
  ...VET_PALETTES,
  ...ODONTO_PALETTES,
  ...FARMACIA_PALETTES,
  ...AUTOESCUELA_PALETTES,
  ...INFANTIL_PALETTES,
  ...REFORMAS_PALETTES,
];

export const getPalette = (id: string) =>
  ALL_PALETTES.find((p) => p.id === id) ?? PALETTES[0];

export function getPalettesForSector(sectorId: string): Palette[] {
  return SECTOR_PALETTES[sectorId] ?? PALETTES;
}
