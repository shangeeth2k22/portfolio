import Section from "./Section";
// import SkillCard from "./SkillCard";                  // 7.2
import { coreStack /*, skillGroups */ } from "../data/data";   // 7.2: remove /* */

export default function Skills(){
    return(
        <Section id="skills" title="Skills">
            {/* Core stack */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="mr-2 font-bold">Core stack</span>
                {coreStack.map((name) => (
                    <span key={name} className="rounded-full bg-ink px-3.5 py-[7px] text-[15px] font-semibold text-white">
                        {name}
                    </span>
                ))}
            </div>

            {/* Skill cards: 1 column on phones, as many 330px+ columns as fit on bigger screens */}
            {/* 7.2
            <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(330px,100%),1fr))] gap-4">
                {skillGroups.map((group) => (
                    <SkillCard key={group.title} group={group} />
                ))}
            </div>
            */}
        </Section>
    )
}