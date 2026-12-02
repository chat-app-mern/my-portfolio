import CommonHead from 'components/components/CommonHead/CommonHead';
import StatusSection from 'components/components/StatusSection/StatusSection';
import { useSiteData } from 'components/context/SiteDataContext';

const SomethingWentWrongPage = () => {
    const siteData = useSiteData();
    const { serverError } = siteData.pages;

    return (
        <>
            <CommonHead metaData={serverError.meta} noIndex={true} />
            <StatusSection
                badge={serverError.badge}
                title={serverError.title}
                description={serverError.description}
                link={true}
                linkText={serverError.linkText}
                linkUrl={serverError.linkUrl}
                secondaryLink={true}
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
