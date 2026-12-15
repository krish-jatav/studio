// Single source of truth for brand colors.
// Tailwind reads these in tailwind.config.js, so change a value here
// and the whole site updates.
export const colors = {
  navy: {
    DEFAULT: '#071638',
    50: '#EEF1F8',
    100: '#D5DCEE',
    200: '#A9B6DA',
    300: '#7C8FC4',
    400: '#4F68AE',
    500: '#2D4585',
    600: '#1B2D61',
    700: '#112149',
    800: '#0B1A3F',
    900: '#071638',
    950: '#040D24',
  },
  teal: {
    DEFAULT: '#00A99D',
    50: '#E6F8F6',
    100: '#BFEDE9',
    200: '#80DBD4',
    300: '#40CABE',
    400: '#14B8AB',
    500: '#00A99D',
    600: '#008A80',
    700: '#006B63',
    800: '#004D47',
    900: '#002F2B',
  },
  orange: {
    DEFAULT: '#F47700',
    50: '#FFF3E6',
    100: '#FFE0BF',
    200: '#FFC180',
    300: '#FFA240',
    400: '#FF8A1A',
    500: '#F47700',
    600: '#CC6300',
    700: '#A34F00',
    800: '#7A3B00',
    900: '#522800',
  },
  white: '#FFFFFF',
};

// Flat aliases for use in JS (charts, inline styles, etc.)
export const brand = {
  navy: colors.navy.DEFAULT,
  teal: colors.teal.DEFAULT,
  orange: colors.orange.DEFAULT,
  white: colors.white,
};

export default colors;
