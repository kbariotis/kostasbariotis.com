import React from 'react';
import { css } from '@emotion/react';
import { FacebookShareButton, TwitterShareButton, RedditShareButton } from 'react-share';

import { fontSizes } from '../../styles/typography';
import { Row, Col } from '../grid';

interface ShareProps {
  draft: boolean;
  title: string;
  fullUrl: string;
}

const shareButtonsListItem = css({
  textAlign: 'center',
  '@media (max-width: 600px)': {
    paddingLeft: '2px',
    paddingRight: '2px',
    fontSize: fontSizes.caption,
  },
});
const shareXButton = css({
  color: '#fff',
  cursor: 'pointer',
  '@media (max-width: 768px)': {
    backgroundColor: '#000',
    color: '#fff',
    padding: '0.25em 0',
    width: '100%',
    display: 'block',
    boxSizing: 'border-box',
  },
});
const shareRedditButton = css({
  cursor: 'pointer',
  color: '#ff5700',
  '@media (max-width: 768px)': {
    backgroundColor: '#ff5700',
    color: '#fff',
    padding: '0.25em 0',
    width: '100%',
    display: 'block',
    boxSizing: 'border-box',
  },
});
const shareFacebookButton = css({
  color: '#3b5998',
  cursor: 'pointer',
  '@media (max-width: 768px)': {
    backgroundColor: '#3b5998',
    color: '#fff',
    padding: '0.25em 0',
    width: '100%',
    display: 'block',
    boxSizing: 'border-box',
  },
});

const Share = ({ draft, title, fullUrl }: ShareProps) => (
  <div>
    {!draft ? (
      <Row center>
        <Col xs={3} md={3} css={shareButtonsListItem}>
          <b>Share this post on:</b>
        </Col>
        <Col xs={3} md={3} css={shareButtonsListItem}>
          <TwitterShareButton url={fullUrl} title={title} via="kbariotis" aria-label="X">
            <span css={shareXButton}>X</span>
          </TwitterShareButton>
        </Col>
        <Col xs={3} md={3} css={shareButtonsListItem}>
          <FacebookShareButton url={fullUrl}>
            <span css={shareFacebookButton}>Facebook</span>
          </FacebookShareButton>
        </Col>
        <Col xs={3} md={3} css={shareButtonsListItem}>
          <RedditShareButton title={title} url={fullUrl}>
            <span css={shareRedditButton}>Reddit</span>
          </RedditShareButton>
        </Col>
      </Row>
    ) : (
      <small>
        This is a draft post, thus sharing is disabled. Please do not share untill is ready for
        prime time.
      </small>
    )}
  </div>
);

export default Share;
