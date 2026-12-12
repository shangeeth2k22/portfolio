import code from "../assets/icons/code.svg";
import devices from "../assets/icons/devices.svg";
import server from "../assets/icons/server.svg";
import database from "../assets/icons/database.svg";
import shield from "../assets/icons/shield.svg";
import chip from "../assets/icons/chip.svg";

// Icon files, picked by "icon" in data.js
const icons = { code, devices, server, database, shield, chip };

// Icon box background, picked by "tone" in data.js
const tones = {
    gray: "bg-[#E6EAE8]",
    green: "bg-[#E3F2EB]",
    copper: "bg-[#F6EADF]",
};

export default function SkillCard({ group }){
    return(
        <div className="rounded-[18px] border border-[#DCE3DF] bg-white p-6 shadow-[0_1px_2px_rgba(24,32,29,0.04),0_12px_32px_rgba(24,32,29,0.06)] transition-[border-color,box-shadow] hover:border-[#9FAEA7] hover:shadow-[0_10px_30px_rgba(24,32,29,0.08)]">
            <div className="flex items-center gap-3.5">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-[13px] ${tones[group.tone]}`}>
                    <img src={icons[group.icon]} alt="" width="20" height="20" />
                </span>
                <div>
                    <h3 className="text-lg font-bold leading-tight">{group.title}</h3>
                    <div className="text-[13px] text-muted">{group.items.length} skills</div>
                </div>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-[#E1E7E3] bg-board px-3 py-1.5 text-sm font-medium">
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}