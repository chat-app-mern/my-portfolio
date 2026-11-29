import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import ProjectCard from 'components/components/ProjectCard/ProjectCard';
import siteData from 'components/data/siteData.json';

const ProjectsSection = () => {
    const { projects } = siteData;

    return (
        <CommonSectionWrapper
            title={projects.title}
            description={projects.description}
            sectionId={'projects'}
        >
            <div className="flex flex-wrap -mx-4 gap-y-6">
                {projects.items.map((project) => (
                    <ProjectCard
                        key={project.link || project.title}
                        project={project}
                    />
                ))}
            </div>
        </CommonSectionWrapper>
    );
};

export default ProjectsSection;
