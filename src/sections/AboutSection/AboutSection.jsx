import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import siteData from 'components/data/siteData.json';
import useExperience from 'components/utils/useExperience';

const AboutSection = () => {
    const experience = useExperience();
    const { about } = siteData;

    return (
        <CommonSectionWrapper
            description={about.description}
            title={about.title}
            sectionId="about"
        >
            <div className="mx-auto max-w-4xl px-0 sm:px-4">
                <div
                    className="w-full text-center"
                    data-aos="fade-up"
                    data-aos-delay="400"
                >
                    {about.paragraphs.map((paragraph, index) => (
                        <p
                            key={`${index + 1}`}
                            className="text-grey text-lg md:text-xl font-medium pb-5 leading-relaxed"
                            data-aos="fade-up"
                            data-aos-delay={450 + index * 100}
                        >
                            {paragraph.replace('{experience}', experience)}
                        </p>
                    ))}
                </div>
            </div>
        </CommonSectionWrapper>
    );
};

export default AboutSection;
