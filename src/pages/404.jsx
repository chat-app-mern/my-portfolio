import CommonHead from 'components/components/CommonHead/CommonHead';
import StatusSection from 'components/components/StatusSection/StatusSection';
import { useSiteData } from 'components/context/SiteDataContext';

const NotFound = () => {
    const siteData = useSiteData();
    const { notFound } = siteData.pages;

    return (
        <>
            <CommonHead metaData={notFound.meta} noIndex={true} />
            <StatusSection
                badge={notFound.badge}
                title={notFound.title}
                description={notFound.description}
                link={true}
                linkText={notFound.linkText}
                linkUrl={notFound.linkUrl}
                secondaryLink={true}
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
