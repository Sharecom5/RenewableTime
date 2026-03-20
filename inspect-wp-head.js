import axios from 'axios';
async function logHead() {
    try {
        const apiBase = 'https://admin.thebharatmirror.com/wp-json';
        const res = await axios.get(`${apiBase}/wp/v2/posts?per_page=1`);
        const head = res.data[0].head || res.data[0].yoast_head;
        console.log('--- WORDPRESS HEAD DATA ---');
        console.log(head);
    } catch (e) {
        console.error('API Error:', e.message);
    }
}
logHead();
