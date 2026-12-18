import Typography from 'typography';

import { fontSizes, lineHeights } from './styles/typography';

const typographyConfig = new Typography({
  baseFontSize: '20px',
  baseLineHeight: lineHeights.body,
  headerLineHeight: lineHeights.h2,
  blockMarginBottom: 0.75,
  scaleRatio: 2,
  headerFontFamily: ['sans-serif'],
  bodyFontFamily: ['sans-serif'],
  bodyWeight: '300',
  overrideStyles: () => ({
    h1: {
      fontSize: fontSizes.h1,
      lineHeight: lineHeights.h1,
    },
    h2: {
      fontSize: fontSizes.h2,
      lineHeight: lineHeights.h2,
    },
    h3: {
      fontSize: fontSizes.h3,
      lineHeight: lineHeights.h3,
    },
    h4: {
      fontSize: fontSizes.h4,
      lineHeight: lineHeights.h4,
    },
    h5: {
      fontSize: fontSizes.h5,
      lineHeight: lineHeights.h5,
    },
    h6: {
      fontSize: fontSizes.caption,
      lineHeight: lineHeights.caption,
    },
  }),
});

export const { scale, rhythm, options } = typographyConfig;
export default typographyConfig;
