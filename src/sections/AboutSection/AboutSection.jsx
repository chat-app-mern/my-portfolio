import { useEffect, useState } from 'react';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import calculateExperience from 'components/utils/calculateExperience';

const AboutSection = () => {
    const [experience, setExperience] = useState('2+');

    useEffect(() => {
        setExperience(calculateExperience('2024-05-06'));
    }, []);
    return (
        <CommonSectionWrapper
            description="React.js, Next.js & TypeScript | Scalable Web Applications"
            title={'About Me'}
            sectionId="about"
        >
            <div className="mx-auto max-w-4xl px-4">
                <div className="w-full text-center" data-aos="fade-up" data-aos-delay="400">
                    <p
                        className="text-grey text-lg md:text-xl font-medium pb-5 leading-relaxed"
                        data-aos="fade-up"
                        data-aos-delay="450"
                    >
                        I&apos;m a Frontend Engineer based in Ahmedabad, India, with {experience} years of experience building responsive web applications with React.js, Next.js, and TypeScript. I&apos;ve worked on public-facing websites, user dashboards, and admin tools with a focus on performance, usability, and code quality.
                    </p>
                    <p
                        className="text-grey text-lg md:text-xl font-medium pb-5 leading-relaxed"
                        data-aos="fade-up"
                        data-aos-delay="550"
                    >
                        My work includes building reusable components, integrating REST APIs, and developing subscription checkout, booking flows, and analytics dashboards. I use Redux Toolkit and Context API for state management, TanStack Query for data fetching and caching, Tailwind CSS for responsive UIs, Stripe for payments, and Socket.IO for real-time features.
                    </p>
                    <p
                        className="text-grey text-lg md:text-xl font-medium pb-5 leading-relaxed"
                        data-aos="fade-up"
                        data-aos-delay="650"
                    >
                        With working knowledge of Node.js, Express.js, and MongoDB, I troubleshoot issues across the frontend and backend alongside QA and backend teams, and use AI-assisted tools to accelerate debugging before thoroughly reviewing and testing every change. I also hold a B.Tech in Information Technology from Charusat University (2024).
                    </p>
                </div>
            </div>
        </CommonSectionWrapper>
    );
};

export default AboutSection;
