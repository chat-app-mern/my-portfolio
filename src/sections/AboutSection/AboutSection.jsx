import { useState } from 'react';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import { useSiteData } from 'components/context/SiteDataContext';
import useExperience from 'components/utils/useExperience';

const AboutSection = () => {
    const siteData = useSiteData();
    const experience = useExperience();
    const { about } = siteData;
    const [activeTabId, setActiveTabId] = useState(about.tabs[0].id);

    const activeTab =
        about.tabs.find((tab) => tab.id === activeTabId) || about.tabs[0];

    return (
        <CommonSectionWrapper
            eyebrow={about.eyebrow}
            description={about.description}
            title={about.title}
            sectionId="about"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Bio narrative */}
                <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                    {about.paragraphs.map((paragraph) => (
                        <div
                            key={paragraph}
                            className="surface-card p-4 sm:p-6 border-l-4 border-l-primary"
                        >
                            <p className="text-lightGrey text-sm sm:text-base lg:text-lg font-medium leading-relaxed">
                                {paragraph.replace('{experience}', experience)}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Interactive Focus & Credentials Tabs */}
                <div className="lg:col-span-5 surface-card p-4 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary pb-3">
                        Interactive Overview
                    </p>
                    <div
                        className="flex flex-wrap gap-2 pb-5 border-b border-white/[0.08]"
                        role="tablist"
                        aria-label="Engineering focus areas"
                    >
                        {about.tabs.map((tab) => {
                            const isActive = tab.id === activeTab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveTabId(tab.id)}
                                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                                        isActive
                                            ? 'bg-primary text-white shadow-[0_4px_16px_rgba(255,60,60,0.35)]'
                                            : 'bg-black/60 text-grey border border-white/10 hover:text-white hover:border-white/25'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="pt-5 space-y-3" role="tabpanel">
                        {activeTab.items.map((item) => (
                            <div
                                key={item.name}
                                className="p-4 rounded-xl bg-black/50 border border-white/[0.06] hover:border-primary/40 transition-colors"
                            >
                                <h3 className="text-white font-bold text-sm sm:text-base">
                                    {item.name}
                                </h3>
                                <p className="text-grey text-xs sm:text-sm mt-1 leading-relaxed">
                                    {item.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </CommonSectionWrapper>
    );
};

export default AboutSection;
