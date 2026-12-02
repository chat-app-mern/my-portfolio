import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import AdminLogin from 'components/components/AdminCms/AdminLogin';
import {
    AboutEditor,
    BannerEditor,
    PagesSeoEditor,
    ProjectsEditor,
    SiteLinksEditor,
    SkillsEditor,
    TimelineEditor,
} from 'components/components/AdminCms/AdminSectionEditors';
import { SectionCard } from 'components/components/AdminCms/AdminFormPrimitives';

const CMS_TABS = [
    { id: 'site', label: 'Site & Links' },
    { id: 'banner', label: 'Banner / Hero' },
    { id: 'about', label: 'About & Tabs' },
    { id: 'skills', label: 'Skills' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'projects', label: 'Projects' },
    { id: 'seo', label: 'Pages & SEO' },
    { id: 'raw', label: 'Raw JSON' },
];

export default function AdminPage({
    initialAuthenticated,
    initialUsername,
    initialSiteData,
}) {
    const [authenticated, setAuthenticated] = useState(initialAuthenticated);
    const [username, setUsername] = useState(initialUsername || '');
    const [savedData, setSavedData] = useState(initialSiteData);
    const [draftData, setDraftData] = useState(initialSiteData);
    const [activeTab, setActiveTab] = useState('site');
    const [rawJson, setRawJson] = useState(
        initialSiteData ? JSON.stringify(initialSiteData, null, 4) : '',
    );
    const [rawError, setRawError] = useState('');
    const [saving, setSaving] = useState(false);

    const isDirty =
        Boolean(savedData && draftData) &&
        JSON.stringify(savedData) !== JSON.stringify(draftData);

    useEffect(() => {
        if (draftData && activeTab === 'raw') {
            setRawJson(JSON.stringify(draftData, null, 4));
            setRawError('');
        }
    }, [activeTab, draftData]);

    const loadSiteData = async () => {
        const res = await fetch('/api/admin/site-data');
        const json = await res.json();
        if (res.ok && json.success) {
            setSavedData(json.data);
            setDraftData(json.data);
            setRawJson(JSON.stringify(json.data, null, 4));
        } else {
            toast.error(json.message || 'Failed to load siteData.json');
        }
    };

    const handleLoginSuccess = async (loggedInUser) => {
        setUsername(loggedInUser);
        setAuthenticated(true);
        await loadSiteData();
        toast.success('Signed in to Portfolio CMS');
    };

    const handleLogout = async () => {
        await fetch('/api/admin/logout', { method: 'POST' });
        setAuthenticated(false);
        setSavedData(null);
        setDraftData(null);
        toast.success('Signed out');
    };

    const updateSection = (sectionKey, value) => {
        setDraftData((prev) => ({
            ...prev,
            [sectionKey]: value,
        }));
    };

    const handleApplyRawJson = () => {
        try {
            const parsed = JSON.parse(rawJson);
            setDraftData(parsed);
            setRawError('');
            toast.success('Applied JSON to draft');
            return parsed;
        } catch (err) {
            setRawError(err.message);
            toast.error('Invalid JSON syntax');
            return null;
        }
    };

    const handleSave = async () => {
        let payload = draftData;
        if (activeTab === 'raw') {
            const parsed = handleApplyRawJson();
            if (!parsed) return;
            payload = parsed;
        }

        setSaving(true);
        try {
            const res = await fetch('/api/admin/site-data', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data: payload }),
            });
            const result = await res.json();

            if (!res.ok || !result.success) {
                toast.error(result.message || 'Failed to save siteData.json');
                return;
            }

            setSavedData(result.data);
            setDraftData(result.data);
            setRawJson(JSON.stringify(result.data, null, 4));
            toast.success('Saved changes to src/data/siteData.json');
        } catch {
            toast.error('Network error while saving changes');
        } finally {
            setSaving(false);
        }
    };

    const handleReset = () => {
        setDraftData(savedData);
        setRawJson(JSON.stringify(savedData, null, 4));
        setRawError('');
        toast('Reverted unsaved changes');
    };

    const handleDownloadJson = () => {
        const blob = new Blob([`${JSON.stringify(draftData, null, 4)}\n`], {
            type: 'application/json',
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'siteData.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    if (!authenticated || !draftData) {
        return (
            <>
                <Head>
                    <title>Admin Login | Maurya Soni</title>
                    <meta name="robots" content="noindex, nofollow" />
                </Head>
                <AdminLogin onSuccess={handleLoginSuccess} />
            </>
        );
    }

    return (
        <>
            <Head>
                <title>Admin CMS | Maurya Soni</title>
                <meta name="robots" content="noindex, nofollow" />
            </Head>

            <div className="min-h-screen bg-black text-grey">
                {/* Top Toolbar */}
                <header className="sticky top-0 z-30 bg-[#121212]/90 backdrop-blur-md border-b border-white/10">
                    <div className="container py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-primary/15 border border-primary/40 text-primary font-black">
                                {draftData.site?.brandInitials || 'MS'}
                            </span>
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h1 className="text-base sm:text-lg font-black text-white">
                                        Portfolio CMS
                                    </h1>
                                    <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-lightGrey">
                                        @{username}
                                    </span>
                                    {isDirty && (
                                        <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-[11px] font-bold text-amber-300">
                                            Unsaved
                                        </span>
                                    )}
                                </div>
                                <p className="text-[11px] text-darkGrey">
                                    Editing src/data/siteData.json
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <Link
                                href="/"
                                target="_blank"
                                className="px-3 py-2 rounded-xl border border-white/15 bg-lightBlack text-xs font-bold text-lightGrey hover:text-white hover:border-white/30 transition-colors"
                            >
                                View Site ↗
                            </Link>
                            <button
                                type="button"
                                onClick={handleDownloadJson}
                                className="px-3 py-2 rounded-xl border border-white/15 bg-lightBlack text-xs font-bold text-lightGrey hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                            >
                                Download JSON
                            </button>
                            {isDirty && (
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="px-3 py-2 rounded-xl border border-white/15 bg-lightBlack text-xs font-bold text-grey hover:text-white cursor-pointer"
                                >
                                    Discard
                                </button>
                            )}
                            <button
                                type="button"
                                disabled={saving}
                                onClick={handleSave}
                                className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-[#e63232] transition-colors cursor-pointer disabled:opacity-60"
                            >
                                {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="px-3 py-2 rounded-xl border border-red-500/30 bg-red-500/10 text-xs font-bold text-red-400 hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main Workspace */}
                <div className="container py-6 sm:py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Sidebar Tabs */}
                        <aside className="lg:col-span-3 bg-[#161616] border border-white/10 rounded-2xl p-3 lg:sticky lg:top-24">
                            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                                {CMS_TABS.map((tab) => {
                                    const active = activeTab === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`px-3.5 py-2.5 rounded-xl text-left text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                                                active
                                                    ? 'bg-primary text-white shadow-[0_4px_16px_rgba(255,60,60,0.3)]'
                                                    : 'text-grey hover:text-white hover:bg-white/5'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </nav>
                        </aside>

                        {/* Active Editor */}
                        <div className="lg:col-span-9 space-y-6">
                            {activeTab === 'site' && (
                                <SiteLinksEditor
                                    data={draftData}
                                    updateSection={updateSection}
                                />
                            )}
                            {activeTab === 'banner' && (
                                <BannerEditor
                                    data={draftData}
                                    updateSection={updateSection}
                                />
                            )}
                            {activeTab === 'about' && (
                                <AboutEditor
                                    data={draftData}
                                    updateSection={updateSection}
                                />
                            )}
                            {activeTab === 'skills' && (
                                <SkillsEditor
                                    data={draftData}
                                    updateSection={updateSection}
                                />
                            )}
                            {activeTab === 'timeline' && (
                                <TimelineEditor
                                    data={draftData}
                                    updateSection={updateSection}
                                />
                            )}
                            {activeTab === 'projects' && (
                                <ProjectsEditor
                                    data={draftData}
                                    updateSection={updateSection}
                                />
                            )}
                            {activeTab === 'seo' && (
                                <PagesSeoEditor
                                    data={draftData}
                                    updateSection={updateSection}
                                />
                            )}
                            {activeTab === 'raw' && (
                                <SectionCard
                                    title="Raw siteData.json Editor"
                                    description="Directly inspect or edit the complete JSON payload before saving."
                                    action={
                                        <button
                                            type="button"
                                            onClick={handleApplyRawJson}
                                            className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-white hover:border-primary cursor-pointer"
                                        >
                                            Validate & Apply JSON
                                        </button>
                                    }
                                >
                                    {rawError && (
                                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-400 text-xs font-mono">
                                            JSON Syntax Error: {rawError}
                                        </div>
                                    )}
                                    <textarea
                                        rows={20}
                                        value={rawJson}
                                        onChange={(e) => {
                                            setRawJson(e.target.value);
                                            setRawError('');
                                        }}
                                        spellCheck={false}
                                        className="w-full min-h-[320px] h-[55vh] p-3.5 sm:p-4 rounded-xl bg-[#0e0e0e] border border-white/15 text-lightGrey font-mono text-xs sm:text-sm leading-relaxed focus:border-primary focus:outline-none"
                                    />
                                </SectionCard>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

AdminPage.noLayout = true;

export async function getServerSideProps({ req }) {
    const { getAdminSessionFromReq } = await import(
        'components/utils/adminAuth'
    );
    const session = getAdminSessionFromReq(req);

    if (!session) {
        return {
            props: {
                initialAuthenticated: false,
                initialUsername: null,
                initialSiteData: null,
            },
        };
    }

    const { readSiteDataFromDisk } = await import(
        'components/utils/siteDataServer'
    );

    return {
        props: {
            initialAuthenticated: true,
            initialUsername: session.username,
            initialSiteData: readSiteDataFromDisk(),
        },
    };
}
