import { useState } from "react";
import Section from "./Section";
import ProjectCard from "./ProjectCard";
import { filters, projects, otherProjects } from "../data/data";

export default function Projects(){
    // Which filter button is on ('all', 'new', 'app', 'ai', 'sec', 'iot')
    const [active, setActive] = useState("all");

    // Cards to show: all of them, or only those whose tags include the active filter
    const shown = active === "all" ? projects : projects.filter((p) => p.tags.includes(active));

    const count = (
        <p aria-live="polite" className="text-muted">
            Showing {shown.length} featured {shown.length === 1 ? "project" : "projects"}
        </p>
    );

    return(
        <Section id="projects" title="Projects" aside={count}>
            <div className="relative">
                {/* Soft copper glow behind the top of the section (decoration only) */}
                <div aria-hidden="true" className="pointer-events-none absolute -top-24 left-0 -z-10 h-[320px] w-[420px] max-w-full rounded-full bg-copper/20 blur-[80px]" />

                {/* Filter bar */}
                <div role="group" aria-label="Filter projects" className="glass mt-6 inline-flex flex-wrap gap-1 rounded-[14px] p-[5px]">
                    {filters.map((f) => {
                        const on = f.key === active;
                        return (
                            <button
                                key={f.key}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setActive(f.key)}
                                className={`min-h-11 cursor-pointer rounded-[10px] px-4 text-[15px] transition-colors ${
                                    on ? "bg-ink font-semibold text-white" : "font-medium text-[#2C3632] hover:bg-white/70"
                                }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>

                {/* Cards: 1 column on phones, 2 on tablets, design grid on laptops
                    (6 columns: wide cards take 3 = 2 per row, others take 2 = 3 per row) */}
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
                    {shown.map((project) => (
                        <div key={project.id} className={project.wide ? "lg:col-span-3" : "lg:col-span-2"}>
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>

                {/* Other projects */}
                <h3 className="mb-3.5 mt-16 text-[22px] font-bold">Other projects</h3>
                <ul className="overflow-hidden rounded-2xl border border-[#DCE3DF] bg-white">
                    {otherProjects.map((p) => {
                        const row = (
                            <>
                                <span className="font-bold">{p.name}</span>
                                <span className="text-[#2C3632]">{p.summary}</span>
                                <span className="text-sm text-muted sm:col-start-2 lg:col-start-auto">{p.meta}</span>
                            </>
                        );
                        // Phones: name, text and tech stacked. Tablets: name | text (tech under the text). Laptops: one line, 3 columns
                        const rowClass = "grid gap-x-6 gap-y-1 px-6 py-[18px] sm:grid-cols-[180px_1fr] sm:items-baseline lg:grid-cols-[220px_1fr_auto]";

                        return (
                            <li key={p.name} className="border-b border-[#E8EDEA] last:border-b-0">
                                {p.href ? (
                                    <a href={p.href} target="_blank" rel="noreferrer" className={`${rowClass} transition-colors hover:bg-board`}>
                                        {row}
                                    </a>
                                ) : (
                                    <div className={rowClass}>{row}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </Section>
    )
}