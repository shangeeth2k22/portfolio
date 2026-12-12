import { profile, footerNote } from "../data/data";

export default function Footer(){
    return(
        <footer className="mt-24 border-t border-rule">
            <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-4 py-6 text-sm text-muted sm:px-6 lg:px-10">
                <span>{profile.name}, {profile.location}</span>
                <span>{footerNote}</span>
            </div>
        </footer>
    )
}