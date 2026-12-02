import Image from 'next/image';

const SkillCard = ({ image, name, description, categoryLabel }) => {
    const isSvg = image?.endsWith('.svg');

    return (
        <div className="w-full min-[360px]:w-6/12 md:w-4/12 lg:w-3/12 px-2 sm:px-3 min-w-0">
            <div className="surface-card-hover p-4 sm:p-5 lg:p-6 h-full flex flex-col justify-center items-center group">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-black/60 border border-white/[0.06] group-hover:border-primary/40 flex items-center justify-center transition-colors shrink-0">
                    <Image
                        src={image}
                        height={44}
                        width={44}
                        unoptimized={isSvg}
                        className="object-contain w-9 h-9 sm:w-11 sm:h-11 group-hover:scale-110 transition-transform duration-300"
                        alt={`${name} logo`}
                    />
                </div>
                <p className="pt-3.5 text-center text-sm sm:text-base lg:text-lg font-bold text-white group-hover:text-primary transition-colors leading-snug break-words max-w-full">
                    {name}
                </p>
                {categoryLabel && (
                    <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-darkGrey">
                        {categoryLabel}
                    </span>
                )}
                {description && (
                    <p className="pt-2 text-center text-sm text-grey">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
};
export default SkillCard;
