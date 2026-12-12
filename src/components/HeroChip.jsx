import { pins, profile } from "../data/data";

// One pin: label, number, solder pad and copper lead.
// Left pins are drawn in reverse so the lead always touches the chip.
function Pin({ pin, side }){
    const isExternal = pin.href.startsWith("http");
    const isFile = pin.href.endsWith(".pdf");

    return(
        <a href={pin.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            download={isFile ? true : undefined}
            className={`group flex h-11 items-center gap-2.5 ${side === "left" ? "flex-row-reverse" : ""}`}>
            <span className="h-1.5 w-[34px] rounded-[1px] bg-copper transition-colors group-hover:bg-solder" />
            <span className="size-3 rounded-full border-[3px] border-copper bg-white transition-colors group-hover:border-solder" />
            <span className="font-mono text-xs text-muted">{pin.n}</span>
            <span className="font-semibold text-ink transition-colors group-hover:text-solder">{pin.label}</span>
        </a>
    )
}

export default function HeroChip(){
    return(
        <figure className="glass mx-auto flex w-fit shrink-0 flex-col items-center rounded-3xl px-6 pb-6 pt-8 [zoom:0.54] min-[375px]:[zoom:0.62] min-[480px]:[zoom:0.8] sm:[zoom:1] xl:mx-0">
            <div className="flex items-center">
                <div className="flex flex-col gap-2">
                    {pins.left.map((pin) => <Pin key={pin.n} pin={pin} side="left" />)}
                </div>

                {/* The chip */}
                <div className="relative flex h-[236px] w-[176px] flex-col items-center justify-center gap-1.5 rounded-[10px] bg-linear-160 from-[#26302C] to-[#121815] text-white shadow-[0_14px_30px_rgba(18,24,21,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <span aria-hidden="true" className="absolute -top-px left-1/2 h-[15px] w-[30px] -translate-x-1/2 rounded-b-[15px] bg-[#DCE6E0]" />
                    <span aria-hidden="true" className="absolute left-3.5 top-3.5 size-2 rounded-full bg-[#56625D]" />
                    <span className="font-mono text-2xl font-semibold tracking-[0.04em]">{profile.chipCode}</span>
                    <span className="text-center text-[13px] leading-[1.35] text-[#C9D2CD]">
                        Software engineer<br />{profile.location}
                    </span>
                </div>

                <div className="flex flex-col gap-2">
                    {pins.right.map((pin) => <Pin key={pin.n} pin={pin} side="right" />)}
                </div>
            </div>
            <figcaption className="mt-[18px] text-sm text-muted">Figure 1. Pin configuration. Every pin is a link.</figcaption>
        </figure>
    )
}