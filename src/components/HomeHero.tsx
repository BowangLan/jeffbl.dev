import { SocialMedia } from "@/components/SocialMedia";
import { ExternalLink } from "./Link";
import { FaFilePdf, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL, X_URL } from "@/constants";
import { GitHubContributionsSection } from "./home/GitHubContributionsSection";

const HERO_TEXT_1 = `

<p>
I'm a design engineer at GeoSpatios based in <span class='font-medium text-zinc-100'>Palo Alto, CA</span>, building interfaces for Air-OS, a geospatial aviation operations platform.
</p>
<p>I build products across web, mobile, and desktop, with a focus on complex workflows, data visualization, and reusable UI systems. I graduated from the University of Washington with a B.S. in Astronomy in 2025.</p>

`.trim();

const HERO_SUBTEXT = "Design Engineer";

const LOCATION = "Palo Alto, CA, USA";

export function HomeHero() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-8">
        <div>
          <div className="flex items-center gap-2 justify-between">
            <h1 className="text-2xl font-normal tracking-tight text-zinc-50 sm:text-2xl md:text-3xl">
              Jeffrey Lan
            </h1>
          </div>

          <div className="flex items-center gap-2 font-normal mt-2">
            <span className="text-neutral-400 text-base md:text-lg">
              {HERO_SUBTEXT}
            </span>
          </div>
        </div>

        <div
          className="flex flex-col gap-4 text-base leading-relaxed text-neutral-300 sm:text-lg"
          dangerouslySetInnerHTML={{ __html: HERO_TEXT_1 }}
        ></div>

        <div>
          <div className="flex items-center gap-6 sm:gap-8">
            {/* GitHub */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="group/external-link text-neutral-400 hover:text-neutral-100 pb-1 hover:scale-105 text-base trans inline-flex items-center gap-2 border-b border-transparent hover:border-neutral-100"
            >
              <FaGithub size={18} className="trans" />
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="group/external-link text-neutral-400 hover:text-neutral-100 pb-1 hover:scale-105 text-base trans inline-flex items-center gap-2 border-b border-transparent hover:border-neutral-100"
            >
              <FaLinkedinIn size={18} className="trans" />
              LinkedIn
            </a>

            {/* X/Twitter */}
            <a
              href={X_URL}
              target="_blank"
              rel="noreferrer"
              className="group/external-link text-neutral-400 hover:text-neutral-100 pb-1 hover:scale-105 text-base trans inline-flex items-center gap-2 border-b border-transparent hover:border-neutral-100"
            >
              <FaXTwitter size={18} className="trans" />
              X
            </a>

            {/* resume */}
            {/* <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="group/external-link hover:scale-110 hover:rotate-12 trans inline-flex items-center"
            >
              <FaFilePdf
                size={24}
                className="text-neutral-100 group-hover/external-link:text-neutral-100 trans"
              />
              <span>Resume</span>
            </a> */}
          </div>
        </div>

        <GitHubContributionsSection />
      </div>
    </section>
  );
}
