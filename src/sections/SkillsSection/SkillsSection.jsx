import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import SkillCard from 'components/components/SkillCard/SkillCard';
import siteData from 'components/data/siteData.json';

const SkillsSection = () => {
    const { skills } = siteData;

    return (
        <CommonSectionWrapper
            title={skills.title}
            description={skills.description}
            sectionId={'skills'}
        >
            <div className="flex flex-col gap-12">
                {skills.categories.map((group) => (
                    <div key={group.category}>
                        <h3
                            className="text-xl md:text-2xl font-bold text-lightGrey text-center pb-6"
                            data-aos="fade-up"
                            data-aos-delay="250"
                        >
                            {group.category}
                        </h3>
                        <div className="flex flex-wrap -mx-2 sm:-mx-3 gap-y-4 sm:gap-y-6 justify-center">
                            {group.skills.map((skill) => (
                                <SkillCard
                                    key={skill.name}
                                    name={skill.name}
                                    image={skill.image}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </CommonSectionWrapper>
    );
};

export default SkillsSection;
