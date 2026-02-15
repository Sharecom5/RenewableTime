import React from 'react';
import { Helmet } from 'react-helmet-async';
import { getKeywords } from '../config/seo';

const Privacy = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-screen">
            <Helmet>
                <title>Privacy Policy | The Bharat Mirror</title>
                <meta name="description" content="Privacy Policy for The Bharat Mirror. Learn how we collect, use, and protect your data." />
                <meta name="keywords" content={getKeywords(['privacy policy', 'data protection', 'legal'])} />
                <link rel="canonical" href="https://thebharatmirror.com/privacy" />
            </Helmet>

            <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-8 tracking-tight">Privacy <span className="text-brand-red">Policy</span></h1>

            <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 text-gray-700 dark:text-gray-300">
                <p>
                    At The Bharat Mirror, accessible from https://thebharatmirror.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by The Bharat Mirror and how we use it.
                </p>

                <p>
                    If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.
                </p>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Log Files</h2>
                    <p>
                        The Bharat Mirror follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic information.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Cookies and Web Beacons</h2>
                    <p>
                        Like any other website, The Bharat Mirror uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Google DoubleClick DART Cookie</h2>
                    <p>
                        Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to www.website.com and other sites on the internet. However, visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at the following URL – <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-brand-red font-bold hover:underline">https://policies.google.com/technologies/ads</a>
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Privacy Policies</h2>
                    <p>
                        You may consult this list to find the Privacy Policy for each of the advertising partners of The Bharat Mirror.
                    </p>
                    <p>
                        Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on The Bharat Mirror, which are sent directly to users' browser. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content that you see on websites that you visit.
                    </p>
                    <p>
                        Note that The Bharat Mirror has no access to or control over these cookies that are used by third-party advertisers.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Third Party Privacy Policies</h2>
                    <p>
                        The Bharat Mirror's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
                    </p>
                    <p>
                        You can choose to disable cookies through your individual browser options. To know more detailed information about cookie management with specific web browsers, it can be found at the browsers' respective websites.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Children's Information</h2>
                    <p>
                        Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.
                    </p>
                    <p>
                        The Bharat Mirror does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Online Privacy Policy Only</h2>
                    <p>
                        This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in The Bharat Mirror. This policy is not applicable to any information collected offline or via channels other than this website.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Consent</h2>
                    <p>
                        By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
                    </p>
                </section>

                <p className="text-sm text-gray-500 mt-12">
                    Last Updated: February 2026
                </p>
            </div>
        </div>
    );
};

export default Privacy;
