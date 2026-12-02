import CommonHead from 'components/components/CommonHead/CommonHead';
import StatusSection from 'components/components/StatusSection/StatusSection';
import { useSiteData } from 'components/context/SiteDataContext';

const ThankYouPage = () => {
    const siteData = useSiteData();
    const { thankYou } = siteData.pages;

    return (
        <>
            <CommonHead metaData={thankYou.meta} noIndex={true} />
            <StatusSection
                badge={thankYou.badge}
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
