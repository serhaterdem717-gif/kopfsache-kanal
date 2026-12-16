const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+__dirname+'/pb.html');
await p.evaluate(async()=>{await document.fonts.load('900 200px Inter')});
for(const v of [1,2,3]) fs.writeFileSync(__dirname+`/kopfsache_pb_${v}.png`,Buffer.from(await p.evaluate(v=>variant(v),v),'base64'));
await b.close();})();
