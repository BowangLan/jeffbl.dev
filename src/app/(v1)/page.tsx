"use client";

import { V1Hero } from "./v1/v1-hero";
import { AboutSectionV1 } from "./v1/AboutSectionV1";
import { FeaturedProjectsSectionV1 } from "./v1/FeaturedProjectsSectionV1";
import { ExperienceTimelineSectionV1 } from "./v1/ExperienceTimelineSectionV1";
import { GitHubContributionsSection } from "./v1/GithubContributionV1";
import { ConnectSectionV1, V1Footer } from "./v1/ConnectSectionV1";
import { useV1Store } from "./v1/v1-state";
import { useRef } from "react";

export default function V1() {
  const initStep = useV1Store((state) => state.initStep);
  const aboutRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <V1Hero aboutRef={aboutRef} />
      {initStep === 2 && (
        <>
          <div ref={aboutRef}>
            <AboutSectionV1 />
          </div>
          <FeaturedProjectsSectionV1 />
          <ExperienceTimelineSectionV1 />
          <GitHubContributionsSection />
          <ConnectSectionV1 />
          <V1Footer />
        </>
      )}
    </>
  );
}
