const https = require('https');

https.get('https://api.github.com/search/repositories?q="Real-Time+ECG+Data+Analytics+Dashboard"', {
  headers: { 'User-Agent': 'Node.js' }
}, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => console.log(data));
});
