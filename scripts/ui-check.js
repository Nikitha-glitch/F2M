const http = require('http');
const url = 'http://localhost:5173/';

const check = () => new Promise((resolve, reject) => {
  http.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => resolve({ status: res.statusCode, length: data.length }));
  }).on('error', err => reject(err));
});

(async ()=>{
  for (let i=0;i<15;i++){
    try{
      const r = await check();
      console.log('UI check:', r);
      process.exit(0);
    }catch(e){
      // wait 500ms then retry
      await new Promise(r=>setTimeout(r, 500));
    }
  }
  console.error('UI check: failed to reach frontend at http://localhost:5173');
  process.exit(1);
})();
