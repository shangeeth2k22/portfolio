import { profile, stats } from "../data/data";
import HeroGlows from "./HeroGlows";
// import HeroActions from "./HeroActions";   // 6.2
// import HeroChip from "./HeroChip";         // 6.3

export default function Hero(){
    return(
        <section id="top" className="relative">
            <HeroGlows />

            <div className="mx-auto flex max-w-[1200px] flex-col gap-14 px-4 pb-16 pt-12 sm:px-6 lg:px-10 lg:pb-[88px] lg:pt-[72px] xl:flex-row xl:items-center">

                {/* Left: text */}
                <div className="min-w-0 xl:flex-1">
                    <span className="glass inline-flex items-center gap-2.5 rounded-[20px] px-3.5 py-2 text-[15px] font-semibold">
                        <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-[#1E9E64] ring-4 ring-[#CDEBDC]" />
                        {profile.status}
                    </span>

                    <h1 className="mt-6 text-5xl font-extrabold leading-[0.95] tracking-[-0.025em] font-stretch-[112%] sm:text-7xl lg:text-[84px]">
                        {profile.firstName}<br />{profile.lastName}
                    </h1>

                    <p className="mt-[22px] max-w-[30ch] text-lg leading-[1.4] text-[#2C3632] lg:text-[23px]">
                        {profile.role}
                    </p>

                    {/* Stats card */}
                    <div className="glass mt-8 grid grid-cols-3 rounded-2xl px-1 py-1.5 text-center sm:inline-grid">
                        {stats.map((s, i) => (
                            <div key={s.label} className={`px-3 py-2.5 sm:px-[22px] sm:py-3 ${i > 0 ? "border-l border-ink/12" : ""}`}>
                                <div className="text-[28px] font-extrabold font-stretch-[110%]">{s.value}</div>
                                <div className="text-sm text-muted">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* <HeroActions /> */}  {/* 6.2 */}
                </div>

                {/* Right: chip panel */}
                {/* <HeroChip /> */}  {/* 6.3 */}
            </div>
        </section>
    )
}