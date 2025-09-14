import React from "react";
import Image from "next/image";
import { personal_data } from "@/data/db";
import { Separator } from "@/components/ui/separator";
import WorkList from "@/components/resume/work-list";
import SkillList from "@/components/resume/skill-list";
import EducationList from "@/components/resume/education-list";
import DownloadButton from "@/components/download-button";

export default function ResumeUI() {
  const handleDownload = () => {
    window.open(
      "/michael-kevin-montolalu-resume.pdf",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="max-w-4xl mt-16 mx-auto p-4 space-y-6 md:space-y-8">
      {/* Personal Introduction Section */}
      <div className="space-y-4 md:space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
          <div className="flex-shrink-0 self-center sm:self-start">
            <div className="relative w-28 sm:w-32 md:w-36 aspect-[4/5]">
              <Image
                src={personal_data.image_formal}
                alt="Mike - Software Engineer"
                fill
                priority
                className="rounded-xl object-cover"
                sizes="(min-width: 768px) 9rem, (min-width: 640px) 8rem, 7rem"
              />
            </div>
          </div>

          {/* Personal Info */}
          <div className="flex-1 min-w-0 text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              {"Hey, I'm Mike 👋"}
            </h1>

            <p className="text-muted-foreground text-sm leading-relaxed text-justify text-pretty">
              {personal_data.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Work Experience Section */}
      <section className="space-y-4 md:space-y-6">
        <Separator />
        <h2 className="text-lg sm:text-xl font-semibold text-foreground">
          Work experience
        </h2>
        <div className="space-y-4 md:space-y-2">
          {personal_data.workExperience.map((data, index) => (
            <WorkList key={`${index} + ${data.company}`} {...data} />
          ))}
        </div>
      </section>

      {/* Education Section */}
      <div className="space-y-4 md:space-y-6">
        <Separator />
        <h2 className="text-lg sm:text-xl font-semibold text-foreground">
          Education
        </h2>

        <div className="space-y-4 md:space-y-6">
          {personal_data.education.map((data, index) => (
            <EducationList key={`${index} + ${data.institution}`} {...data} />
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div className="space-y-4 md:space-y-6">
        <h2 className="text-lg sm:text-xl font-semibold text-foreground">
          Skills
        </h2>
        <SkillList skills={personal_data.skills} />
      </div>

      {/* Button */}
      <div className="w-full flex justify-center mt-4">
        <DownloadButton />
      </div>
    </div>
  );
}
