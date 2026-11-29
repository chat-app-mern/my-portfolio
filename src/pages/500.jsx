import CommonHead from 'components/components/CommonHead/CommonHead';
import StatusSection from 'components/components/StatusSection/StatusSection';
import Head from 'next/head';
import siteData from 'components/data/siteData.json';

const SomethingWentWrongPage = () => {
    const { serverError } = siteData.pages;

    return (
        <>
            <Head>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <CommonHead metaData={serverError.meta} />
            <StatusSection
                title={serverError.title}
                description={serverError.description}
            />
        </>
    );
};
export default SomethingWentWrongPage;

export async function getStaticProps() {
    return {
        props: {},
        revalidate: 3600,
    };
}
