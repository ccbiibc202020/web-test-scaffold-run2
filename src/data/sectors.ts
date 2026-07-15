export interface Sector {
  id: string;
  label: string;
  valueLine: string;
  img: string;
  /** Si es false, el sector solo aparece en el wizard, no en el selector principal. */
  visibleInSelector?: boolean;
}

export const SECTORS: Sector[] = [
  {
    id: 'psicologo2',
    label: 'Psicóloga',
    valueLine: 'Estilo cálido y cercano. Acompañamiento integral cuerpo-mente.',
    img: '/images/generated-demos/psicologo2.png',
  },
  {
    id: 'psicologo',
    label: 'Psicólogo (estilo editorial)',
    valueLine: 'Transmite confianza y cercanía antes de la primera sesión.',
    img: '/images/generated-demos/psicologo.png',
    visibleInSelector: false,
  },
  {
    id: 'fisioterapeuta',
    label: 'Fisioterapeuta',
    valueLine: 'Muestra tus tratamientos y consigue que reserven contigo.',
    img: '/images/generated-demos/fisioterapeuta.png',
  },
  {
    id: 'veterinario',
    label: 'Veterinario',
    valueLine: 'Que te encuentren cuando buscan veterinario cerca.',
    img: '/images/generated-demos/veterinario.png',
  },
  {
    id: 'farmacia',
    label: 'Farmacia',
    valueLine: 'Servicios, horario y cercanía claros para tu barrio.',
    img: '/images/generated-demos/farmacia.png',
  },
  {
    id: 'odontologo',
    label: 'Odontólogo',
    valueLine: 'Una imagen profesional que da seguridad al paciente.',
    img: '/images/generated-demos/odontologo.png',
  },
  {
    id: 'educacion',
    label: 'Educación / Formación',
    valueLine:
      'Autoescuela, academia infantil o centro de formación. Transmite confianza.',
    img: '/images/generated-demos/educacion.png',
  },
  {
    id: 'reformas',
    label: 'Reformas / Servicios del hogar',
    valueLine:
      'Reformas integrales, interiorismo y rehabilitaciones. Transmite confianza y profesionalidad.',
    img: '/images/generated-demos/reformas.png',
  },
  {
    id: 'otro',
    label: '+ Otro sector',
    valueLine:
      'La misma estructura se adapta a tu profesión o negocio local.',
    img: '/images/generated-demos/profesional.png',
  },
] as const;

export function getSectorById(id: string): Sector | undefined {
  return SECTORS.find((s) => s.id === id);
}
