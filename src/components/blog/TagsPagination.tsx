import React from 'react';
import { Link } from 'gatsby';

import { Row, Col } from '../grid';

interface TagsPaginationProps {
  tag: string;
  page: number;
  pagesSum: number;
}

const newerPostsStyle = {
  '@media(max-width: 600px)': {
    textAlign: 'center' as const,
  },
};

const olderPostsStyle = {
  textAlign: 'right' as const,
  '@media(max-width: 600px)': {
    textAlign: 'center' as const,
  },
};

const Pagination = ({ tag, page, pagesSum }: TagsPaginationProps) => (
  <nav>
    <Row middle>
      <Col xs={12} md={4} css={newerPostsStyle}>
        {page === 2 && (
          <Link to={`/tag/${tag}/`}>
            <span aria-hidden="true">←</span> Newer Posts
          </Link>
        )}
        {page > 2 && (
          <Link to={`/tag/${tag}/page/${page - 1}/`}>
            <span aria-hidden="true">←</span> Newer Posts
          </Link>
        )}
      </Col>
      <Col xs={12} md={4} css={{ textAlign: 'center' }}>
        <span>{`Page ${page} of ${pagesSum}`}</span>
      </Col>
      <Col xs={12} md={4} css={olderPostsStyle}>
        {page < pagesSum && (
          <Link to={`/tag/${tag}/page/${page + 1}/`}>
            Older Posts <span aria-hidden="true">→</span>
          </Link>
        )}
      </Col>
    </Row>
  </nav>
);

export default Pagination;
