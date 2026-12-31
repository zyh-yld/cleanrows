const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const formula = '=IF(OR(A2="",B2=""),"",A2&amp;"|"&amp;B2)';
const records = [['100','Mug','','Pending'],['100','Mug','Lyon','Sent'],
                 ['101','','Paris','Open'],['101','','Rome','Sent'],['102','Pen','','Open']];
for (const file of ['docs/index.html','CleanRows.html']) {
  const html = fs.readFileSync(file,'utf8');
  const source = html.slice(html.indexOf('function clean('),html.indexOf('function csv('));
  const clean = vm.runInNewContext(source+';clean');
  function run(rows, key) {
    const input = [['Order','SKU','City','Status','Match'],...rows.map(r=>[...r,key(...r)])];
    const {result,log} = clean(input,4);
    return [result.length-1,log.length-1];
  }
  const guarded = (a,b) => a==='' || b==='' ? '' : a+'|'+b;
  assert.deepEqual(run(records,(a,b)=>a+'|'+b),[3,3]);
  assert.deepEqual(run(records,guarded),[4,1]);
  for(const fields of [['','Pen'],['101',''],['','']])
    assert.deepEqual(run([[...fields,'A','x'],[...fields,'B','y']],guarded),[2,0]);
  console.log(file,'old 3/3, guarded 4/1');
  assert.ok(html.includes('<code>'+formula+'</code>'),file);
}
assert.ok(fs.readFileSync('docs/merge-duplicate-rows-excel.html','utf8').includes('<code>'+formula+'</code>'));
