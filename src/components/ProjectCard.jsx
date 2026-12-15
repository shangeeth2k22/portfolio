// One project card (8.2). All content comes from a project object in data.js.

// Screenshot area: a browser window or a phone, on a soft green background
function Frame({ project }) {
    const { title, frame, image } = project;

    if (frame === "phone") {
        return (
            <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-linear-to-b from-[#EEF3F0] to-[#DFE8E3]">
                <div className="aspect-[9/19] h-[86%] rounded-[22px] bg-ink p-1.5 shadow-[0_12px_30px_rgba(24,32,29,0.22)]">
                    {image ? (
                        <img src={image} alt={`${title} screenshot`} loading="lazy" decoding="async" className="size-full rounded-2xl object-cover object-top" />
                    ) : (
                        <div className="flex size-full items-center justify-center rounded-2xl bg-[#F6F8F7] p-2 text-center text-xs text-muted">
                            App screenshot
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // frame === "browser"
    // With a screenshot: the window is as tall as the image needs (full width shows, nothing cut on the sides);
    // a very tall image is cut at the bottom, as if the page continues below the card.
    // Without one: a fixed-height window with placeholder text.
    return (
        <div className="flex aspect-[16/10] w-full items-end justify-center overflow-hidden bg-linear-to-b from-[#EEF3F0] to-[#DFE8E3]">
            <div className={`flex w-[84%] flex-col overflow-hidden rounded-t-[10px] bg-white shadow-[0_-4px_24px_rgba(24,32,29,0.10)] ${image ? "max-h-[88%]" : "h-[82%]"}`}>
                {/* Browser top bar with 3 dots */}
                <div className="flex h-[22px] flex-none items-center gap-[5px] border-b border-[#E8EDEA] px-2.5">
                    <span className="size-[7px] rounded-full bg-[#D3DBD7]"></span>
                    <span className="size-[7px] rounded-full bg-[#D3DBD7]"></span>
                    <span className="size-[7px] rounded-full bg-[#D3DBD7]"></span>
                </div>
                {image ? (
                    <img src={image} alt={`${title} screenshot`} loading="lazy" decoding="async" className="block h-auto w-full" />
                ) : (
                    <div className="flex flex-1 items-center justify-center bg-[#F6F8F7] px-3 text-center text-[13px] text-muted">
                        {title} screenshot
                    </div>
                )}
            </div>
        </div>
    );
}

// A button only shows when its link in data.js is not ''
// Glass button: see-through white with a soft green tint, light top edge and a soft shadow
// (same feel as the hero's glass buttons, tuned to show up on a white card)
const buttonClass =
    "inline-flex min-h-11 items-center rounded-[10px] border border-white/80 bg-linear-to-b from-white/70 to-[#E3EEE8]/70 px-4 text-[15px] font-semibold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(24,32,29,0.10),0_6px_16px_rgba(24,32,29,0.08)] backdrop-blur-[12px] backdrop-saturate-150 transition-[background-color,box-shadow,color] hover:from-white/90 hover:to-[#D3E7DC]/80 hover:text-solder hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(11,107,76,0.25),0_8px_20px_rgba(11,107,76,0.14)]";

export default function ProjectCard({ project }) {
    const { title, badge, label, meta, summary, points = [], tech, code, demo, caseStudy } = project;
    const hasButtons = code || demo || caseStudy;

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3DF] bg-white pb-[22px] transition-[border-color,box-shadow] hover:border-[#9FAEA7] hover:shadow-[0_10px_30px_rgba(24,32,29,0.08)]">
            <Frame project={project} />

            {/* Badge ("Newest") or category label, and the year */}
            <div className="flex justify-between gap-3 px-6 pt-5 text-sm">
                {badge ? (
                    <span className="rounded-full bg-ink px-2.5 py-[3px] font-semibold text-white">{badge}</span>
                ) : (
                    <span className="font-semibold text-solder">{label}</span>
                )}
                <span className="text-muted">{meta}</span>
            </div>

            <h3 className="mx-6 mt-3 text-2xl font-bold leading-tight font-stretch-[106%]">{title}</h3>
            <p className="mx-6 mt-2 text-[#2C3632]">{summary}</p>

            {points.length > 0 && (
                <ul className="mx-6 mt-3 list-disc pl-[18px] text-[15px] text-muted">
                    {points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
            )}

            <ul className="mx-6 mt-4 flex flex-wrap gap-1.5">
                {tech.map((t) => (
                    <li key={t} className="rounded-full bg-[#EEF2F0] px-2.5 py-[3px] text-[13px] font-medium">
                        {t}
                    </li>
                ))}
            </ul>

            {/* Pushes the buttons to the bottom, so buttons line up across a row */}
            <div className="grow"></div>

            {hasButtons && (
                <div className="mx-6 mt-5 flex flex-wrap gap-2.5">
                    {demo && (
                        <a href={demo} target="_blank" rel="noreferrer" aria-label={`Live demo of ${title}`} className={buttonClass}>
                            Live demo
                        </a>
                    )}
                    {code && (
                        <a href={code} target="_blank" rel="noreferrer" aria-label={`View code of ${title}`} className={buttonClass}>
                            View code
                        </a>
                    )}
                    {caseStudy && (
                        <a href={caseStudy} aria-label={`Case study of ${title}`} className={buttonClass}>
                            Case study
                        </a>
                    )}
                </div>
            )}
        </article>
    );
}