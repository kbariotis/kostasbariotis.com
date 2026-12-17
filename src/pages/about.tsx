import React from 'react';
import { graphql } from 'gatsby';
import type { FC } from 'react';

import IndexLayout from '../components/layouts/Index';
import Header from '../components/blog/Header';
import MetaTags from '../components/blog/MetaTags';
import AboutSection from '../components/blog/AboutSection';
import type { GatsbyPageProps, BasePageData, ImageFluid } from '../types';

interface AboutPageData extends BasePageData {
  file: {
    childImageSharp: {
      fluid: ImageFluid;
    };
  };
}

const About: FC<GatsbyPageProps<AboutPageData>> = ({ data }) => {
  const { childImageSharp } = data.file;

  return (
    <IndexLayout>
      <MetaTags
        title={`About`}
        path={`/about`}
        description={'Hey, I am Kostas. Nice having you here.'}
      />
      <Header fluid={childImageSharp.fluid}>Hey, I am Kostas. Nice having you here.</Header>
      <main role="main">
        <AboutSection title={'About'}>
          <p>
            I&apos;m a senior full-stack engineer focused on architecture, system design, and
            user-facing product work, collaborating across functions to deliver reliable, high-scale
            features in distributed teams.
          </p>
          <p>
            I&apos;ve been living in Thessaloniki for the past couple of years, after spending five
            years in London. I currently work as a Senior Software Engineer at{' '}
            <a href="https://www.naturalintelligence.com">Natural Intelligence</a>, building
            conversion-focused acquisition funnels and AI-driven internal tooling. You can find more
            details in my <a href="/resume">resume</a>.
          </p>
          <p>
            Before that, I was one of the first engineers at{' '}
            <a href="https://pblworks.org">PBLWorks</a>, where I helped build the next generation of
            their project-based learning platform, setting up an event-driven architecture and
            keeping the product at consistently high Web Core Vitals scores. I moved there from{' '}
            <a href="https://grover.com">Grover</a>, where I led the migration of the legacy
            invoicing monolith into a modern microservice architecture, serving more than 20,000
            requests per day with zero downtime.
          </p>
          <p>
            London is where I spent five amazing years working with some of the most interesting
            startups in Europe. At <a href="https://trouva.com">Trouva</a>, a curated marketplace
            for independent boutiques, I built a queueing system that synced thousands of products
            and orders with Shopify every minute, and integrated Algolia to make search 30% faster.
            At <a href="https://bulb.co.uk">Bulb</a>, I worked on the internal customer success
            platform, building features and integrations that helped energy specialists look after
            customers, and designed an authentication system that worked across multiple domains as
            the company expanded internationally.
          </p>
          <p>
            When I&apos;m not in front of a screen, you&apos;ll find me at the gym, reading a book,
            or planning my next trip. I&apos;ve been travelling throughout Europe and I&apos;m
            always looking for a good reason to pack a bag.
          </p>
        </AboutSection>
        <AboutSection title={'Projects'}>
          <p>
            <a rel="noopener noreferrer" href="https://aimroles.com" target="_blank">
              AimRoles
            </a>{' '}
            is my latest attempt to brush up on my RAG skills: a job board that lets you search tech
            roles from Hacker News &ldquo;Who is hiring?&rdquo; threads in plain English and match
            them to your resume. It&apos;s powered by pgvector and Vercel.
          </p>
          <p>
            Before that, I had a few other attempts and side projects. I was a maintainer and
            contributor to{' '}
            <a
              rel="noopener noreferrer"
              href="https://github.com/excalidraw/excalidraw"
              target="_blank"
            >
              Excalidraw
            </a>
            , and I built and released tools like{' '}
            <a
              rel="noopener noreferrer"
              href="https://github.com/kbariotis/throw.js"
              target="_blank"
            >
              throw.js
            </a>
            ,{' '}
            <a
              rel="noopener noreferrer"
              href="https://github.com/kbariotis/node-cron-expression"
              target="_blank"
            >
              node-cron-expression
            </a>
            , and{' '}
            <a
              rel="noopener noreferrer"
              href="https://github.com/kbariotis/presentador"
              target="_blank"
            >
              Presentador
            </a>
            . I also hosted{' '}
            <a rel="noopener noreferrer" href="http://devastation.tv" target="_blank">
              Devastation
            </a>
            , a podcast about the software development industry, and I co-organized{' '}
            <a rel="noopener noreferrer" href="http://devit.org" target="_blank">
              DEVit Conf
            </a>{' '}
            and the local{' '}
            <a
              rel="noopener noreferrer"
              href="https://www.meetup.com/Thessaloniki-Node-js-Meetup/"
              target="_blank"
            >
              Node.js meetup
            </a>{' '}
            with the{' '}
            <a rel="noopener noreferrer" href="http://skgtech.io" target="_blank">
              SKGtech
            </a>{' '}
            community.
          </p>
        </AboutSection>
      </main>
    </IndexLayout>
  );
};

export default About;

export const aboutPageQuery = graphql`
  query AboutPageSiteMetadata {
    file(relativePath: { eq: "avatar.jpg" }) {
      childImageSharp {
        fluid(maxWidth: 750) {
          ...GatsbyImageSharpFluid_withWebp
        }
      }
    }
  }
`;
