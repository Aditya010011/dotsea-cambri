// Color palette configuration based on the provided design
export const colors = {
  electricViolet: {
    50: '#F4F0FF',
    100: '#EBE4FF',
    200: '#D9CDFF',
    300: '#BFA6FF',
    400: '#A79FFF',
    500: '#873FFF',
    600: '#7C14FF',
    700: '#6A00F4',
    800: '#5D0DB0',
    900: '#4E03AF',
    950: '#2E0077',
  },
  springGreen: {
    50: '#EDFFF7',
    100: '#D5FFEE',
    200: '#AEFFDE',
    300: '#6FFFC6',
    400: '#0AF39A',
    500: '#00E887',
    600: '#00C26C',
    700: '#009858',
    800: '#047749',
    900: '#06613E',
    950: '#003720',
  },
  radicalRed: {
    50: '#FFF0F2',
    100: '#FFE2E7',
    200: '#FFCAD5',
    300: '#FF9FB2',
    400: '#FF898B',
    500: '#FFIE58',
    600: '#ED1152',
    700: '#CB0848',
    800: '#A80941',
    900: '#BF0C3E',
    950: '#50011D',
  },
  dodgerBlue: {
    50: '#EDFCFF',
    100: '#D6F6FF',
    200: '#B5F2FF',
    300: '#83ECFF',
    400: '#48DDFF',
    500: '#1EC4FF',
    600: '#06A6FF',
    700: '#008BFF',
    800: '#0872C5',
    900: '#0D6098',
    950: '#0E3A5D',
  },
  shark: {
    50: '#F6F6F6',
    100: '#E7E7E7',
    200: '#D1D1D1',
    300: '#B0B0B0',
    400: '#888888',
    500: '#6D6D6D',
    600: '#5D5D5D',
    700: '#4F4F4F',
    800: '#454545',
    900: '#3D3D3D',
    950: '#1E1E1E',
  },
};

// Helper function to get color by name and shade
export const getColor = (colorName, shade = 500) => {
  return colors[colorName]?.[shade] || '#000000';
};

// Export individual color palettes for easier access
export const electricViolet = colors.electricViolet;
export const springGreen = colors.springGreen;
export const radicalRed = colors.radicalRed;
export const dodgerBlue = colors.dodgerBlue;
export const shark = colors.shark;

