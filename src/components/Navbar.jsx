import { profile, navLinks } from "../data/data";
import downloadIcon from "../assets/download.svg";
import useActiveSection from "../hooks/useActiveSection";

const sectionIds = ["top", ...navLinks.map((l) => l.href.slice(1))];

export default function Navbar(){
    const active = useActiveSection(sectionIds);

    return(
        <header className="sticky top-0 z-30">
            {/* Soft veil: content blurs and fades out as it slides up under the bar */}
            <div aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[120px] bg-linear-to-b from-board/90 via-board/70 to-board/0 backdrop-blur-[10px] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_55%,transparent)]" />

            <div className="relative mx-auto max-w-[1200px] px-4 pt-4 sm:px-6 lg:px-10">
                <div className="glass flex items-center justify-between gap-4 rounded-2xl bg-white/62 py-2.5 pl-3.5 pr-2.5">

                    {/* Left: BS badge + name */}
                    <a href="#top" className="flex min-w-0 items-center gap-3">
                        <span className="relative grid size-10 shrink-0 place-items-center rounded-lg bg-ink font-mono text-sm font-semibold text-white">
                            {profile.initials}
                            <span aria-hidden="true" className="absolute left-[5px] top-[5px] size-1 rounded-full bg-[#C9D2CD]" />
                        </span>
                        <span className="truncate text-base font-bold font-stretch-[108%] sm:text-[17px]">{profile.name}</span>
                    </a>

                    {/* Right: links (from 1024px) + CV button */}
                    <nav aria-label="Main" className="flex shrink-0 items-center gap-0.5">
                        {navLinks.map((link) => {
                            const isActive = active === link.href.slice(1);
                            return (
                                <a key={link.href} href={link.href}
                                    aria-current={isActive ? "true" : undefined}
                                    className={`hidden rounded-[10px] px-3.5 py-2.5 font-medium transition-colors hover:text-solder lg:block ${isActive ? "text-solder" : ""}`}>
                                    {link.label}
                                </a>
                            );
                        })}
                        <a href={profile.cv} download
                            className="ml-1.5 flex items-center gap-2 rounded-[10px] bg-solder px-3.5 py-2.5 font-semibold text-white transition-colors hover:bg-[#08513A] sm:px-[18px]">
                            <img src={downloadIcon} alt="" width="16" height="16" />
                            <span><span className="sr-only sm:not-sr-only">{"Download "}</span>CV</span>
                        </a>
                    </nav>

                </div>
            </div>
        </header>
    );
}