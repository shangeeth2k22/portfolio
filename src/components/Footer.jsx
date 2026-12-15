import { profile, footerNote } from "../data/data";

export default function Footer(){
    return(
        // mt-24 = the 96px gap under Contact in the design
        <footer className="mt-24 border-t border-[#DCE3DF]">
            {/* Same width and side padding as the sections, so the text lines up with the cards above */}
            <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-4 py-[22px] text-sm text-muted sm:px-6 lg:px-10">
                <span>{profile.name}, {profile.location}</span>
                <span>{footerNote}</span>
            </div>
        </footer>
    )
}