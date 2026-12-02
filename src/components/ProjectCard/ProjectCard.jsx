import Image from 'next/image';
import Link from 'next/link';

const ProjectCard = ({ project, onPreview }) => {
    return (
        <div className="px-3 sm:px-4 w-full md:w-6/12 lg:w-4/12">
            <article className="surface-card-hover flex flex-col h-full overflow-hidden group">
                <button
                    type="button"
                    onClick={() => onPreview(project)}
                    aria-label={`Preview ${project.title}`}
                    className="relative aspect-[16/11] w-full overflow-hidden bg-black cursor-pointer text-left"
                >
                    <Image
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        src={project.image}
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        alt={project.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 text-xs font-bold text-primary">
                        {project.tech}
                    </span>
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-black/75 backdrop-blur-sm border border-white/15 text-xs font-semibold text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                        Quick Preview
                    </span>
                </button>

                <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 flex-1">
                    <div>
                        <h3 className="text-white font-bold text-xl group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>
                        {project.description && (
                            <p className="text-grey text-sm sm:text-base leading-relaxed mt-2.5">
                                {project.description}
                            </p>
                        )}
                    </div>

                    <div className="space-y-4">
                        {Array.isArray(project.programmingLanguage) && (
                            <div className="flex flex-wrap gap-1.5">
                                {project.programmingLanguage.map((lang) => (
                                    <span
                                        key={lang}
                                        className="px-2.5 py-1 rounded-md bg-black/60 border border-white/10 text-xs font-semibold text-lightGrey"
                                    >
                                        {lang}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/[0.08]">
                            <button
                                type="button"
                                onClick={() => onPreview(project)}
                                className="text-sm font-bold text-lightGrey hover:text-white transition-colors cursor-pointer"
                            >
                                Details
                            </button>
                            <Link
                                target="_blank"
                                href={project.link}
                                className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                            >
                                <span>View GitHub</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <title>Open GitHub repository</title>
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
            </article>
        </div>
    );
};

export default ProjectCard;
