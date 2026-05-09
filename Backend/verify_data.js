const http = require('http');

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/complaints',
    method: 'GET'
};

const req = http.request(options, (res) => {
    console.log(`Status Code: ${res.statusCode}`);
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    res.on('end', () => {
        console.log('Data from Supabase:');
        console.log(JSON.stringify(JSON.parse(data), null, 2));
    });
});

req.on('error', (error) => {
    console.error('Request Error:', error.message);
});

req.end();
