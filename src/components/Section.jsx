export default function Section({ id, title, children }){
    return(
        <section id={id} className="mx-auto max-w-[1200px] px-4 pt-20 sm:px-6 lg:px-10 lg:pt-28">
            {title && (
                <h2 className="text-3xl font-extrabold leading-none sm:text-4xl lg:text-[44px]">{title}</h2>
            )}
            {children}
        </section>
    )
}