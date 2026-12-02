import { useState } from 'react';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import TimelineCard from 'components/components/TimelineCard/TimelineCard';
import { useSiteData } from 'components/context/SiteDataContext';
import useExperience from 'components/utils/useExperience';

const TimelineSection = () => {
    const siteData = useSiteData();
    const experience = useExperience();
    const { timeline } = siteData;
    const [filter, setFilter] = useState('all');

    const filters = [
        { id: 'all', label: 'All' },
        { id: 'experience', label: 'Experience' },
        { id: 'education', label: 'Education' },
    ];

    const visibleItems =
        filter === 'all'
            ? timeline.items
            : timeline.items.filter((item) => item.type === filter);

    return (
        <CommonSectionWrapper
            eyebrow={timeline.eyebrow}
            title={timeline.title}
            description={timeline.description}
            sectionId="timeline"
        >
            <div className="flex flex-wrap justify-center gap-2.5 pb-10">
                {filters.map((option) => {
                    const isActive = filter === option.id;
                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => setFilter(option.id)}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                                isActive
                                    ? 'bg-primary text-white shadow-[0_4px_20px_rgba(255,60,60,0.35)]'
                                    : 'bg-lightBlack border border-white/10 text-grey hover:text-white hover:border-white/25'
                            }`}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-wrap gap-y-8 xl:gap-y-12 flex-col relative">
                <div className="absolute hidden xl:block left-[50%] top-0 w-[1px] h-full bg-white/15" />
                {visibleItems.map((item, index) => (
                    <TimelineCard
                        key={item.id}
                        item={item}
                        index={index}
                        experience={experience}
                    />
                ))}
            </div>
        </CommonSectionWrapper>
    );
};

export default TimelineSection;
