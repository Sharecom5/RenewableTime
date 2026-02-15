const nodemailer = require('nodemailer');
require('dotenv').config();

console.log('🔍 Testing Email Authentication\n');

// Test with password variations (special characters)
const passwords = [
    'Abhishek@123$#',        // Original
    'Abhishek@123\\$#',      // Escaped $
];

async function testPassword(password, index) {
    console.log(`\n--- Test ${index + 1}: Testing password variant ---`);

    const transporter = nodemailer.createTransport({
        host: 'smtp.hostinger.com',
        port: 465,
        secure: true,
        auth: {
            user: 'contact@thebharatmirror.com',
            pass: password
        }
    });

    try {
        await transporter.verify();
        console.log(`✅ SUCCESS with password variant ${index + 1}!`);
        console.log(`Use this password: ${password}`);
        return true;
    } catch (error) {
        console.log(`❌ Failed with variant ${index + 1}`);
        console.log(`Error: ${error.message}`);
        return false;
    }
}

async function runTests() {
    for (let i = 0; i < passwords.length; i++) {
        const success = await testPassword(passwords[i], i);
        if (success) {
            console.log('\n✅ Found working password configuration!');
            process.exit(0);
        }
    }

    console.log('\n❌ All password variants failed.');
    console.log('\n📝 PLEASE:');
    console.log('1. Go to Hostinger hPanel → Emails → Email Accounts');
    console.log('2. Click contact@thebharatmirror.com');
    console.log('3. RESET the password to a new simple one (e.g., TestPass123!)');
    console.log('4. Tell me the new password');
}

runTests();
