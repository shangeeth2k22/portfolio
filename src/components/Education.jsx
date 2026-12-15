import Section from "./Section";
import { education, activities, certificates } from "../data/data";
import graduation from "../assets/icons/graduation.svg";
import certificate from "../assets/icons/certificate.svg";
import tickGreen from "../assets/icons/tick-green.svg";
import tickCopper from "../assets/icons/tick-copper.svg";
import external from "../assets/icons/external.svg";

// Tick icon files and their box colours, picked by "tone" in data.js
const ticks = {
    green: { icon: tickGreen, box: "bg-[#E3F2EB]" },
    copper: { icon: tickCopper, box: "bg-[#F6EADF]" },
};

const card = "rounded-[18px] border border-[#DCE3DF] bg-white p-5 shadow-[0_1px_2px_rgba(24,32,29,0.04),0_12px_32px_rgba(24,32,29,0.06)] transition-[border-color,box-shadow] hover:border-[#9FAEA7] hover:shadow-[0_10px_30px_rgba(24,32,29,0.08)] sm:p-7";

export default function Education(){
    return(
        <Section id="education" title="Education and certificates">
            {/* 1 column on phones, 2 columns when each card gets 360px+ */}
            <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(360px,100%),1fr))] gap-4">

                {/* Education card: timeline built from "education" in data.js */}
                <div className={card}>
                    <div className="flex items-center gap-3.5">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-[#E3F2EB]">
                            <img src={graduation} alt="" width="20" height="20" />
                        </span>
                        <div>
                            <h3 className="text-lg font-bold leading-tight">Education</h3>
                            <div className="text-[13px] text-muted">University and school</div>
                        </div>
                    </div>

                    <ol className="mt-6">
                        {education.map((item, i) => {
                            const first = i === 0;
                            const last = i === education.length - 1;
                            return(
                                <li key={item.place} className={`relative pl-7 ${last ? "" : "pb-6"}`}>
                                    {/* dot: solid green for the newest, copper ring for the rest */}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute left-0 top-1.5 size-3 rounded-full ${first ? "bg-solder" : "border-2 border-copper"}`}
                                    />
                                    {/* line down to the next dot */}
                                    {!last && (
                                        <span aria-hidden="true" className="absolute bottom-[-6px] left-[5px] top-[22px] w-0.5 bg-[#DCE3DF]" />
                                    )}
                                    <div className="text-sm text-muted">{item.when}</div>
                                    <h4 className={`mt-1 font-bold leading-snug ${first ? "text-xl sm:text-[22px]" : "text-lg"}`}>{item.place}</h4>
                                    <p className="mt-1.5 text-[#2C3632]">{item.detail}</p>
                                    {item.gpa && (
                                        <span className="mt-3 inline-block rounded-full bg-solder px-3.5 py-1.5 text-[15px] font-bold text-white">
                                            {item.gpa}
                                        </span>
                                    )}
                                </li>
                            )
                        })}
                    </ol>

                    <p className="mt-5 border-t border-[#E8EDEA] pt-4 text-[15px] text-muted">{activities}</p>
                </div>

                {/* Certificates card: list built from "certificates" in data.js */}
                <div className={card}>
                    <div className="flex items-center gap-3.5">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-[#F6EADF]">
                            <img src={certificate} alt="" width="20" height="20" />
                        </span>
                        <div>
                            <h3 className="text-lg font-bold leading-tight">Certificates</h3>
                            <div className="text-[13px] text-muted">{certificates.length} certificates in security and AI</div>
                        </div>
                    </div>

                    <ul className="mt-5 flex flex-col gap-2.5">
                        {certificates.map((c) => {
                            const row = (
                                <>
                                    <span className={`flex size-[30px] shrink-0 items-center justify-center rounded-[9px] ${ticks[c.tone].box}`}>
                                        <img src={ticks[c.tone].icon} alt="" width="16" height="16" />
                                    </span>
                                    {/* phones: issuer pill under the name; 640px+: pill on the right */}
                                    <div className="flex min-w-0 flex-1 flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                                        <span className="font-semibold leading-snug transition-colors group-hover:text-solder">
                                            {c.name}
                                            {/* read out by screen readers only */}
                                            {c.link && <span className="sr-only"> (verify certificate, opens in a new tab)</span>}
                                        </span>
                                        <span className="shrink-0 rounded-full bg-board px-2.5 py-[3px] text-[13px] font-semibold text-muted">{c.issuer}</span>
                                    </div>
                                    {/* small arrow = "opens the certificate"; rows without a link get an empty space, so the pills line up */}
                                    {c.link
                                        ? <img src={external} alt="" width="16" height="16" className="shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
                                        : <span aria-hidden="true" className="w-4 shrink-0" />}
                                </>
                            );
                            const rowClass = "flex items-center gap-3 rounded-xl border border-[#E1E7E3] bg-white px-3.5 py-2.5";

                            return (
                                <li key={c.name}>
                                    {c.link ? (
                                        <a href={c.link} target="_blank" rel="noreferrer"
                                            className={`group ${rowClass} transition-colors hover:border-[#9FC9B6] hover:bg-[#F6FAF8]`}>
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

            </div>
        </Section>
    )
}