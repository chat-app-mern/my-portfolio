const CommonSectionWrapper = ({
    eyebrow,
    title,
    description,
    children,
    sectionId,
}) => {
    return (
        <section className="section-padding relative" id={sectionId || ''}>
            <div className="container">
                <div className="max-w-3xl mx-auto text-center pb-10 sm:pb-12">
                    {eyebrow && (
                        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs sm:text-sm font-bold uppercase tracking-widest mb-4">
                            {eyebrow}
                        </span>
                    )}
                    {title && (
                        <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                            {title}
                        </h2>
                    )}
                    <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
                    {description && (
                        <p className="text-grey pt-4 text-base sm:text-lg lg:text-xl font-medium leading-relaxed">
                            {description}
                        </p>
                    )}
                </div>
                {children}
            </div>
        </section>
    );
};
export default CommonSectionWrapper;
