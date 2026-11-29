import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import TimelineCard from 'components/components/TimelineCard/TimelineCard';
import siteData from 'components/data/siteData.json';
import useExperience from 'components/utils/useExperience';

const TimelineSection = () => {
    const experience = useExperience();
    const { timeline } = siteData;

    return (
        <CommonSectionWrapper
            title={timeline.title}
            description={timeline.description}
            sectionId="timeline"
        >
            <div className="flex flex-wrap gap-y-10 xl:gap-y-20 flex-col relative">
                <div className="absolute hidden xl:block left-[50%] top-0 w-[1px] h-full bg-grey"></div>
                {timeline.items.map((item, index) => (
                    <TimelineCard
                        key={item.id}
                        title={item.title}
                        description={item.description.replace(
                            '{experience}',
                            experience,
                        )}
                        index={index}
                        url={item.url}
                    />
                ))}
            </div>
        </CommonSectionWrapper>
    );
};

export default TimelineSection;
