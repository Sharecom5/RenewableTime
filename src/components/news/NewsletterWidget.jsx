import { Mail, CheckCircle2 } from 'lucide-react';
import { subscriberService } from '../../services/api';

const NewsletterWidget = () => {
    const [email, setEmail] = React.useState('');
    const [status, setStatus] = React.useState('idle'); // idle, loading, success, error

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        try {
            await subscriberService.add(email);
            setStatus('success');
            setEmail('');
        } catch (err) {
            setStatus('error');
            console.error('Subscription error:', err);
            // Optionally set error message state
        }
    };

    if (status === 'success') {
        return (
            <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6 border border-green-100 dark:border-green-800 text-center animate-in fade-in duration-500">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">You're Subscribed!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Thank you for joining The Bharat Mirror community.</p>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-br from-gray-50 to-red-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-lg">
            <Mail className="w-8 h-8 text-red-600 dark:text-red-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Bharat Daily</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Subscribe to our daily newsletter for the most important news across Bharat.
            </p>
            <form onSubmit={handleSubscribe}>
                <input
                    required
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 mb-3 focus:ring-2 focus:ring-red-600 transition-all outline-none"
                    disabled={status === 'loading'}
                />
                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-red-500/20 disabled:opacity-50"
                >
                    {status === 'loading' ? 'Processing...' : 'Subscribe'}
                </button>
            </form>
        </div>
    );
};

export default NewsletterWidget;
