const fs=require('fs'),assert=require('assert')
const source=[...fs.readFileSync('index.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n')
const inputs=[2,2,1,2,1,2.5,1.65].map(defaultValue=>({defaultValue,get valueAsNumber(){return Number(this.value)}}))
const nodes={}
const document={getElementById:id=>nodes[id]??={options:[{},{},{}],querySelectorAll:()=>inputs,checkValidity:()=>true}}
const api=Function('document','location',source+';return {loadFleet,placed,get:()=>report}')(document,{protocol:'file:'})
assert.deepStrictEqual(api.get().tests.map(t=>t.placed),[3,2,2,3,3])
api.loadFleet(1)
assert.equal(api.get().monthlyReductionUSD,3650)
api.loadFleet(2)
assert.equal(api.get().tests[0].placed,2)
if(fs.existsSync('public/planner.wasm')){
 const f=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('public/planner.wasm'))).exports.placed
 for(let h=0;h<=64;h++)for(let l=0;l<=64;l++)for(let a of [0,1,7,63,128])for(let b of [0,1,8,64,128])assert.equal(f(h,l,a,b),api.placed(h,l,a,b))
}
console.log('Placement checks passed')
