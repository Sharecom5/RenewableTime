import { google } from 'googleapis';

export async function pushToGoogleIndexing(url, type = 'URL_UPDATED') {
    try {
        const auth = new google.auth.GoogleAuth({
            keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS, // Path to your service account JSON
            scopes: ['https://www.googleapis.com/auth/indexing'],
        });

        const client = await auth.getClient();
        const indexing = google.indexing({
            version: 'v3',
            auth: client,
        });

        const res = await indexing.urlNotifications.publish({
            requestBody: {
                url: url,
                type: type,
            },
        });

        console.log(`Successfully pushed to Indexing API: ${url}`, res.data);
        return res.data;
    } catch (error) {
        console.error('Error pushing to Google Indexing API:', error);
        return null;
    }
}
