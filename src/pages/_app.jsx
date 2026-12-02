import MainLayout from 'components/layouts/MainLayout/MainLayout';
import dynamic from 'next/dynamic';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/react';
import { SiteDataProvider } from 'components/context/SiteDataContext';

import '../styles/font.css';
import '../styles/globals.css';

const ToastProvider = dynamic(
    () => import('components/wrappers/ToastWrapper/ToastWrapper'),
    { ssr: false },
);

function MyApp({ Component, pageProps }) {
    if (Component.noLayout) {
        return (
            <SiteDataProvider initialData={pageProps.siteData}>
                <Component {...pageProps} />
                <ToastProvider />
            </SiteDataProvider>
        );
    }

    return (
        <SiteDataProvider initialData={pageProps.siteData}>
            <MainLayout>
                <Component {...pageProps} />
                <ToastProvider />
                <SpeedInsights />
                <Analytics />
            </MainLayout>
        </SiteDataProvider>
    );
}
export default MyApp;
