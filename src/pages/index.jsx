import BannerSection from 'components/sections/BannerSection/BannerSection';
import AboutSection from 'components/sections/AboutSection/AboutSection';
import SkillsSection from 'components/sections/SkillsSection/SkillsSection';
import TimelineSection from 'components/sections/TimelineSection/TimelineSection';
import ProjectsSection from 'components/sections/ProjectsSection/ProjectsSection';
import CommonHead from 'components/components/CommonHead/CommonHead';
import { useSiteData } from 'components/context/SiteDataContext';

export default function HomePage() {
    const siteData = useSiteData();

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
    const { readSiteDataFromDisk } = await import(
        'components/utils/siteDataServer'
    );
    return {
        props: {
            siteData: readSiteDataFromDisk(),
        },
        revalidate: 3600,
    };
}
