import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import ProjectCard from 'components/components/ProjectCard/ProjectCard';
import { useSiteData } from 'components/context/SiteDataContext';

const ProjectsSection = () => {
    const siteData = useSiteData();
    const { projects } = siteData;
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [activeProject, setActiveProject] = useState(null);

    const categories = [
        'All',
        ...Array.from(new Set(projects.items.map((item) => item.category))),
    ];

    const visibleProjects =
        selectedFilter === 'All'
            ? projects.items
            : projects.items.filter(
                  (project) => project.category === selectedFilter,
              );

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setActiveProject(null);
            }
        };
        if (activeProject) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeProject]);

    return (
        <CommonSectionWrapper
            eyebrow={projects.eyebrow}
            title={projects.title}
            description={projects.description}
            sectionId={'projects'}
        >
            <div className="flex flex-wrap justify-center gap-2.5 pb-10">
                {categories.map((category) => {
                    const isActive = selectedFilter === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedFilter(category)}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                                isActive
                                    ? 'bg-primary text-white shadow-[0_4px_20px_rgba(255,60,60,0.35)]'
                                    : 'bg-lightBlack border border-white/10 text-grey hover:text-white hover:border-white/25'
                            }`}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            <div className="flex flex-wrap -mx-3 sm:-mx-4 gap-y-6 justify-center">
                {visibleProjects.map((project) => (
                    <ProjectCard
                        key={project.link || project.title}
                        project={project}
                        onPreview={setActiveProject}
                    />
                ))}
            </div>

            {/* Project Detail Modal */}
            {activeProject && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-modal-title"
                >
                    <button
                        type="button"
                        aria-label="Close project details"
                        onClick={() => setActiveProject(null)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm w-full h-full cursor-default"
                    />
                    <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#161616] border border-white/15 rounded-3xl shadow-2xl">
                        <div className="relative aspect-[16/9] w-full bg-black">
                            <Image
                                src={activeProject.image}
                                alt={activeProject.title}
                                fill
                                className="object-cover object-center"
                            />
                            <button
                                type="button"
                                onClick={() => setActiveProject(null)}
                                aria-label="Close modal"
                                className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-black/75 border border-white/20 text-white hover:border-primary flex items-center justify-center cursor-pointer"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <title>Close modal</title>
                                    <path
                                        d="M18 6L6 18M6 6L18 18"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div className="p-6 sm:p-8 space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3
                                    id="project-modal-title"
                                    className="text-2xl sm:text-3xl font-black text-white"
                                >
                                    {activeProject.title}
                                </h3>
                                <span className="px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-xs font-bold text-primary">
                                    {activeProject.tech}
                                </span>
                            </div>

                            <p className="text-lightGrey text-base leading-relaxed">
                                {activeProject.description}
                            </p>

                            {Array.isArray(
                                activeProject.programmingLanguage,
                            ) && (
                                <div className="flex flex-wrap gap-2">
                                    {activeProject.programmingLanguage.map(
                                        (lang) => (
                                            <span
                                                key={lang}
                                                className="px-3 py-1 rounded-lg bg-black/60 border border-white/10 text-xs font-semibold text-lightGrey"
                                            >
                                                {lang}
                                            </span>
                                        ),
                                    )}
                                </div>
                            )}

                            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setActiveProject(null)}
                                    className="btn outline"
                                >
                                    Close
                                </button>
                                <Link
                                    href={activeProject.link}
                                    target="_blank"
                                    className="btn primary"
                                >
                                    <span>View Source on GitHub</span>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <title>Open GitHub</title>
                                        <path
                                            d="M7 17L17 7M9 7H17V15"
                                            stroke="currentColor"
                                            strokeWidth="2.2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </CommonSectionWrapper>
    );
};

export default ProjectsSection;
