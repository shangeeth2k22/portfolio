import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/data";

// 8.2: simple list of cards so we can check ProjectCard.
// 8.3 replaces this file with the filter bar, the real grid and "Other projects".
export default function Projects(){
    return(
        <Section id="projects" title="Projects">
            <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </Section>
    )
}
