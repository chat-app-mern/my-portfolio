import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { useRouter } from 'next/router';
import { contactFormSchema } from 'components/validations/contactForm.validation';

const ContactForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { executeRecaptcha } = useGoogleReCaptcha();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        watch,
        setError,
    } = useForm({
        resolver: zodResolver(contactFormSchema),
        mode: 'onSubmit',
        reValidateMode: 'onChange',
        defaultValues: {
            name: '',
            email: '',
            subject: '',
            message: '',
        },
    });

    const onSubmit = async (data) => {
        if (!executeRecaptcha) {
            toast.error('reCAPTCHA not ready. Please try again.');
            return;
        }

        setIsSubmitting(true);

        try {
            const token = await executeRecaptcha('contact_form');

            const formData = new FormData();
            formData.append('name', data.name);
            formData.append('email', data.email);
            formData.append('subject', data.subject);
            formData.append('message', data.message);
            formData.append('token', token);

            const verifyResponse = await fetch('/api/verify-recaptcha', {
                method: 'POST',
                body: formData,
            });

            const verifyResult = await verifyResponse.json();

            if (!verifyResult.success) {
                toast.error(
                    verifyResult.message ||
                        'reCAPTCHA verification failed. Please try again.',
                );
                setIsSubmitting(false);
                return;
            }

            const response = await fetch('/api/contact', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (response.ok && result.success) {
                toast.success(result.message || 'Message sent successfully!');
                reset();
                setTimeout(() => {
                    router.push('/thank-you');
                }, 1000);
                return;
            }

            if (result.errors && typeof result.errors === 'object') {
                Object.keys(result.errors).forEach((field) => {
                    const fieldName = field.toLowerCase();
                    const errorMessage = Array.isArray(result.errors[field])
                        ? result.errors[field][0]
                        : result.errors[field];

                    if (
                        ['name', 'email', 'subject', 'message'].includes(
                            fieldName,
                        )
                    ) {
                        setError(fieldName, {
                            type: 'server',
                            message: errorMessage,
                        });
                    }
                });
            }

            toast.error(
                result.message || 'Failed to send message. Please try again.',
            );
        } catch (error) {
            toast.error(
                'Unable to send your message. Please check your connection and try again.',
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const messageLength = watch('message')?.length || 0;

    return (
        <div className="surface-card p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white pb-1">
                Send a Message
            </h3>
            <p className="text-sm text-grey pb-6">
                Fill out the form below and I&apos;ll get back to you as soon as
                possible.
            </p>

            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-5"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label
                            htmlFor="contact-name"
                            className="block text-sm font-semibold text-lightGrey mb-2"
                        >
                            Name <span className="text-primary">*</span>
                        </label>
                        <input
                            id="contact-name"
                            type="text"
                            placeholder="Your name"
                            className={`form-control ${
                                errors.name
                                    ? 'border-red-500 focus:border-red-500'
                                    : ''
                            }`}
                            {...register('name')}
                            disabled={isSubmitting}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5 font-medium">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="contact-email"
                            className="block text-sm font-semibold text-lightGrey mb-2"
                        >
                            Email <span className="text-primary">*</span>
                        </label>
                        <input
                            id="contact-email"
                            type="email"
                            placeholder="you@example.com"
                            className={`form-control ${
                                errors.email
                                    ? 'border-red-500 focus:border-red-500'
                                    : ''
                            }`}
                            {...register('email')}
                            disabled={isSubmitting}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-xs sm:text-sm mt-1.5 font-medium">
                                {errors.email.message}
                            </p>
                        )}
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="contact-subject"
                        className="block text-sm font-semibold text-lightGrey mb-2"
                    >
                        Subject <span className="text-primary">*</span>
                    </label>
                    <input
                        id="contact-subject"
                        type="text"
                        placeholder="Project inquiry, collaboration, or role"
                        className={`form-control ${
                            errors.subject
                                ? 'border-red-500 focus:border-red-500'
                                : ''
                        }`}
                        {...register('subject')}
                        disabled={isSubmitting}
                    />
                    {errors.subject && (
                        <p className="text-red-500 text-xs sm:text-sm mt-1.5 font-medium">
                            {errors.subject.message}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-lightGrey mb-2"
                    >
                        Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                        id="contact-message"
                        className={`form-control text-area ${
                            errors.message
                                ? 'border-red-500 focus:border-red-500'
                                : ''
                        }`}
                        placeholder="Tell me a little about your project or question..."
                        rows="5"
                        {...register('message')}
                        disabled={isSubmitting}
                    ></textarea>
                    <div className="flex justify-between items-start mt-1.5">
                        <div className="flex-1">
                            {errors.message && (
                                <p className="text-red-500 text-xs sm:text-sm font-medium">
                                    {errors.message.message}
                                </p>
                            )}
                        </div>
                        <p
                            className={`text-xs ml-2 ${
                                messageLength > 900
                                    ? 'text-primary font-semibold'
                                    : 'text-grey'
                            }`}
                        >
                            {messageLength}/1000
                        </p>
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        className={`btn primary w-full ${
                            isSubmitting
                                ? 'cursor-not-allowed pointer-events-none opacity-75'
                                : ''
                        }`}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <span className="wave-text">
                                <span>S</span>
                                <span>U</span>
                                <span>B</span>
                                <span>M</span>
                                <span>I</span>
                                <span>T</span>
                                <span>T</span>
                                <span>I</span>
                                <span>N</span>
                                <span>G</span>
                                <span>.</span>
                            </span>
                        ) : (
                            'Send Message'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
