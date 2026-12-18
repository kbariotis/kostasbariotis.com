import React from 'react';
import { Link } from 'gatsby';
import { FaTwitter } from '@react-icons/all-files/fa/FaTwitter';
import { FaMedium } from '@react-icons/all-files/fa/FaMedium';
import { FaLinkedinIn } from '@react-icons/all-files/fa/FaLinkedinIn';
import { VscGithub } from '@react-icons/all-files/vsc/VscGithub';
import { BsFillEnvelopeFill } from '@react-icons/all-files/bs/BsFillEnvelopeFill';

import { Grid, Row, Col } from '../grid';
import Variables from './variables';
import { fontSizes, lineHeights } from '../../styles/typography';

const footer = {
  background: Variables.darkpurple,
  color: Variables.lightpurple,
  fontSize: fontSizes.small,
  lineHeight: lineHeights.small,
  fontFamily: "'Roboto', sans-serif",
  fontWeight: '300',
  padding: '3.25em 0',
};
const footerLink = {
  marginTop: '2em',
  marginBottom: '2em',
};

const footerLinkSeparator = {
  color: '#3B4B7D',
  margin: '0 5px',
  fontSize: fontSizes.caption,
};

const footerSocial = {
  background: Variables.darkerpurple,
  color: Variables.darkpurple,
  fontSize: fontSizes.caption,
  lineHeight: lineHeights.caption,
  paddingTop: '4em',
};
const footerSocialLink = {
  color: Variables.lightpurple,
  textDecoration: 'none',
  '&:active,&:hover': {
    color: Variables.lightblue,
  },
};

const footerSocialList = {
  textAlign: 'center',
  padding: '0',
};
const footerSocialListLink = {
  color: Variables.lightblue,
  textDecoration: 'none',
};
const footerSocialListItem = {
  display: 'inline-block',
  width: '2.5rem',
  height: '2.5rem',
  fontSize: '1.5rem',
  textAlign: 'center',
  lineHeight: '2.5rem',
  borderRadius: '50%',
  margin: '0.5em',
  transition: 'all .1s ease',
  '&:hover,&:focus': {
    backgroundColor: Variables.darkpurple,
    transform: 'rotate(360deg)',
    a: {
      textDecoration: 'none',
    },
  },
};

const footerText = {
  textAlign: 'center',
  paddingBottom: '4em',
};
const Footer = () => (
  <div>
    <footer css={footer}>
      <Grid>
        <Row center="xs">
          <Col>
            I'm{' '}
            <Link css={footerLink} to="/" title="Kostasbariotis.com Home">
              Kostas
            </Link>
            , a passionate product engineer with over ten years of experience in early stage
            companies. Read{' '}
            <Link css={footerLink} to="/about/" title="About Kostasbariotis.com">
              more about me
            </Link>{' '}
            or{' '}
            <Link css={footerLink} to="/contact/" title="Contact Kostas">
              {' '}
              get in touch{' '}
            </Link>
            .
          </Col>
        </Row>
      </Grid>
    </footer>

    <footer css={footerSocial}>
      <ul css={footerSocialList}>
        <li css={footerSocialListItem}>
          <a
            css={footerSocialListLink}
            rel="noopener noreferrer"
            target="_blank"
            href="https://twitter.com/kbariotis"
            title="tweet me"
          >
            <FaTwitter />
          </a>
        </li>
        <li css={footerSocialListItem}>
          <a
            css={footerSocialListLink}
            rel="noopener noreferrer"
            target="_blank"
            href="https://github.com/kbariotis"
            title="contribute"
          >
            <VscGithub />
          </a>
        </li>
        <li css={footerSocialListItem}>
          <a
            css={footerSocialListLink}
            rel="noopener noreferrer"
            target="_blank"
            href="https://medium.com/@kbariotis"
            title="medium"
          >
            <FaMedium />
          </a>
        </li>
        <li css={footerSocialListItem}>
          <a
            css={footerSocialListLink}
            rel="noopener noreferrer"
            target="_blank"
            href="https://www.linkedin.com/pub/kostas-bariotis/81/b74/2a8"
            title="linkedin"
          >
            <FaLinkedinIn />
          </a>
        </li>
        <li css={footerSocialListItem}>
          <a
            css={footerSocialListLink}
            rel="noopener noreferrer"
            target="_blank"
            href="mailto:kostas@bariotis.com?subject=Hi!"
            title="kostas@bariotis.com"
          >
            <BsFillEnvelopeFill />
          </a>
        </li>
      </ul>
      <div css={footerText}>
        <a
          css={footerSocialLink}
          rel="noopener noreferrer"
          href="https://github.com/kbariotis/kostasbariotis.com"
          target="_blank"
        >
          This site is open source
        </a>
        <span css={footerLinkSeparator}> • </span>
        <a
          css={footerSocialLink}
          rel="noopener noreferrer"
          href="http://www.attheo.do"
          target="_blank"
        >
          Designed by Thanos Theodoridis
        </a>
      </div>
    </footer>
  </div>
);

export default Footer;
