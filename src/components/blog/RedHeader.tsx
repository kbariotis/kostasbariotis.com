import React from 'react';
import type { ReactNode } from 'react';

import Variables from './variables';
import { fontSizes, fontWeights, lineHeights } from '../../styles/typography';

interface RedHeaderProps {
  children: ReactNode;
}

const RedHeader = ({ children }: RedHeaderProps) => (
  <header
    css={{
      color: Variables.red,
      fontSize: fontSizes.h2,
      lineHeight: lineHeights.h2,
      fontWeight: fontWeights.bold,
    }}
  >
    {children}
  </header>
);

export default RedHeader;
