import {
    CsvListField,
    FieldInput,
    FieldTextArea,
    SectionCard,
} from 'components/components/AdminCms/AdminFormPrimitives';

export function SiteLinksEditor({ data, updateSection }) {
    const { site, links, socialLinks, navigation } = data;

    return (
        <div className="space-y-6">
            <SectionCard
                title="Site Identity & Core Details"
                description="Global brand, role, location, and experience counter settings."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FieldInput
                        label="Full Name"
                        value={site.name}
                        onChange={(v) =>
                            updateSection('site', { ...site, name: v })
                        }
                    />
                    <FieldInput
                        label="Role Title"
                        value={site.role}
                        onChange={(v) =>
                            updateSection('site', { ...site, role: v })
                        }
                    />
                    <FieldInput
                        label="Brand Initials"
                        value={site.brandInitials}
                        onChange={(v) =>
                            updateSection('site', { ...site, brandInitials: v })
                        }
                    />
                    <FieldInput
                        label="Site Name (SEO)"
                        value={site.siteName}
                        onChange={(v) =>
                            updateSection('site', { ...site, siteName: v })
                        }
                    />
                    <FieldInput
                        label="Base URL"
                        value={site.baseUrl}
                        onChange={(v) =>
                            updateSection('site', { ...site, baseUrl: v })
                        }
                    />
                    <FieldInput
                        label="Contact Email"
                        value={site.email}
                        onChange={(v) =>
                            updateSection('site', { ...site, email: v })
                        }
                    />
                    <FieldInput
                        label="Availability Badge"
                        value={site.availability}
                        onChange={(v) =>
                            updateSection('site', { ...site, availability: v })
                        }
                    />
                    <FieldInput
                        label="Experience Start Date (YYYY-MM-DD)"
                        value={site.experienceStartDate}
                        onChange={(v) =>
                            updateSection('site', {
                                ...site,
                                experienceStartDate: v,
                            })
                        }
                    />
                    <FieldInput
                        label="Default Experience Fallback"
                        value={site.defaultExperience}
                        onChange={(v) =>
                            updateSection('site', {
                                ...site,
                                defaultExperience: v,
                            })
                        }
                    />
                    <FieldInput
                        label="City / Locality"
                        value={site.location?.locality}
                        onChange={(v) =>
                            updateSection('site', {
                                ...site,
                                location: { ...site.location, locality: v },
                            })
                        }
                    />
                </div>
                <FieldInput
                    label="Headline"
                    value={site.headline}
                    onChange={(v) =>
                        updateSection('site', { ...site, headline: v })
                    }
                />
                <FieldTextArea
                    label="Footer Tagline"
                    value={site.tagline}
                    rows={2}
                    onChange={(v) =>
                        updateSection('site', { ...site, tagline: v })
                    }
                />
            </SectionCard>

            <SectionCard
                title="Profile URLs & Social Buttons"
                description="External profile links used in schemas, banner, and footer."
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(links).map(([key, url]) => (
                        <FieldInput
                            key={key}
                            label={`${key} URL`}
                            value={url}
                            onChange={(v) =>
                                updateSection('links', { ...links, [key]: v })
                            }
                        />
                    ))}
                </div>

                <div className="space-y-3 pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">
                        Social Icon Buttons
                    </p>
                    {socialLinks.map((social, idx) => (
                        <div
                            key={social.key}
                            className="grid grid-cols-1 md:grid-cols-4 gap-3 p-3.5 rounded-xl bg-black/40 border border-white/[0.06]"
                        >
                            <FieldInput
                                label="Label"
                                value={social.shortLabel}
                                onChange={(v) => {
                                    const next = [...socialLinks];
                                    next[idx] = { ...social, shortLabel: v };
                                    updateSection('socialLinks', next);
                                }}
                            />
                            <FieldInput
                                label="ARIA Label"
                                value={social.label}
                                onChange={(v) => {
                                    const next = [...socialLinks];
                                    next[idx] = { ...social, label: v };
                                    updateSection('socialLinks', next);
                                }}
                            />
                            <FieldInput
                                label="Href"
                                value={social.href}
                                onChange={(v) => {
                                    const next = [...socialLinks];
                                    next[idx] = { ...social, href: v };
                                    updateSection('socialLinks', next);
                                }}
                            />
                            <FieldInput
                                label="Icon Path"
                                value={social.icon}
                                onChange={(v) => {
                                    const next = [...socialLinks];
                                    next[idx] = { ...social, icon: v };
                                    updateSection('socialLinks', next);
                                }}
                            />
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard
                title="Navigation Links"
                description="Header and footer navigation links."
            >
                <div className="space-y-3">
                    {navigation.map((item, idx) => (
                        <div
                            key={item.sectionId}
                            className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 rounded-xl bg-black/40 border border-white/[0.06]"
                        >
                            <FieldInput
                                label="Label"
                                value={item.label}
                                onChange={(v) => {
                                    const next = [...navigation];
                                    next[idx] = { ...item, label: v };
                                    updateSection('navigation', next);
                                }}
                            />
                            <FieldInput
                                label="Href"
                                value={item.href}
                                onChange={(v) => {
                                    const next = [...navigation];
                                    next[idx] = { ...item, href: v };
                                    updateSection('navigation', next);
                                }}
                            />
                            <FieldInput
                                label="Section ID"
                                value={item.sectionId}
                                onChange={(v) => {
                                    const next = [...navigation];
                                    next[idx] = { ...item, sectionId: v };
                                    updateSection('navigation', next);
                                }}
                            />
                        </div>
                    ))}
                </div>
            </SectionCard>
        </div>
    );
}

export function BannerEditor({ data, updateSection }) {
    const { banner } = data;

    return (
        <SectionCard
            title="Hero / Banner Section"
            description="Edit hero intro, CTAs, portrait image, floating badges, and highlight stats."
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FieldInput
                    label="Greeting"
                    value={banner.greeting}
                    onChange={(v) =>
                        updateSection('banner', { ...banner, greeting: v })
                    }
                />
                <FieldInput
                    label="Name"
                    value={banner.name}
                    onChange={(v) =>
                        updateSection('banner', { ...banner, name: v })
                    }
                />
                <FieldInput
                    label="Role Heading"
                    value={banner.role}
                    onChange={(v) =>
                        updateSection('banner', { ...banner, role: v })
                    }
                />
                <FieldInput
                    label="Hero Image Path"
                    value={banner.image}
                    onChange={(v) =>
                        updateSection('banner', { ...banner, image: v })
                    }
                />
                <FieldInput
                    label="Primary CTA Text"
                    value={banner.ctaText}
                    onChange={(v) =>
                        updateSection('banner', { ...banner, ctaText: v })
                    }
                />
                <FieldInput
                    label="Primary CTA Href"
                    value={banner.ctaHref}
                    onChange={(v) =>
                        updateSection('banner', { ...banner, ctaHref: v })
                    }
                />
                <FieldInput
                    label="Secondary CTA Text"
                    value={banner.secondaryCtaText}
                    onChange={(v) =>
                        updateSection('banner', {
                            ...banner,
                            secondaryCtaText: v,
                        })
                    }
                />
                <FieldInput
                    label="Secondary CTA Href"
                    value={banner.secondaryCtaHref}
                    onChange={(v) =>
                        updateSection('banner', {
                            ...banner,
                            secondaryCtaHref: v,
                        })
                    }
                />
            </div>

            <FieldTextArea
                label="Hero Summary"
                value={banner.summary}
                rows={3}
                onChange={(v) =>
                    updateSection('banner', { ...banner, summary: v })
                }
            />

            <CsvListField
                label="Tech Badges Under Portrait"
                items={banner.floatingBadges}
                onChange={(next) =>
                    updateSection('banner', { ...banner, floatingBadges: next })
                }
            />

            <div className="space-y-3 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Hero Stat Cards
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {banner.highlights.map((stat, idx) => (
                        <div
                            key={stat.id}
                            className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-3"
                        >
                            <FieldInput
                                label="Value"
                                value={stat.value}
                                hint="Supports {experience}"
                                onChange={(v) => {
                                    const next = [...banner.highlights];
                                    next[idx] = { ...stat, value: v };
                                    updateSection('banner', {
                                        ...banner,
                                        highlights: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Label"
                                value={stat.label}
                                onChange={(v) => {
                                    const next = [...banner.highlights];
                                    next[idx] = { ...stat, label: v };
                                    updateSection('banner', {
                                        ...banner,
                                        highlights: next,
                                    });
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </SectionCard>
    );
}

export function AboutEditor({ data, updateSection }) {
    const { about } = data;

    return (
        <div className="space-y-6">
            <SectionCard
                title="About Bio & Paragraphs"
                description="Use {experience} to inject calculated years dynamically."
                action={
                    <button
                        type="button"
                        onClick={() =>
                            updateSection('about', {
                                ...about,
                                paragraphs: [...about.paragraphs, ''],
                            })
                        }
                        className="px-3.5 py-2 rounded-xl bg-primary/15 border border-primary/40 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors cursor-pointer"
                    >
                        + Add Paragraph
                    </button>
                }
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FieldInput
                        label="Eyebrow"
                        value={about.eyebrow}
                        onChange={(v) =>
                            updateSection('about', { ...about, eyebrow: v })
                        }
                    />
                    <FieldInput
                        label="Title"
                        value={about.title}
                        onChange={(v) =>
                            updateSection('about', { ...about, title: v })
                        }
                    />
                    <FieldInput
                        label="Subtitle"
                        value={about.description}
                        onChange={(v) =>
                            updateSection('about', { ...about, description: v })
                        }
                    />
                </div>

                <div className="space-y-4">
                    {about.paragraphs.map((para, idx) => (
                        <div
                            key={`para-${idx + 1}`}
                            className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-2"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-primary">
                                    Paragraph {idx + 1}
                                </span>
                                {about.paragraphs.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateSection('about', {
                                                ...about,
                                                paragraphs:
                                                    about.paragraphs.filter(
                                                        (_, i) => i !== idx,
                                                    ),
                                            })
                                        }
                                        className="text-xs font-bold text-red-400 hover:underline cursor-pointer"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                            <FieldTextArea
                                label="Content"
                                rows={3}
                                value={para}
                                onChange={(v) => {
                                    const next = [...about.paragraphs];
                                    next[idx] = v;
                                    updateSection('about', {
                                        ...about,
                                        paragraphs: next,
                                    });
                                }}
                            />
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard
                title="Interactive Overview Tabs"
                description="Tabbed engineering focus areas displayed alongside the About bio."
            >
                <div className="space-y-5">
                    {about.tabs.map((tab, tIdx) => (
                        <div
                            key={tab.id}
                            className="p-4 rounded-xl bg-black/40 border border-white/[0.06] space-y-4"
                        >
                            <FieldInput
                                label={`Tab ${tIdx + 1} Label`}
                                value={tab.label}
                                onChange={(v) => {
                                    const nextTabs = [...about.tabs];
                                    nextTabs[tIdx] = { ...tab, label: v };
                                    updateSection('about', {
                                        ...about,
                                        tabs: nextTabs,
                                    });
                                }}
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {tab.items.map((item, iIdx) => (
                                    <div
                                        key={`${tab.id}-${iIdx + 1}`}
                                        className="p-3 rounded-xl bg-[#111111] border border-white/[0.05] space-y-2.5"
                                    >
                                        <FieldInput
                                            label="Heading"
                                            value={item.name}
                                            onChange={(v) => {
                                                const nextTabs = [...about.tabs];
                                                const nextItems = [...tab.items];
                                                nextItems[iIdx] = {
                                                    ...item,
                                                    name: v,
                                                };
                                                nextTabs[tIdx] = {
                                                    ...tab,
                                                    items: nextItems,
                                                };
                                                updateSection('about', {
                                                    ...about,
                                                    tabs: nextTabs,
                                                });
                                            }}
                                        />
                                        <FieldTextArea
                                            label="Detail"
                                            rows={2}
                                            value={item.detail}
                                            onChange={(v) => {
                                                const nextTabs = [...about.tabs];
                                                const nextItems = [...tab.items];
                                                nextItems[iIdx] = {
                                                    ...item,
                                                    detail: v,
                                                };
                                                nextTabs[tIdx] = {
                                                    ...tab,
                                                    items: nextItems,
                                                };
                                                updateSection('about', {
                                                    ...about,
                                                    tabs: nextTabs,
                                                });
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </div>
    );
}

export function SkillsEditor({ data, updateSection }) {
    const { skills } = data;

    return (
        <SectionCard
            title="Skills & Tech Stack"
            description="Manage skill categories, names, and SVG/PNG icon paths."
            action={
                <button
                    type="button"
                    onClick={() =>
                        updateSection('skills', {
                            ...skills,
                            categories: [
                                ...skills.categories,
                                { category: 'New Category', skills: [] },
                            ],
                        })
                    }
                    className="px-3.5 py-2 rounded-xl bg-primary/15 border border-primary/40 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors cursor-pointer"
                >
                    + Add Category
                </button>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FieldInput
                    label="Eyebrow"
                    value={skills.eyebrow}
                    onChange={(v) =>
                        updateSection('skills', { ...skills, eyebrow: v })
                    }
                />
                <FieldInput
                    label="Title"
                    value={skills.title}
                    onChange={(v) =>
                        updateSection('skills', { ...skills, title: v })
                    }
                />
                <FieldInput
                    label="Description"
                    value={skills.description}
                    onChange={(v) =>
                        updateSection('skills', { ...skills, description: v })
                    }
                />
            </div>

            <div className="space-y-5">
                {skills.categories.map((group, gIdx) => (
                    <div
                        key={`cat-${gIdx + 1}`}
                        className="p-4 rounded-xl bg-black/40 border border-white/[0.08] space-y-4"
                    >
                        <div className="flex flex-wrap items-end justify-between gap-3">
                            <div className="flex-1 min-w-[220px]">
                                <FieldInput
                                    label={`Category ${gIdx + 1}`}
                                    value={group.category}
                                    onChange={(v) => {
                                        const next = [...skills.categories];
                                        next[gIdx] = { ...group, category: v };
                                        updateSection('skills', {
                                            ...skills,
                                            categories: next,
                                        });
                                    }}
                                />
                            </div>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = [...skills.categories];
                                        next[gIdx] = {
                                            ...group,
                                            skills: [
                                                ...group.skills,
                                                {
                                                    name: 'New Skill',
                                                    image: '/images/react.png',
                                                },
                                            ],
                                        };
                                        updateSection('skills', {
                                            ...skills,
                                            categories: next,
                                        });
                                    }}
                                    className="px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-white hover:border-primary cursor-pointer"
                                >
                                    + Add Skill
                                </button>
                                {skills.categories.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateSection('skills', {
                                                ...skills,
                                                categories:
                                                    skills.categories.filter(
                                                        (_, i) => i !== gIdx,
                                                    ),
                                            })
                                        }
                                        className="px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-400 hover:bg-red-500 hover:text-white cursor-pointer"
                                    >
                                        Delete Category
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {group.skills.map((skill, sIdx) => (
                                <div
                                    key={`skill-${gIdx + 1}-${sIdx + 1}`}
                                    className="p-3 rounded-xl bg-[#111111] border border-white/[0.06] flex flex-col min-[480px]:flex-row min-[480px]:items-end gap-3"
                                >
                                    <div className="flex-1 grid grid-cols-1 min-[480px]:grid-cols-2 gap-2.5">
                                        <FieldInput
                                            label="Skill Name"
                                            value={skill.name}
                                            onChange={(v) => {
                                                const nextCats = [
                                                    ...skills.categories,
                                                ];
                                                const nextSkills = [
                                                    ...group.skills,
                                                ];
                                                nextSkills[sIdx] = {
                                                    ...skill,
                                                    name: v,
                                                };
                                                nextCats[gIdx] = {
                                                    ...group,
                                                    skills: nextSkills,
                                                };
                                                updateSection('skills', {
                                                    ...skills,
                                                    categories: nextCats,
                                                });
                                            }}
                                        />
                                        <FieldInput
                                            label="Image Path"
                                            value={skill.image}
                                            onChange={(v) => {
                                                const nextCats = [
                                                    ...skills.categories,
                                                ];
                                                const nextSkills = [
                                                    ...group.skills,
                                                ];
                                                nextSkills[sIdx] = {
                                                    ...skill,
                                                    image: v,
                                                };
                                                nextCats[gIdx] = {
                                                    ...group,
                                                    skills: nextSkills,
                                                };
                                                updateSection('skills', {
                                                    ...skills,
                                                    categories: nextCats,
                                                });
                                            }}
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const nextCats = [
                                                ...skills.categories,
                                            ];
                                            nextCats[gIdx] = {
                                                ...group,
                                                skills: group.skills.filter(
                                                    (_, i) => i !== sIdx,
                                                ),
                                            };
                                            updateSection('skills', {
                                                ...skills,
                                                categories: nextCats,
                                            });
                                        }}
                                        className="px-2.5 py-2.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white text-xs font-bold cursor-pointer"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </SectionCard>
    );
}

export function TimelineEditor({ data, updateSection }) {
    const { timeline } = data;

    const addItem = () => {
        const nextId =
            Math.max(0, ...timeline.items.map((item) => Number(item.id) || 0)) +
            1;
        updateSection('timeline', {
            ...timeline,
            items: [
                ...timeline.items,
                {
                    id: nextId,
                    type: 'experience',
                    badge: 'Work Experience',
                    period: '2026',
                    role: 'Role Title',
                    title: 'Organization Name',
                    description: 'Summary description',
                    bullets: [],
                    url: 'https://example.com',
                },
            ],
        });
    };

    return (
        <SectionCard
            title="Timeline / Journey"
            description="Experience and education milestones shown in My Journey."
            action={
                <button
                    type="button"
                    onClick={addItem}
                    className="px-3.5 py-2 rounded-xl bg-primary/15 border border-primary/40 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors cursor-pointer"
                >
                    + Add Milestone
                </button>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FieldInput
                    label="Eyebrow"
                    value={timeline.eyebrow}
                    onChange={(v) =>
                        updateSection('timeline', { ...timeline, eyebrow: v })
                    }
                />
                <FieldInput
                    label="Title"
                    value={timeline.title}
                    onChange={(v) =>
                        updateSection('timeline', { ...timeline, title: v })
                    }
                />
                <FieldInput
                    label="Description"
                    value={timeline.description}
                    onChange={(v) =>
                        updateSection('timeline', {
                            ...timeline,
                            description: v,
                        })
                    }
                />
            </div>

            <div className="space-y-4">
                {timeline.items.map((item, idx) => (
                    <div
                        key={item.id}
                        className="p-4 rounded-xl bg-black/40 border border-white/[0.08] space-y-3"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-primary">
                                Entry #{item.id} — {item.title}
                            </span>
                            {timeline.items.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateSection('timeline', {
                                            ...timeline,
                                            items: timeline.items.filter(
                                                (_, i) => i !== idx,
                                            ),
                                        })
                                    }
                                    className="text-xs font-bold text-red-400 hover:underline cursor-pointer"
                                >
                                    Remove
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <FieldInput
                                label="Organization / School"
                                value={item.title}
                                onChange={(v) => {
                                    const next = [...timeline.items];
                                    next[idx] = { ...item, title: v };
                                    updateSection('timeline', {
                                        ...timeline,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Role / Degree"
                                value={item.role}
                                onChange={(v) => {
                                    const next = [...timeline.items];
                                    next[idx] = { ...item, role: v };
                                    updateSection('timeline', {
                                        ...timeline,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Period"
                                value={item.period}
                                onChange={(v) => {
                                    const next = [...timeline.items];
                                    next[idx] = { ...item, period: v };
                                    updateSection('timeline', {
                                        ...timeline,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Type (experience | education)"
                                value={item.type}
                                onChange={(v) => {
                                    const next = [...timeline.items];
                                    next[idx] = { ...item, type: v };
                                    updateSection('timeline', {
                                        ...timeline,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Badge"
                                value={item.badge}
                                onChange={(v) => {
                                    const next = [...timeline.items];
                                    next[idx] = { ...item, badge: v };
                                    updateSection('timeline', {
                                        ...timeline,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Website URL"
                                value={item.url}
                                onChange={(v) => {
                                    const next = [...timeline.items];
                                    next[idx] = { ...item, url: v };
                                    updateSection('timeline', {
                                        ...timeline,
                                        items: next,
                                    });
                                }}
                            />
                        </div>

                        <FieldTextArea
                            label="Description"
                            rows={2}
                            value={item.description}
                            onChange={(v) => {
                                const next = [...timeline.items];
                                next[idx] = { ...item, description: v };
                                updateSection('timeline', {
                                    ...timeline,
                                    items: next,
                                });
                            }}
                        />

                        <FieldTextArea
                            label="Bullet Highlights (one per line)"
                            rows={4}
                            value={(item.bullets || []).join('\n')}
                            onChange={(v) => {
                                const next = [...timeline.items];
                                next[idx] = {
                                    ...item,
                                    bullets: v
                                        .split('\n')
                                        .map((s) => s.trim())
                                        .filter(Boolean),
                                };
                                updateSection('timeline', {
                                    ...timeline,
                                    items: next,
                                });
                            }}
                        />
                    </div>
                ))}
            </div>
        </SectionCard>
    );
}

export function ProjectsEditor({ data, updateSection }) {
    const { projects } = data;

    const addProject = () => {
        updateSection('projects', {
            ...projects,
            items: [
                ...projects.items,
                {
                    title: 'New Project',
                    schemaName: 'New Project',
                    tech: 'Next.js',
                    category: 'Next.js',
                    image: '/images/freshly-image.png',
                    link: 'https://github.com/maurya22010',
                    description: 'Project summary',
                    schemaDescription: 'Project schema summary',
                    programmingLanguage: ['JavaScript', 'React'],
                },
            ],
        });
    };

    return (
        <SectionCard
            title="Projects"
            description="Portfolio project cards, preview details, and SoftwareSourceCode schema fields."
            action={
                <button
                    type="button"
                    onClick={addProject}
                    className="px-3.5 py-2 rounded-xl bg-primary/15 border border-primary/40 text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors cursor-pointer"
                >
                    + Add Project
                </button>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FieldInput
                    label="Eyebrow"
                    value={projects.eyebrow}
                    onChange={(v) =>
                        updateSection('projects', { ...projects, eyebrow: v })
                    }
                />
                <FieldInput
                    label="Title"
                    value={projects.title}
                    onChange={(v) =>
                        updateSection('projects', { ...projects, title: v })
                    }
                />
                <FieldInput
                    label="Description"
                    value={projects.description}
                    onChange={(v) =>
                        updateSection('projects', {
                            ...projects,
                            description: v,
                        })
                    }
                />
            </div>

            <div className="space-y-4">
                {projects.items.map((project, idx) => (
                    <div
                        key={`project-${idx + 1}`}
                        className="p-4 rounded-xl bg-black/40 border border-white/[0.08] space-y-3"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-primary">
                                Project {idx + 1}: {project.title}
                            </span>
                            {projects.items.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        updateSection('projects', {
                                            ...projects,
                                            items: projects.items.filter(
                                                (_, i) => i !== idx,
                                            ),
                                        })
                                    }
                                    className="text-xs font-bold text-red-400 hover:underline cursor-pointer"
                                >
                                    Remove
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <FieldInput
                                label="Title"
                                value={project.title}
                                onChange={(v) => {
                                    const next = [...projects.items];
                                    next[idx] = { ...project, title: v };
                                    updateSection('projects', {
                                        ...projects,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Tech Badge"
                                value={project.tech}
                                onChange={(v) => {
                                    const next = [...projects.items];
                                    next[idx] = { ...project, tech: v };
                                    updateSection('projects', {
                                        ...projects,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Filter Category"
                                value={project.category}
                                onChange={(v) => {
                                    const next = [...projects.items];
                                    next[idx] = { ...project, category: v };
                                    updateSection('projects', {
                                        ...projects,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Image Path"
                                value={project.image}
                                onChange={(v) => {
                                    const next = [...projects.items];
                                    next[idx] = { ...project, image: v };
                                    updateSection('projects', {
                                        ...projects,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="GitHub / Live URL"
                                value={project.link}
                                onChange={(v) => {
                                    const next = [...projects.items];
                                    next[idx] = { ...project, link: v };
                                    updateSection('projects', {
                                        ...projects,
                                        items: next,
                                    });
                                }}
                            />
                            <FieldInput
                                label="Schema Name"
                                value={project.schemaName}
                                onChange={(v) => {
                                    const next = [...projects.items];
                                    next[idx] = { ...project, schemaName: v };
                                    updateSection('projects', {
                                        ...projects,
                                        items: next,
                                    });
                                }}
                            />
                        </div>

                        <CsvListField
                            label="Tech Stack Tags"
                            items={project.programmingLanguage}
                            onChange={(nextLangs) => {
                                const next = [...projects.items];
                                next[idx] = {
                                    ...project,
                                    programmingLanguage: nextLangs,
                                };
                                updateSection('projects', {
                                    ...projects,
                                    items: next,
                                });
                            }}
                        />

                        <FieldTextArea
                            label="Description"
                            rows={2}
                            value={project.description}
                            onChange={(v) => {
                                const next = [...projects.items];
                                next[idx] = { ...project, description: v };
                                updateSection('projects', {
                                    ...projects,
                                    items: next,
                                });
                            }}
                        />
                    </div>
                ))}
            </div>
        </SectionCard>
    );
}

export function PagesSeoEditor({ data, updateSection }) {
    const { pages, seo } = data;
    const pageKeys = ['home', 'contact', 'thankYou', 'notFound', 'serverError'];

    return (
        <div className="space-y-6">
            <SectionCard
                title="Structured Data (JSON-LD Person SEO)"
                description="Controls Person schema knowledge graph and credentials."
            >
                <FieldTextArea
                    label="Person Schema Description"
                    rows={2}
                    value={seo.personDescription}
                    onChange={(v) =>
                        updateSection('seo', { ...seo, personDescription: v })
                    }
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FieldInput
                        label="Employer Name"
                        value={seo.worksFor?.name}
                        onChange={(v) =>
                            updateSection('seo', {
                                ...seo,
                                worksFor: { ...seo.worksFor, name: v },
                            })
                        }
                    />
                    <FieldInput
                        label="Employer URL"
                        value={seo.worksFor?.url}
                        onChange={(v) =>
                            updateSection('seo', {
                                ...seo,
                                worksFor: { ...seo.worksFor, url: v },
                            })
                        }
                    />
                </div>
                <CsvListField
                    label="Schema knowsAbout Topics"
                    items={seo.knowsAbout}
                    onChange={(next) =>
                        updateSection('seo', { ...seo, knowsAbout: next })
                    }
                />
            </SectionCard>

            <SectionCard
                title="Page Copy, Meta Tags & Open Graph"
                description="Title, meta description, keywords, and Open Graph tags per page."
            >
                <div className="space-y-5">
                    {pageKeys.map((pageKey) => {
                        const pageObj = pages[pageKey];
                        if (!pageObj) return null;

                        const updatePage = (nextPage) =>
                            updateSection('pages', {
                                ...pages,
                                [pageKey]: nextPage,
                            });

                        return (
                            <div
                                key={pageKey}
                                className="p-4 rounded-xl bg-black/40 border border-white/[0.08] space-y-3"
                            >
                                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                                    Page: {pageKey}
                                </p>

                                {'title' in pageObj && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <FieldInput
                                            label="Page Heading"
                                            value={pageObj.title}
                                            onChange={(v) =>
                                                updatePage({
                                                    ...pageObj,
                                                    title: v,
                                                })
                                            }
                                        />
                                        <FieldInput
                                            label="Page Subtitle / Description"
                                            value={pageObj.description}
                                            onChange={(v) =>
                                                updatePage({
                                                    ...pageObj,
                                                    description: v,
                                                })
                                            }
                                        />
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <FieldInput
                                        label="SEO <title>"
                                        value={pageObj.meta?.title}
                                        onChange={(v) =>
                                            updatePage({
                                                ...pageObj,
                                                meta: {
                                                    ...pageObj.meta,
                                                    title: v,
                                                },
                                            })
                                        }
                                    />
                                    <FieldInput
                                        label="OG Title"
                                        value={pageObj.meta?.og?.title}
                                        onChange={(v) =>
                                            updatePage({
                                                ...pageObj,
                                                meta: {
                                                    ...pageObj.meta,
                                                    og: {
                                                        ...pageObj.meta?.og,
                                                        title: v,
                                                    },
                                                },
                                            })
                                        }
                                    />
                                </div>

                                <FieldTextArea
                                    label="Meta Description"
                                    rows={2}
                                    value={pageObj.meta?.description}
                                    onChange={(v) =>
                                        updatePage({
                                            ...pageObj,
                                            meta: {
                                                ...pageObj.meta,
                                                description: v,
                                            },
                                        })
                                    }
                                />
                                <FieldTextArea
                                    label="Meta Keywords"
                                    rows={2}
                                    value={pageObj.meta?.keywords}
                                    onChange={(v) =>
                                        updatePage({
                                            ...pageObj,
                                            meta: {
                                                ...pageObj.meta,
                                                keywords: v,
                                            },
                                        })
                                    }
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <FieldInput
                                        label="OG Description"
                                        value={pageObj.meta?.og?.description}
                                        onChange={(v) =>
                                            updatePage({
                                                ...pageObj,
                                                meta: {
                                                    ...pageObj.meta,
                                                    og: {
                                                        ...pageObj.meta?.og,
                                                        description: v,
                                                    },
                                                },
                                            })
                                        }
                                    />
                                    <FieldInput
                                        label="OG Image Path"
                                        value={pageObj.meta?.og?.image}
                                        onChange={(v) =>
                                            updatePage({
                                                ...pageObj,
                                                meta: {
                                                    ...pageObj.meta,
                                                    og: {
                                                        ...pageObj.meta?.og,
                                                        image: v,
                                                    },
                                                },
                                            })
                                        }
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </SectionCard>
        </div>
    );
}
