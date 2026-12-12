import { profile } from "../data/data";

export default function Navbar(){
    return(
        <header className="sticky top-0 z-30 px-4 pt-4 sm:px-6 lg:px-10">
            <div className="glass mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-2xl py-2.5 pl-4 pr-2.5">
                <a href="#top" className="font-bold">{profile.name}</a>
                <a href={profile.cv} className="rounded-[10px] bg-solder px-4 py-2.5 font-semibold text-white">Download CV</a>
            </div>
        </header>
    )
}