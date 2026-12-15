import { pins, profile } from "../data/data";
import photo from "../assets/profile.webp";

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

                {/* The chip: your photo fills the whole chip, a short line of text on a dark fade at the bottom */}
                <div className="relative h-[236px] w-[176px] overflow-hidden rounded-[10px] bg-[#121815] text-white shadow-[0_14px_30px_rgba(18,24,21,0.35)]">
                    <img
                        src={photo}
                        alt={`Photo of ${profile.name}`}
                        width="176"
                        height="236"
                        className="absolute inset-0 size-full object-cover"
                    />
                    {/* dark fade so the white text stays readable */}
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[42%] bg-[linear-gradient(to_top,#121815_12%,rgb(18_24_21/0.8)_30%,rgb(18_24_21/0.45)_55%,rgb(18_24_21/0.15)_78%,transparent)]" />
                    {/* chip notch (on top of the photo) */}
                    <span aria-hidden="true" className="absolute -top-px left-1/2 h-[15px] w-[30px] -translate-x-1/2 rounded-b-[15px] bg-[#DCE6E0] shadow-[inset_0_-1px_2px_rgba(18,24,21,0.25)]" />
                    <p className="absolute inset-x-0 bottom-3.5 text-center text-[13px] font-medium leading-[1.35] text-[#E3E9E6]">
                        Software engineer<br />{profile.location}
                    </p>
                </div>

                <div className="flex flex-col gap-2">
                    {pins.right.map((pin) => <Pin key={pin.n} pin={pin} side="right" />)}
                </div>
            </div>
            <figcaption className="mt-[18px] text-sm text-muted">Figure 1. Pin configuration. Every pin is a link.</figcaption>
        </figure>
    )
}