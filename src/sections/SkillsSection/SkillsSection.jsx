import { useState } from 'react';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import SkillCard from 'components/components/SkillCard/SkillCard';
import { useSiteData } from 'components/context/SiteDataContext';

const SkillsSection = () => {
    const siteData = useSiteData();
    const { skills } = siteData;
    const [selectedCategory, setSelectedCategory] = useState('All');

    const totalSkills = skills.categories.reduce(
        (sum, group) => sum + group.skills.length,
        0,
    );

    const visibleGroups =
        selectedCategory === 'All'
            ? skills.categories
            : skills.categories.filter(
                  (group) => group.category === selectedCategory,
              );

    return (
        <CommonSectionWrapper
            eyebrow={skills.eyebrow}
            title={skills.title}
            description={skills.description}
            sectionId={'skills'}
        >
            {/* Interactive Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2.5 pb-10">
                <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                        selectedCategory === 'All'
                            ? 'bg-primary text-white shadow-[0_4px_20px_rgba(255,60,60,0.35)]'
                            : 'bg-lightBlack border border-white/10 text-grey hover:text-white hover:border-white/25'
                    }`}
                >
                    All ({totalSkills})
                </button>
                {skills.categories.map((group) => {
                    const isActive = selectedCategory === group.category;
                    return (
                        <button
                            key={group.category}
                            type="button"
                            onClick={() => setSelectedCategory(group.category)}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                                isActive
                                    ? 'bg-primary text-white shadow-[0_4px_20px_rgba(255,60,60,0.35)]'
                                    : 'bg-lightBlack border border-white/10 text-grey hover:text-white hover:border-white/25'
                            }`}
                        >
                            {group.category} ({group.skills.length})
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-col gap-12">
                {visibleGroups.map((group) => (
                    <div key={group.category}>
                        <div className="flex items-center justify-center gap-3 pb-6">
                            <span className="h-[1px] w-8 bg-white/15 hidden sm:block" />
                            <h3 className="text-lg sm:text-xl font-bold text-lightGrey text-center">
                                {group.category}
                            </h3>
                            <span className="h-[1px] w-8 bg-white/15 hidden sm:block" />
                        </div>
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
