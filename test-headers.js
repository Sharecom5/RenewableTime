import axios from 'axios';
async function check() {
    try {
        console.log('--- TESTING AS GOOGLEBOT ---');
        const res = await axios.get('https://thebharatmirror.com/sitemap.xml', {
            headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' }
        });
        console.log('STATUS:', res.status);
        console.log('CONTENT-TYPE:', res.headers['content-type']);
    } catch (e) {
        console.error('FETCH ERROR:', e.message);
        if (e.response) {
            console.error('ERROR STATUS:', e.response.status);
        }
    }
}
check();
