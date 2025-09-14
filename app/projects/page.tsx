import React from "react";
import { ProjectCard } from "@/components/project-card";
import { personal_data } from "@/data/db";

export default function Page() {
  return (
    <div className="mt-16 p-4 mx-auto max-w-7xl space-y-8">
      <section>
        <h1 className="text-4xl font-bold">My Projects</h1>
        <br />
        Here are some of the current projects I&apos;ve been working on. I
        really enjoy creating new projects and coming up with new ideas.
        I&apos;m always working on something new, so check back often!
      </section>

      <section className="px-4 py-2">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 mx-auto">
          {personal_data.projects.map((project) => (
            <ProjectCard
              key={project.title}
              href={project.href}
              title={project.title}
              description={project.description}
              tags={project.technologies}
              image={project.image}
              links={project.links}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
