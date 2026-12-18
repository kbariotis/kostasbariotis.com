import React from 'react';
import { Link } from 'gatsby';
import dateformat from 'dateformat';

import CommaSeparatedTags from './CommaSeparatedTags';
import Variables from './variables';
import { fontSizes, fontWeights, lineHeights } from '../../styles/typography';

interface PostNode {
  frontmatter: {
    path: string;
    title: string;
    date: string;
    draft: boolean;
    tags: string;
  };
  excerpt: string;
}

interface PostProps {
  post: PostNode;
}

const Post = ({ post }: PostProps) => (
  <article
    css={{
      marginBottom: '3em',
      color: 'rgba(255, 255, 255, 0.8)',
    }}
  >
    <header>
      <h2
        css={{
          marginBottom: '0.2rem',
          fontSize: fontSizes.h2,
          lineHeight: lineHeights.h2,
          fontWeight: fontWeights.bold,
          color: Variables.lightblue,
          '@media(max-width: 768px)': {
            textAlign: 'left',
          },
        }}
      >
        <Link to={post.frontmatter.path}>{post.frontmatter.title}</Link>
      </h2>
    </header>
    {!post.frontmatter.draft && (
      <time
        css={{
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: fontSizes.small,
          lineHeight: lineHeights.small,
        }}
        dateTime={dateformat(post.frontmatter.date, 'isoDateTime')}
      >
        {dateformat(post.frontmatter.date, 'dd mmmm yyyy')}
      </time>
    )}
    <section
      css={{
        marginTop: '1em',
      }}
    >
      <p>
        {post.excerpt} <Link to={post.frontmatter.path}>&raquo;</Link>
      </p>
    </section>
    <footer>
      <CommaSeparatedTags tags={post.frontmatter.tags} />
    </footer>
  </article>
);

export default Post;
