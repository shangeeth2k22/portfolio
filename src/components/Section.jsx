export default function Section({ id, title, aside, children }){
    return(
        <section id={id} className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 lg:px-10 lg:pt-28">
            {title && (
                <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                    <h2 className="text-3xl font-extrabold leading-none sm:text-4xl lg:text-[44px]">{title}</h2>
                    {aside}
                </div>
            )}
            {children}
        </section>
    )
}