import Image from 'next/image';

const SkillCard = ({ image, name, description }) => {
    const isSvg = image?.endsWith('.svg');

    return (
        <div
            className="w-full sm:w-6/12 md:w-4/12 lg:w-3/12 px-2 sm:px-3"
            data-aos="fade-up"
            data-aos-delay="300"
        >
            <div className="bg-lightBlack p-4 sm:p-5 lg:p-6 rounded-2xl h-full flex flex-col justify-center items-center transition-shadow hover:shadow-[0_0_30px_rgba(255,60,60,0.4)]">
                <div className="grid place-items-center">
                    <Image
                        src={image}
                        height={56}
                        width={56}
                        unoptimized={isSvg}
                        className="object-contain w-12 h-12 sm:w-14 sm:h-14"
                        alt={`${name} logo`}
                    />
                </div>
                <p className="pt-3 sm:pt-4 text-center text-sm sm:text-base lg:text-lg font-bold text-primary leading-snug">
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
