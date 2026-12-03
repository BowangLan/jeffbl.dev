"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ProjectCard } from "@/components/ProjectCard";
import { HOME_PAGE_PROJECTS } from "@/constants/my-data";
import { V1Section } from "./v1-section";
import { V1_TRANSITION } from "./v1-constants";

export function FeaturedProjectsSectionV1() {
  const projects = HOME_PAGE_PROJECTS.filter((project) => project.current);

  return (
    <V1Section title="Selected work" hairline={false}>
      {/* Project grid */}
      <div className="grid w-full gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ ...V1_TRANSITION, delay: i * 0.08 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      {/* View all */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ ...V1_TRANSITION, delay: 0.2 }}
        className="mt-10 flex w-full"
      >
        <Link
          href="/v1/projects"
          className="text-sm text-neutral-500 hover:text-neutral-100 transition-colors duration-300"
        >
          View all projects
        </Link>
      </motion.div>
    </V1Section>
  );
}
