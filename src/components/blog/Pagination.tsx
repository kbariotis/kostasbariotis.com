import React from 'react';
import { Link } from 'gatsby';
import { Row, Col } from '../grid';

interface PaginationProps {
  prevPath?: string;
  nextPath?: string;
  page: number;
  pagesSum: number;
}

const olderPostsStyle = {
  textAlign: 'right' as const,
  '@media(max-width: 600px)': {
    textAlign: 'center' as const,
  },
};

const Pagination = ({ prevPath, nextPath, page, pagesSum }: PaginationProps) => (
  <nav role="navigation">
    <Row middle>
      <Col xs={12} md={4}>
        {prevPath ? (
          <Link to={prevPath}>
            <span aria-hidden="true">←</span> Newer Posts
          </Link>
        ) : (
          <span>No more pages</span>
        )}
      </Col>
      <Col xs={12} md={4} css={{ textAlign: 'center' }}>
        <span>{`Page ${page} of ${pagesSum}`}</span>
      </Col>
      <Col xs={12} md={4} css={olderPostsStyle}>
        {nextPath ? (
          <Link to={nextPath}>
            Older Posts <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <span>No more pages</span>
        )}
      </Col>
    </Row>
  </nav>
);

export default Pagination;
