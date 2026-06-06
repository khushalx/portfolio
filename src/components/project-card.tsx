import {
  FileCog,
  Newspaper,
  Orbit,
  Palette,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "@/data/portfolio";

const icons: Record<Project["icon"], LucideIcon> = {
  palette: Palette,
  files: FileCog,
  orbit: Orbit,
  news: Newspaper,
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const Icon = icons[project.icon];

  return (
    <article className="project-card">
      <div className="project-visual">
        <span className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-700">
          Project / 0{index + 1}
        </span>
        <div className="project-orbit" aria-hidden="true" />
        <div className="project-icon">
          <Icon size={28} strokeWidth={1.4} />
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-medium tracking-tight text-zinc-100">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-zinc-500">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
