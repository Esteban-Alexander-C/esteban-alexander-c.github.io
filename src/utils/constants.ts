/**
 * Site-wide constants.
 *
 * ✏️  Edit these to personalize your portfolio.
 *     These are used by the Navbar, Footer, SEO meta tags, etc.
 */

export const SITE_TITLE = 'Esteban Alexander — Portfolio';
export const SITE_DESCRIPTION =
  'Desarrollador de Software Junior | Backend, Full Stack y Cloud. Construyendo APIs REST y aplicaciones web útiles.';

/** Navigation links shown in the Navbar */
export const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Publicaciones', href: '/posts'},
  { label: 'Proyectos', href: '/projects' },
] as const;

/** Available themes — must match filenames in src/styles/themes/ */
export const THEMES = [
  { id: 'classic', label: 'Classic' },
  { id: 'finance', label: 'Finance' },
  { id: 'quant', label: 'Quant' },
] as const;

export const DEFAULT_THEME = 'classic';

/** OG Image fallback */
export const OG_IMAGE = '/og-image.png';