import React from 'react';
import { Helmet } from 'react-helmet-async';

const Terms = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-screen">
            <Helmet>
                <title>Terms of Service | The Bharat Mirror</title>
                <meta name="robots" content="noindex, follow" />
            </Helmet>

            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-8 tracking-tight">Terms of <span className="text-brand-red">Service</span></h1>

            <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 text-gray-700 dark:text-gray-300 font-medium">
                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Acceptance of Terms</h2>
                    <p>
                        By accessing this website, accessible from https://thebharatmirror.com, you are agreeing to be bound by these Website Terms and Conditions of Use and agree that you are responsible for the agreement with any applicable local laws. If you disagree with any of these terms, you are prohibited from accessing this site. The materials contained in this Website are protected by copyright and trade mark law.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Use License</h2>
                    <p>
                        Permission is granted to temporarily download one copy of the materials on The Bharat Mirror's Website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>modify or copy the materials;</li>
                        <li>use the materials for any commercial purpose or for any public display;</li>
                        <li>attempt to reverse engineer any software contained on The Bharat Mirror's Website;</li>
                        <li>remove any copyright or other proprietary notations from the materials; or</li>
                        <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
                    </ul>
                    <p className="mt-4">
                        This will let The Bharat Mirror to terminate upon violations of any of these restrictions. Upon termination, your viewing right will also be terminated and you should destroy any downloaded materials in your possession whether it is printed or electronic format.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. Disclaimer</h2>
                    <p>
                        All the materials on The Bharat Mirror's Website are provided "as is". The Bharat Mirror makes no warranties, may it be expressed or implied, therefore negates all other warranties. Furthermore, The Bharat Mirror does not make any representations concerning the accuracy or likely reliability of the use of the materials on its Website or otherwise relating to such materials or any sites linked to this Website.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Limitations</h2>
                    <p>
                        The Bharat Mirror or its suppliers will not be hold accountable for any damages that will arise with the use or inability to use the materials on The Bharat Mirror's Website, even if The Bharat Mirror or an authorize representative of this Website has been notified, orally or written, of the possibility of such damage. Some jurisdiction does not allow limitations on implied warranties or limitations of liability for incidental damages, these limitations may not apply to you.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Revisions and Errata</h2>
                    <p>
                        The materials appearing on The Bharat Mirror's Website may include technical, typographical, or photographic errors. The Bharat Mirror will not promise that any of the materials in this Website are accurate, complete, or current. The Bharat Mirror may change the materials contained on its Website at any time without notice. The Bharat Mirror does not make any commitment to update the materials.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Links</h2>
                    <p>
                        The Bharat Mirror has not reviewed all of the sites linked to its Website and is not responsible for the contents of any such linked site. The presence of any link does not imply endorsement by The Bharat Mirror of the site. The use of any linked website is at the user's own risk.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. Site Terms of Use Modifications</h2>
                    <p>
                        The Bharat Mirror may revise these Terms of Use for its Website at any time without prior notice. By using this Website, you are agreeing to be bound by the current version of these Terms and Conditions of Use.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. Governing Law</h2>
                    <p>
                        Any claim related to The Bharat Mirror's Website shall be governed by the laws of India without regards to its conflict of law provisions.
                    </p>
                </section>

                <p className="text-sm text-gray-500 mt-12">
                    Last Updated: February 2026
                </p>
            </div>
        </div>
    );
};

export default Terms;
