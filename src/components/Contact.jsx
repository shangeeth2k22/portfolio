import Section from "./Section";
import { links, profile, contactText } from "../data/data";

// Email split at "@" so small phones wrap it before "@", not in the middle of a word
const [emailUser, emailDomain] = profile.email.split("@");

// Glass button for the dark block (white glass, not the light "glass" utility)
const glassBtn = "inline-flex min-h-11 items-center rounded-xl border border-white/35 bg-white/12 px-5 py-3.5 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-[16px] backdrop-saturate-[1.6] transition-colors hover:bg-white/20 focus-visible:outline-white";

export default function Contact(){
    return(
        // No title prop: the "Contact" heading sits inside the dark block
        <Section id="contact">
            <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-white sm:p-10 lg:p-14">

                {/* Glows (decoration only) */}
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-[120px] -right-[60px] size-[300px] rounded-full bg-solder/60 blur-[80px] sm:size-[460px]" />
                <div aria-hidden="true" className="pointer-events-none absolute -top-[140px] right-1/4 size-[220px] rounded-full bg-copper/40 blur-[80px] sm:size-[320px]" />

                {/* Text on the left, buttons on the right; buttons drop below when there is no room */}
                <div className="relative flex flex-wrap items-end justify-between gap-8">
                    <div className="min-w-0 grow basis-[480px]">
                        <h2 className="text-3xl font-extrabold leading-none sm:text-4xl lg:text-[44px]">Contact</h2>
                        <p className="mt-[18px] max-w-[40ch] text-lg text-[#D8DFDB] sm:text-xl">{contactText}</p>
                        <a href={links.email}
                            className="mt-5 inline-block text-lg [overflow-wrap:anywhere] font-bold underline decoration-[#E0A36B] decoration-2 underline-offset-[7px] focus-visible:outline-white sm:text-2xl lg:text-[30px]">
                            {emailUser}<wbr />@{emailDomain}
                        </a>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <a href={links.linkedin} target="_blank" rel="noreferrer" className={glassBtn}>
                            LinkedIn
                        </a>
                        <a href={links.github} target="_blank" rel="noreferrer" className={glassBtn}>
                            GitHub
                        </a>
                        <a href={links.cv} download
                            className="inline-flex min-h-11 items-center rounded-xl border border-white bg-white px-5 py-3.5 font-semibold text-ink transition-colors hover:bg-[#E3F2EB] focus-visible:outline-white">
                            Download CV
                        </a>
                    </div>
                </div>

            </div>
        </Section>
    )
}