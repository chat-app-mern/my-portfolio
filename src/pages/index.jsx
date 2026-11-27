import BannerSection from 'components/sections/BannerSection/BannerSection';
import AboutSection from 'components/sections/AboutSection/AboutSection';
import SkillsSection from 'components/sections/SkillsSection/SkillsSection';
import TimelineSection from 'components/sections/TimelineSection/TimelineSection';
import ProjectsSection from 'components/sections/ProjectsSection/ProjectsSection';
import CommonHead from 'components/components/CommonHead/CommonHead';

export default function HomePage() {
    const metaHome = {
        title: 'Maurya Soni | Frontend Engineer',
        description:
            'Frontend Engineer with 2+ years of experience building scalable, responsive web applications, dashboards, and admin tools with React.js, Next.js, TypeScript, and Tailwind CSS.',
        keywords:
            'Frontend Engineer, Frontend Developer, React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Microfrontends, Responsive Design, Node.js, Express.js, NestJS, MongoDB, MySQL, Elasticsearch, Mongoose, Sequelize, Redux Toolkit, TanStack Query, Portfolio, Maurya Soni',
        og: {
            title: 'Maurya Soni | Frontend Engineer — React.js, Next.js & TypeScript',
            description:
                'Explore the portfolio of Maurya Soni, a Frontend Engineer building scalable web applications, dashboards, and high-performance user interfaces.',
            image: '/images/maurya-main-hero-image.png',
        },
    };
    return (
        <>
            <CommonHead metaData={metaHome} />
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
