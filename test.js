// node test.js  (di folder yang sama dengan index.html)
const fs=require('fs'),a=require('assert'),h=fs.readFileSync(__dirname+'/index.html','utf8');
const L=new Function(h.split('//LOGIKA')[1].split('//AKHIR')[0]+';return{capaian,status,skor}')();
a.strictEqual(L.capaian(3,10,11),1.1); a.strictEqual(L.capaian(1,10,8),1.2);
a.strictEqual(L.capaian(1,0,0),1); a.strictEqual(L.capaian(3,10,null),null);
a.strictEqual(L.capaian(2,99,100),1.1); a.strictEqual(L.status(.96),'Hati-hati');
a.strictEqual(L.skor([{k:2,bobot:5},{k:.5,bobot:5},{k:null,bobot:9}]),75);
new Function(h.split('<script>')[1].split('</script>')[0]); // cek sintaks
console.log('Semua tes lulus');
