import React from 'react';
import { Helmet } from 'react-helmet-async';

const Disclaimer = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-screen">
            <Helmet>
                <title>Disclaimer | The Bharat Mirror</title>
                <meta name="robots" content="noindex, follow" />
            </Helmet>

            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-8 tracking-tight">Disclaimer</h1>

            <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 text-gray-700 dark:text-gray-300">
                <p className="text-lg leading-relaxed">
                    If you require any more information or have any questions about our site's disclaimer, please feel free to contact us by email at <a href="mailto:contact@thebharatmirror.com" className="text-brand-red font-bold hover:underline">contact@thebharatmirror.com</a>.
                </p>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Disclaimers for The Bharat Mirror</h2>
                    <p>
                        All the information on this website - https://thebharatmirror.com - is published in good faith and for general information purpose only. The Bharat Mirror does not make any warranties about the completeness, reliability and accuracy of this information. Any action you take upon the information you find on this website (The Bharat Mirror), is strictly at your own risk. The Bharat Mirror will not be liable for any losses and/or damages in connection with the use of our website.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">External Links Disclaimer</h2>
                    <p>
                        From our website, you can visit other websites by following hyperlinks to such external sites. While we strive to provide only quality links to useful and ethical websites, we have no control over the content and nature of these sites. These links to other websites do not imply a recommendation for all the content found on these sites. Site owners and content may change without notice and may occur before we have the opportunity to remove a link which may have gone 'bad'.
                    </p>
                    <p>
                        Please be also aware that when you leave our website, other sites may have different privacy policies and terms which are beyond our control. Please be sure to check the Privacy Policies of these sites as well as their "Terms of Service" before engaging in any business or uploading any information.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Opinions Disclaimer</h2>
                    <p>
                        The views and opinions expressed in the "Opinion" section of this website are those of the authors and do not necessarily reflect the official policy or position of The Bharat Mirror. Any content provided by our bloggers or authors are of their opinion and are not intended to malign any religion, ethnic group, club, organization, company, individual or anyone or anything.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Consent</h2>
                    <p>
                        By using our website, you hereby consent to our disclaimer and agree to its terms.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Update</h2>
                    <p>
                        Should we update, amend or make any changes to this document, those changes will be prominently posted here.
                    </p>
                </section>

                <p className="text-sm text-gray-500 mt-12">
                    Last Updated: February 2026
                </p>
            </div>
        </div>
    );
};

export default Disclaimer;
