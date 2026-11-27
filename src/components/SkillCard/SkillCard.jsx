import Image from 'next/image';

const SkillCard = ({ image, name, description }) => {
    const isSvg = image?.endsWith('.svg');

    return (
        <div
            className="w-6/12 sm:w-4/12 md:w-3/12 xl:w-2/12 px-3"
            data-aos="fade-up"
            data-aos-delay="300"
        >
            <div className="bg-lightBlack p-5 sm:p-6 rounded-2xl h-full flex flex-col justify-center items-center transition-shadow hover:shadow-[0_0_30px_rgba(255,60,60,0.4)]">
                <div className="grid place-items-center">
                    <Image
                        src={image}
                        height={56}
                        width={56}
                        unoptimized={isSvg}
                        className="object-contain w-[56px] h-[56px]"
                        alt={`${name} logo`}
                    />
                </div>
                <p className="pt-4 text-center text-base sm:text-lg font-bold text-primary leading-snug">
                    {name}
                </p>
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
