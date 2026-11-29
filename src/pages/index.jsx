import BannerSection from 'components/sections/BannerSection/BannerSection';
import AboutSection from 'components/sections/AboutSection/AboutSection';
import SkillsSection from 'components/sections/SkillsSection/SkillsSection';
import TimelineSection from 'components/sections/TimelineSection/TimelineSection';
import ProjectsSection from 'components/sections/ProjectsSection/ProjectsSection';
import CommonHead from 'components/components/CommonHead/CommonHead';
import siteData from 'components/data/siteData.json';

export default function HomePage() {
    return (
        <>
            <CommonHead metaData={siteData.pages.home.meta} />
            <BannerSection />
            <AboutSection />
            <SkillsSection />
            <TimelineSection />
            <ProjectsSection />
        </>
    );
}

export async function getStaticProps() {
    return {
        props: {},
        revalidate: 3600,
    };
}
