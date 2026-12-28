const fs=require('fs'), vm=require('vm'), assert=require('assert'), path=require('path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class Element{
 constructor(tag='div'){this.tag=tag;this.value='';this.checked=false;this.disabled=false;this.type='';this.textContent='';this.dataset={};this.style={};this.children=[];this.listeners={};this.classList={add(){},remove(){}};}
 addEventListener(k,fn){(this.listeners[k]??=[]).push(fn);}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(){this.children=[]}
 remove(){}
 focus(){}
 select(){}
 trigger(k,event={}){for(const fn of this.listeners[k]||[])fn(event)}
 click(){this.trigger('click')}
}
const dom={};for(const id of html.matchAll(/id="([^"]+)"/g))dom[id[1]]=new Element();
for(const id of ['maskEmail','maskIP','maskFileNames','review','allowTools'])dom[id].type='checkbox';
for(const id of ['maskEmail','maskIP','maskFileNames'])dom[id].checked=true;
const blobs=[];
const context=vm.createContext({document:{getElementById:id=>dom[id],createElement:t=>new Element(t),body:new Element('body')},navigator:{clipboard:{writeText:async()=>{}}},confirm:()=>true,setTimeout:()=>{},Blob,URL:{createObjectURL:(b)=>{blobs.push(b);return 'blob:demo'},revokeObjectURL(){}},console});
const run=code=>vm.runInContext(code,context);
run(script);
assert(dom.markdownBtn.disabled);
dom.demoBtn.click();
assert.equal(dom.nEntries.textContent,4);
assert.equal(dom.nSelected.textContent,4);
const md=dom.preview.value;
for(const forbidden of ['DEMO-007',['sk','proj','demoFakeNotARealKey123'].join('-'),'10.10.2.3','qa@example.test','not exported','subagent not imported'])assert(!md.includes(forbidden),forbidden);
for(const present of ['[CUSTOM_','[TOKEN_','[IP_','[EMAIL_','重复记录','R00001'])assert(md.includes(present),present);
assert.equal(dom.nWarnings.textContent,1);
assert(dom.markdownBtn.disabled);
dom.review.checked=true;dom.review.trigger('change');assert(!dom.markdownBtn.disabled);
dom.markdownBtn.click();dom.jsonBtn.click();assert.equal(blobs.length,2);
assert.equal(run("latest.data.coverage.selected"),4);
assert(run("latest.data.sources.every(s=>!s.filename)"));
dom.goal.value='changed secret 172.16.0.1';dom.goal.trigger('input');assert(dom.jsonBtn.disabled);assert(!dom.preview.value.includes('172.16.0.1'));
dom.search.value='订单 A';dom.search.trigger('input');assert.equal(dom.visibleCount.textContent,'1 条匹配');
dom.deselectAll.click();assert.equal(dom.nSelected.textContent,3);
dom.selectAll.click();assert.equal(dom.nSelected.textContent,4);
console.log('PASS demo: four unique records; redaction, excluded thinking/sidechain; review gate/reset; two download blobs; search/select');
dom.clearBtn.click();
const chat={"current_node":"b","mapping":{"root":{"parent":null,"message":null},"a":{"parent":"root","message":{"id":"a","author":{"role":"user"},"content":{"content_type":"text","parts":["first user"]}}},"b":{"parent":"a","message":{"id":"b","author":{"role":"assistant"},"content":{"content_type":"text","parts":["branch current"]}}},"z":{"parent":"a","message":{"id":"z","author":{"role":"assistant"},"content":{"content_type":"text","parts":["off branch secret"]}}}}};
const cod=[{type:'response_item',payload:{type:'message',role:'user',content:[{type:'input_text',text:'codex req'}]}},{type:'response_item',payload:{type:'message',role:'developer',content:[{type:'input_text',text:'hidden directive'}]}},{type:'response_item',payload:{type:'function_call_output',output:'test 42'}},{type:'event_msg',payload:{type:'agent_message',message:'duplicate event ignored'}}];
context.chat=JSON.stringify([chat]);context.cod=cod.map(JSON.stringify).join('\n')+'\nA malformed row';
run("importSource('chat.json',chat);importSource('codex.jsonl',cod);update()");
assert.equal(dom.nEntries.textContent,4);
assert.equal(dom.nSelected.textContent,3);
for(const present of ['first user','branch current','codex req','分支外节点','解析失败'])assert(dom.preview.value.includes(present),present);
for(const forbidden of ['off branch secret','hidden directive','duplicate event ignored','test 42'])assert(!dom.preview.value.includes(forbidden),forbidden);
dom.allowTools.checked=true;dom.allowTools.trigger('change');dom.role.value='tool';dom.role.trigger('change');dom.selectAll.click();assert(dom.preview.value.includes('test 42'));
console.log('PASS branch integrity: ChatGPT active branch only; Codex hidden roles skipped, malformed line warning, explicit tool inclusion');
dom.clearBtn.click();
context.broken=JSON.stringify([{mapping:{a:{parent:null,message:{author:{role:'user'},content:{parts:['must not import']}}}},current_node:'missing'}]);
run("importSource('broken.json',broken);update()");
assert.equal(dom.nEntries.textContent,0);assert(dom.preview.value.includes('拒绝猜测分支'));
console.log('PASS missing current branch: no arbitrary recovery; explicit warning');
assert(!/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|<script[^>]+src=/.test(html));
assert(html.includes("connect-src 'none'"));assert(html.includes('@media(max-width:850px)'));
Promise.all(blobs.map(b=>b.text())).then(([mdBlob,jsonBlob])=>{
assert.equal(mdBlob,md);
assert.equal(JSON.parse(jsonBlob).coverage.selected,4);
console.log('PASS generated Markdown/JSON blob content and CSP/no network APIs/static responsive breakpoint');
});
