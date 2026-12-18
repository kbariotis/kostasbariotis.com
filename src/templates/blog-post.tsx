import React from 'react';
import dateformat from 'dateformat';
import { graphql, Link } from 'gatsby';
import type { FC } from 'react';
import { DiscussionEmbed } from 'disqus-react';
import { v5 as uuidv5 } from 'uuid';
import Img from 'gatsby-image';
import { css } from '@emotion/react';
import { Row, Col } from '../components/grid';
import 'prismjs/themes/prism-tomorrow.css';

import IndexLayout from '../components/layouts/Index';
import Share from '../components/blog/Share';
import Post from '../components/blog/Post';
import BulletListTags from '../components/blog/BulletListTags';
import Separator from '../components/blog/Separator';
import MetaTags from '../components/blog/MetaTags';
import Variables from '../components/blog/variables';
import ArticleSchema from '../components/blog/schemas/ArticleSchema';
import { fontSizes, fontWeights, lineHeights } from '../styles/typography';
import type { GatsbyPageProps, BasePageData, ImageFluid } from '../types';

interface BlogPostPageData extends BasePageData {
  markdownRemark: {
    excerpt: string;
    html: string;
    frontmatter: {
      title: string;
      date: string;
      path: string;
      tags?: string;
      draft: boolean;
      canonical?: string;
    };
  };
  nextPost?: {
    excerpt: string;
    html: string;
    frontmatter: {
      date: string;
      path: string;
      tags?: string;
      title: string;
      draft: boolean;
    };
  };
  file: {
    childImageSharp: {
      fluid: ImageFluid;
    };
  };
}

interface BlogPostPageContext {
  mainPostPath: string;
  nextPostPath?: string;
}

const postTitle = css({
  color: Variables.red,
  fontSize: fontSizes.h1,
  lineHeight: lineHeights.h1,
  fontWeight: fontWeights.bold,
  '@media(max-width: 768px)': {
    textAlign: 'left',
  },
});

const authorAvatar = css({
  display: 'inline-block',
  width: '100%',
  maxWidth: '100px',
});

const authorAvatarImg = css({
  borderRadius: '50%',
  border: '3px solid white',
});

const authorName = css({
  fontSize: fontSizes.body,
  lineHeight: lineHeights.body,
  fontWeight: fontWeights.medium,
});

const postFooter = css({
  paddingTop: '2em',
  paddingBottom: '2em',
  fontSize: fontSizes.small,
  lineHeight: lineHeights.small,
});
const blogSection = css({
  marginTop: '2.5em',
});

const blogSectionHeader = css({
  marginBottom: '1.25em',
});

const postMetaStyle = css({
  color: 'white',
  fontSize: fontSizes.small,
  lineHeight: lineHeights.small,
});

const mainPostStyle = css({
  marginTop: '2.5em',
  color: 'rgba(255, 255, 255, 0.8)',
  '& img': {
    maxWidth: '100%',
    display: 'block',
    margin: '0 auto',
  },
  '& h1': {
    color: Variables.lightblue,
  },
  '& h2': {
    color: Variables.lightblue,
  },
  '& h3': {
    color: Variables.lightblue,
  },
  '& h4': {
    color: Variables.lightblue,
  },
  '& h5': {
    color: Variables.lightblue,
  },
  '& h6': {
    color: Variables.lightblue,
  },
  '& code': {
    background: '#2d2d2d',
    color: '#FF9619',
    borderRadius: '4px',
  },
  '& .anchor': {
    color: 'white',
    fill: 'currentColor',
  },
  '& .gatsby-highlight': {
    backgroundColor: '#1e1e1e',
    borderRadius: '0.3em',
    margin: '0.5em 0',
    padding: '1em',
    overflow: 'auto',
    maxWidth: '100%',
    width: '100%',
    boxSizing: 'border-box',
  },
  '& .gatsby-highlight pre': {
    backgroundColor: 'transparent',
    margin: '0',
    padding: '0',
    overflow: 'auto',
    maxWidth: '100%',
    width: '100%',
    boxSizing: 'border-box',
  },
  '& pre': {
    overflow: 'auto',
    maxWidth: '100%',
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: '#1e1e1e',
    padding: '1em',
    borderRadius: '0.3em',
  },
  '& pre code': {
    wordWrap: 'break-word',
    overflowWrap: 'break-word',
    whiteSpace: 'pre-wrap',
    background: 'transparent',
  },
  '& .gatsby-resp-image-wrapper': {
    zIndex: '1 !important',
  },
});

const Template: FC<GatsbyPageProps<BlogPostPageData, BlogPostPageContext>> = ({
  data,
  location,
  pageContext,
}) => {
  const post = data.markdownRemark;
  const next = data.nextPost;
  const { siteUrl } = data.site.siteMetadata;

  const isProduction = process.env.NODE_ENV === 'production';
  const fullUrl = `${siteUrl}${post.frontmatter.path}`;

  return (
    <IndexLayout canonical={post.frontmatter.canonical} location={location}>
      <ArticleSchema
        authorName={`Kostas Bariotis`}
        title={`${post.frontmatter.title}`}
        description={post.excerpt}
        date={post.frontmatter.date}
      />
      <MetaTags
        title={`${post.frontmatter.title}`}
        description={post.excerpt}
        tags={post.frontmatter.tags}
        path={post.frontmatter.path}
        noIndex={post.frontmatter.draft}
      />
      <header className="post-head">
        <h1 css={postTitle}>{post.frontmatter.title}</h1>
      </header>
      <section css={postMetaStyle}>
        <Row middle="xs">
          <Col md={6}>
            <Row middle="xs">
              <Col md={4}>
                <Link to="/" css={authorAvatar} itemProp="name">
                  <Img fluid={data.file.childImageSharp.fluid} css={authorAvatarImg} />
                </Link>
              </Col>
              <Col md={8}>
                <div css={authorName}>Kostas Bariotis</div>
                {!post.frontmatter.draft && (
                  <time dateTime={dateformat(post.frontmatter.date, 'isoDateTime')}>
                    {dateformat(post.frontmatter.date, 'd mmmm yyyy')}
                  </time>
                )}
              </Col>
            </Row>
          </Col>
          <Col md={6}>
            <BulletListTags tags={post.frontmatter.tags} draft={post.frontmatter.draft} />
          </Col>
        </Row>
      </section>
      <Separator />
      <article css={mainPostStyle}>
        <section className="post-content" dangerouslySetInnerHTML={{ __html: post.html }} />
        <Separator />
        <footer css={postFooter}>
          <Share title={post.frontmatter.title} draft={post.frontmatter.draft} fullUrl={fullUrl} />
        </footer>

        <section css={blogSection}>
          <header css={blogSectionHeader}>
            <h2>Comments</h2>
          </header>
          <Separator />
          {isProduction && (
            <DiscussionEmbed
              shortname="kostasbariotis"
              config={{
                identifier: uuidv5(fullUrl, '6ba7b811-9dad-11d1-80b4-00c04fd430c8'),
                title: post.frontmatter.title,
                url: fullUrl,
              }}
            />
          )}
        </section>

        <section css={blogSection}>
          <header css={blogSectionHeader}>
            <h2>Read Next</h2>
          </header>
          <Separator />
          {next && <Post post={next} />}
        </section>
      </article>
    </IndexLayout>
  );
};

export default Template;

export const pageQuery = graphql`
  query BlogPostByPath($mainPostPath: String!, $nextPostPath: String!) {
    file(relativePath: { eq: "avatar.jpg" }) {
      childImageSharp {
        fluid {
          ...GatsbyImageSharpFluid_withWebp
        }
      }
    }
    site {
      siteMetadata {
        title
        description
        siteUrl
      }
    }
    markdownRemark: markdownRemark(frontmatter: { path: { eq: $mainPostPath } }) {
      html
      excerpt
      frontmatter {
        date(formatString: "MMMM DD, YYYY")
        path
        tags
        title
        draft
        canonical
      }
    }
    nextPost: markdownRemark(frontmatter: { path: { eq: $nextPostPath } }) {
      html
      excerpt
      frontmatter {
        date(formatString: "MMMM DD, YYYY")
        path
        tags
        title
        draft
      }
    }
  }
`;
