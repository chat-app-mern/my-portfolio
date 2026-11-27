import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import SkillCard from 'components/components/SkillCard/SkillCard';

const SkillsSection = () => {
    const skillCategories = [
        {
            category: 'Languages',
            skills: [
                {
                    name: 'JavaScript (ES6+)',
                    image: '/images/js.png',
                },
                {
                    name: 'TypeScript',
                    image: '/images/typescript.svg',
                },
                {
                    name: 'HTML5',
                    image: '/images/html.png',
                },
                {
                    name: 'CSS3',
                    image: '/images/css.png',
                },
            ],
        },
        {
            category: 'Frontend',
            skills: [
                {
                    name: 'React.js',
                    image: '/images/react.png',
                },
                {
                    name: 'Next.js',
                    image: '/images/nextjs.svg',
                },
                {
                    name: 'Tailwind CSS',
                    image: '/images/tailwind-css.png',
                },
                {
                    name: 'Bootstrap',
                    image: '/images/bootstrap.svg',
                },
                {
                    name: 'Microfrontends',
                    image: '/images/microfrontends.svg',
                },
                {
                    name: 'Responsive Design',
                    image: '/images/responsive-design.svg',
                },
            ],
        },
        {
            category: 'Backend',
            skills: [
                {
                    name: 'Node.js',
                    image: '/images/node-js.png',
                },
                {
                    name: 'Express.js',
                    image: '/images/express.svg',
                },
                {
                    name: 'NestJS',
                    image: '/images/nestjs.svg',
                },
            ],
        },
        {
            category: 'Databases, Search & ORMs',
            skills: [
                {
                    name: 'MongoDB',
                    image: '/images/mongodb.svg',
                },
                {
                    name: 'MySQL',
                    image: '/images/mysql.svg',
                },
                {
                    name: 'Elasticsearch',
                    image: '/images/elasticsearch.svg',
                },
                {
                    name: 'Mongoose',
                    image: '/images/mongoose.svg',
                },
                {
                    name: 'Sequelize',
                    image: '/images/sequelize.svg',
                },
            ],
        },
    ];

    return (
        <CommonSectionWrapper
            title={'Skills'}
            description={
                'Languages, frontend frameworks, backend technologies, databases, and ORMs I work with.'
            }
            sectionId={'skills'}
        >
            <div className="flex flex-col gap-12">
                {skillCategories.map((group) => (
                    <div key={group.category}>
                        <h3
                            className="text-xl md:text-2xl font-bold text-lightGrey text-center pb-6"
                            data-aos="fade-up"
                            data-aos-delay="250"
                        >
                            {group.category}
                        </h3>
                        <div className="flex flex-wrap -mx-3 gap-y-6 justify-center">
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
