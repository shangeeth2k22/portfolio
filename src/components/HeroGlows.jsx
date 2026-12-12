// Soft green and copper glows behind the hero (decoration only)
export default function HeroGlows(){
    return(
        <div aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[1150px] overflow-hidden [mask-image:linear-gradient(#000_72%,transparent)]">
            <div className="absolute right-[3%] top-[60px] size-[340px] rounded-full bg-solder/38 blur-[80px] lg:size-[620px]" />
            <div className="absolute right-[30%] top-[360px] size-[260px] rounded-full bg-copper/32 blur-[80px] lg:size-[440px]" />
            <div className="absolute -left-[140px] top-[520px] size-[300px] rounded-full bg-[#1E9E64]/22 blur-[90px] lg:size-[480px]" />
        </div>
    )
}