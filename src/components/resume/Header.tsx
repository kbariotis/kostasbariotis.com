import React from 'react';

import { fontSizes, lineHeights } from '../../styles/typography';

interface HeaderProps {
  title: string;
  subtitle: string;
  summary?: string;
}

export default function Header({ title, subtitle, summary }: HeaderProps) {
  return (
    <section>
      <div>
        <h1>{title}</h1>
        <div
          css={{
            color: '#8ab2ff',
            fontSize: fontSizes.h4,
            lineHeight: lineHeights.h4,
          }}
        >
          {subtitle}
        </div>
        <div
          css={{
            color: 'rgba(138, 178, 255, 0.7)',
            fontSize: fontSizes.small,
            lineHeight: lineHeights.small,
            paddingTop: '0.3rem',
            paddingBottom: '0.5rem',
          }}
        >
          {summary}
        </div>
      </div>
      <hr />
    </section>
  );
}
