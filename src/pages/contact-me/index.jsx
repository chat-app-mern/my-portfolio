import CommonHead from 'components/components/CommonHead/CommonHead';
import CommonSectionWrapper from 'components/components/CommonSectionWrapper/CommonSectionWrapper';
import ContactForm from 'components/components/ContactForm/ContactForm';
import ReCaptchaProviderWrapper from 'components/wrappers/RecaptchaWrapper/RecaptchaWrapper';

const ContactMePage = () => {
    const metaContact = {
        title: 'Contact Maurya Soni | Frontend Engineer',
        description:
            'Get in touch with Maurya Soni, Frontend Engineer specializing in React.js, Next.js, and TypeScript, for collaboration, freelance inquiries, or web application projects.',
        keywords:
            'contact Maurya Soni, hire frontend engineer, hire React Next.js TypeScript developer, collaboration, get in touch',
        og: {
            title: 'Contact Maurya Soni | Frontend Engineer',
            description:
                'Reach out to Maurya Soni, Frontend Engineer based in Ahmedabad, for collaboration or scalable web application inquiries.',
            image: '/images/maurya-main-hero-image.png',
        },
    };

    return (
        <>
            <CommonHead metaData={metaContact} pageType="ContactPage" />
            <ReCaptchaProviderWrapper>
                <CommonSectionWrapper
                    title={'Contact Me'}
                    description={
                        "Have a project in mind or just want to say hi? I'd love to hear from you."
                    }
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
