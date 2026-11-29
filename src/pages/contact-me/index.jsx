import CommonHead from 'components/components/CommonHead/CommonHead';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import ContactForm from 'components/components/ContactForm/ContactForm';
import ReCaptchaProviderWrapper from 'components/wrappers/RecaptchaWrapper/RecaptchaWrapper';
import siteData from 'components/data/siteData.json';

const ContactMePage = () => {
    const { contact } = siteData.pages;

    return (
        <>
            <CommonHead metaData={contact.meta} pageType="ContactPage" />
            <ReCaptchaProviderWrapper>
                <CommonSectionWrapper
                    title={contact.title}
                    description={contact.description}
                >
                    <ContactForm />
                </CommonSectionWrapper>
            </ReCaptchaProviderWrapper>
        </>
    );
};
export default ContactMePage;

export async function getStaticProps() {
    return {
        props: {},
        revalidate: 3600,
    };
}
