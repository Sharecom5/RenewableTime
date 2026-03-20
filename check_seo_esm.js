import https from 'https';

const url = 'https://admin.thebharatmirror.com/wp-json/wp/v2/posts?per_page=1';

https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        try {
            const posts = JSON.parse(data);
            if (posts.length > 0) {
                const post = posts[0];
                console.log('Keys:', Object.keys(post));

                // Check for Rank Math specific fields
                const rmFields = Object.keys(post).filter(k => k.includes('rank_math') || k === 'head' || k === 'yoast_head');
                console.log('SEO Fields found:', rmFields);

                if (post.meta) {
                    console.log('Meta field content:', post.meta);
                }

                if (post.head) {
                    console.log('Head tag content length:', post.head.length);
                }
            } else {
                console.log('No posts found.');
            }
        } catch (e) {
            console.error('Error parsing JSON:', e.message);
        }
    });
}).on('error', (err) => {
    console.error('Error:', err.message);
});
