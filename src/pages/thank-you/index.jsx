import CommonHead from 'components/components/CommonHead/CommonHead';
import StatusSection from 'components/components/StatusSection/StatusSection';
import Head from 'next/head';
import siteData from 'components/data/siteData.json';

const ThankYouPage = () => {
    const { thankYou } = siteData.pages;

    return (
        <>
            <Head>
                <meta name="robots" content="noindex, nofollow" />
            </Head>
            <CommonHead metaData={thankYou.meta} />
            <StatusSection
                title={thankYou.title}
                description={thankYou.description}
                link={true}
                linkText={thankYou.linkText}
                linkUrl={thankYou.linkUrl}
            />
        </>
    );
};
export default ThankYouPage;

export async function getStaticProps() {
    return {
        props: {},
        revalidate: 3600,
    };
}
