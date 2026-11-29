import CommonHead from 'components/components/CommonHead/CommonHead';
import StatusSection from 'components/components/StatusSection/StatusSection';
import Head from 'next/head';
import siteData from 'components/data/siteData.json';

const NotFound = () => {
    const { notFound } = siteData.pages;

    return (
        <>
            <Head>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <CommonHead metaData={notFound.meta} />
            <StatusSection
                title={notFound.title}
                description={notFound.description}
                link={true}
                linkText={notFound.linkText}
                linkUrl={notFound.linkUrl}
            />
        </>
    );
};
export default NotFound;

export async function getStaticProps() {
    return {
        props: {},
        revalidate: 3600,
    };
}
