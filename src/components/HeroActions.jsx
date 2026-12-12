import { links } from "../data/data";

export default function HeroActions(){
    return(
        <>
            {/* Main buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects"
                    className="rounded-[10px] bg-ink px-6 py-[15px] font-semibold text-white transition-colors hover:bg-ink/85">
                    See my projects
                </a>
                <a href={links.cv} download
                    className="rounded-[10px] bg-solder px-6 py-[15px] font-semibold text-white transition-colors hover:bg-[#08513A]">
                    Download CV
                </a>
                <a href={links.email}
                    className="glass rounded-[10px] px-6 py-[14px] font-semibold transition-colors hover:bg-white/70">
                    Email me
                </a>
            </div>

            {/* Find me on */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <span className="mr-1 text-muted">Find me on</span>
                <a href={links.linkedin} target="_blank" rel="noreferrer"
                    className="glass inline-flex min-h-11 items-center rounded-full px-[18px] font-semibold transition-colors hover:bg-white/70">
                    LinkedIn
                </a>
                <a href={links.github} target="_blank" rel="noreferrer"
                    className="glass inline-flex min-h-11 items-center rounded-full px-[18px] font-semibold transition-colors hover:bg-white/70">
                    GitHub
                </a>
            </div>
        </>
    )
}