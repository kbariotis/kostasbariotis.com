import React from 'react';
import { Link } from 'gatsby';
import dateformat from 'dateformat';

import { fontSizes, fontWeights, lineHeights } from '../../styles/typography';

interface PostData {
  frontmatter: {
    path: string;
    title: string;
    date: string;
  };
  excerpt: string;
}

interface NavigateLinkProps {
  post: PostData;
}

const NavigateLink = ({ post }: NavigateLinkProps) =>
  post && (
    <div>
      <Link
        css={{
          fontSize: fontSizes.h4,
          lineHeight: lineHeights.h4,
          fontWeight: fontWeights.bold,
          color: '#8ab2ff',
          marginBottom: '5px',
        }}
        to={post.frontmatter.path}
      >
        {post.frontmatter.title}
      </Link>
      <div css={{ fontSize: fontSizes.small, lineHeight: lineHeights.small }}>
        {dateformat(post.frontmatter.date, 'd mmmm yyyy')}
      </div>
      <p>{`${post.excerpt}`}</p>
    </div>
  );

export default NavigateLink;
