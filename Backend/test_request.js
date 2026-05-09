const http = require('http');

const data = JSON.stringify({
    name: 'Test Supabase User',
    city: 'Cloud City',
    mobile: '9999999999',
    complaint: 'Testing Supabase Integration'
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/complaints',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`Status Code: ${res.statusCode}`);
    res.on('data', (d) => {
        process.stdout.write(d);
    });
});

req.on('error', (error) => {
    console.error('Request Error:', error.message);
});

req.write(data);
req.end();
