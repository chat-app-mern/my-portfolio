import Link from 'next/link';
import { useState } from 'react';

const TimelineCard = ({ item, index, experience }) => {
    const isOdd = index % 2 === 0;
    const [expanded, setExpanded] = useState(false);

    const hasBullets = Array.isArray(item.bullets) && item.bullets.length > 0;
    const visibleBullets = expanded
        ? item.bullets
        : item.bullets?.slice(0, 3);
    const roleText = (item.role || '').replace('{experience}', experience);
    const descriptionText = (item.description || '').replace(
        '{experience}',
        experience,
    );

    return (
        <div className="w-full relative">
            <div className="absolute left-[calc(50%-14px)] hidden xl:flex top-8 bg-black border-4 border-primary h-[28px] w-[28px] rounded-full items-center justify-center shadow-[0_0_20px_rgba(255,60,60,0.5)]">
                <span className="w-2 h-2 rounded-full bg-primary" />
            </div>

            <div
                className={`w-full xl:max-w-[540px] 2xl:max-w-[590px] surface-card-hover p-5 sm:p-6 md:p-8 ${
                    isOdd ? 'mr-auto' : 'ml-auto'
                }`}
            >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/30">
                        {item.badge}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-grey">
                        {item.period}
                    </span>
                </div>

                <div className="flex items-start justify-between gap-3 pb-2">
                    <Link
                        href={item.url}
                        target="_blank"
                        className="group inline-flex items-center gap-2 text-xl sm:text-2xl font-bold text-white hover:text-primary transition-colors"
                    >
                        <h3>{item.title}</h3>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="text-grey group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        >
                            <title>Open external link</title>
                            <path
                                d="M7 17L17 7M9 7H17V15"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </Link>
                </div>

                {roleText && (
                    <p className="text-sm sm:text-base font-bold text-primary pb-4">
                        {roleText}
                    </p>
                )}

                {hasBullets ? (
                    <div>
                        <ul className="space-y-2.5 text-sm sm:text-base text-lightGrey leading-relaxed">
                            {visibleBullets.map((bullet) => (
                                <li
                                    key={bullet}
                                    className="flex items-start gap-2.5"
                                >
                                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                    <span>{bullet}</span>
                                </li>
                            ))}
                        </ul>
                        {item.bullets.length > 3 && (
                            <button
                                type="button"
                                onClick={() => setExpanded((prev) => !prev)}
                                className="mt-4 text-xs sm:text-sm font-bold text-primary hover:underline cursor-pointer"
                            >
                                {expanded
                                    ? 'Show fewer highlights'
                                    : `Show all ${item.bullets.length} highlights`}
                            </button>
                        )}
                    </div>
                ) : (
                    <p className="text-sm sm:text-base text-grey font-medium leading-relaxed">
                        {descriptionText}
                    </p>
                )}
            </div>
        </div>
    );
};

export default TimelineCard;
