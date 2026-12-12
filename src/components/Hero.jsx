import { profile } from "../data/data";

export default function Hero(){
    return(
        <section id="top" className="mx-auto max-w-[1200px] px-4 pb-16 pt-12 sm:px-6 lg:px-10 lg:pt-20">
            <h1 className="text-5xl font-extrabold leading-[0.95] tracking-tight lg:text-[84px]">
                {profile.firstName}<br />{profile.lastName}
            </h1>
            <p className="mt-5 max-w-[30ch] text-lg lg:text[23px]">{profile.role}</p>
        </section>
    )
}