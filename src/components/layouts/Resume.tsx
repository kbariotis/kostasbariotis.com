import React from 'react';
import Helmet from 'react-helmet';
import { graphql, StaticQuery } from 'gatsby';
import { css, Global } from '@emotion/react';
import type { ReactNode } from 'react';

import './fonts.css';

interface ResumeLayoutProps {
  children: ReactNode;
}

const containerStyle = css({
  color: 'black',
});

const printStyles = css`
  @media print {
    html {
      font-size: 14px !important;
    }
  }
`;

export default function ResumeLayout({ children }: ResumeLayoutProps) {
  return (
    <StaticQuery
      query={graphql`
        query ResumeLayoutQuery {
          site {
            siteMetadata {
              title
              description
              author
            }
          }
        }
      `}
      render={(data) => {
        let { description, title } = data.site.siteMetadata;

        return (
          <>
            <Global styles={printStyles} />
            <Helmet titleTemplate={`%s - ${title}`} defaultTitle={title}>
              <meta name="description" content={description} />
              <html lang="en" /> {/* this is valid react-helmet usage! */}
              <meta charSet="utf-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1" />
              <meta httpEquiv="X-UA-Compatible" content="IE=edge,chrome=1" />
              <meta name="HandheldFriendly" content="True" />
            </Helmet>
            <section css={containerStyle}>{children}</section>
          </>
        );
      }}
    />
  );
}
