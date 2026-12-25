const replayFrames=[[[4,0,18,[[0,4,0],[-1,0,0],[2,3,0],[-1,0,0],[4,5,0],[1,6,0]]],[5,0,30,[[0,4,0],[-1,0,0],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[4,4,23,[[0,4,0],[-1,0,0],[2,3,0],[4,10,4],[-1,0,0],[1,6,0]]],[5,0,30,[[0,4,0],[-1,0,0],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[5,8,30,[[0,4,0],[6,12,8],[2,3,0],[-1,0,0],[4,5,0],[1,6,0]]],[6,8,42,[[0,4,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[5,12,35,[[0,4,0],[6,12,8],[2,3,0],[4,10,4],[-1,0,0],[1,6,0]]],[6,8,42,[[0,4,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[5,12,35,[[0,4,0],[6,12,8],[2,3,0],[4,10,4],[-1,0,0],[1,6,0]]],[6,8,42,[[0,4,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[6,20,46,[[0,4,0],[6,12,8],[2,3,0],[4,10,4],[5,11,8],[1,6,0]]],[6,8,42,[[0,4,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[6,20,46,[[0,4,0],[6,12,8],[2,3,0],[4,10,4],[5,11,8],[1,6,0]]],[6,8,42,[[0,4,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[3,0,16,[[1,8,0],[-1,0,0],[2,3,0],[-1,0,0],[4,5,0],[-1,0,0]]],[4,0,26,[[-1,0,0],[-1,0,0],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[3,4,21,[[1,8,0],[-1,0,0],[2,3,0],[4,10,4],[-1,0,0],[-1,0,0]]],[4,0,26,[[-1,0,0],[-1,0,0],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[4,8,28,[[1,8,0],[6,12,8],[2,3,0],[-1,0,0],[4,5,0],[-1,0,0]]],[5,8,38,[[-1,0,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[4,12,33,[[1,8,0],[6,12,8],[2,3,0],[4,10,4],[-1,0,0],[-1,0,0]]],[5,8,38,[[-1,0,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[4,12,33,[[1,8,0],[6,12,8],[2,3,0],[4,10,4],[-1,0,0],[-1,0,0]]],[5,8,38,[[-1,0,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[1,6,0]]]],[[5,20,44,[[1,8,0],[6,12,8],[2,3,0],[4,10,4],[5,11,8],[-1,0,0]]],[6,20,49,[[1,8,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[5,9,12]]]],[[5,20,44,[[1,8,0],[6,12,8],[2,3,0],[4,10,4],[5,11,8],[-1,0,0]]],[6,20,49,[[1,8,0],[6,12,8],[3,8,0],[2,7,0],[4,5,0],[5,9,12]]]]];
let capIndex=2, lostWorker=0, globalMode=1
function lab(){
 return `<div class="row heading"><h2>大学城调度室</h2>${btn('订单回放 '+icon('ArrowUpRight',16),'evidence()','light')}</div>
 <div class="console"><section class="board"><div class="row"><b>周六午高峰　11:00 – 14:00</b><small>模拟场景</small></div><div id="network"></div></section>
 <aside class="knobs"><h3>六家店，各缺一个人</h3><p>试试同一批人、同一笔钱，换个顺序能多补几班。</p>
 <div class="seg" id="strategy"></div>
 <div class="row"><label for="budgetSlider">补贴上限</label><strong id="limitText"></strong></div>
 <input id="budgetSlider" type="range" min="0" max="6" step="1" value="${capIndex}" oninput="capIndex=+this.value;drawLab()">
 <div class="row"><small>¥0</small><small>¥24</small></div>
 <label class="check crisis"><input type="checkbox" ${lostWorker?'checked':''} onchange="lostWorker=+this.checked;drawLab()">模拟小林临时退出</label>
 <div id="insight" aria-live="polite"></div>
 <details><summary>演示规则与口径</summary><p>七位候选人、六个同时开工的工位，每人限一班。彩色连线表示选中，线中数字为单程分钟。逐店按列表顺序挑最近可用人；全局方案先补齐更多工位，再省补贴、缩短路程。资格、路程和接受补贴门槛是模拟输入。此处播放离线算好的结果，不影响真实排班或演示申请。</p></details></aside></div>
 <div class="row replay"><b>真实交易回放 · 同样 60 个工时，覆盖 625 笔交易</b>${btn('查看分日差异','evidence()','link')}</div>
 <div class="row broker"><span>补贴多花一元，平台什么时候回本？</span>${btn('投入试算','ops(0)','link')}</div>`
}
function drawLab(){
 const frames=replayFrames[lostWorker*7+capIndex], [n,cost,walk,rows]=frames[globalMode], [near,whole]=frames
 $('#strategy').innerHTML=['逐店就近','全局匹配'].map((x,i)=>btn(x,'globalMode='+i+';drawLab()',i===globalMode?'dark':'')).join('')
 $('#limitText').textContent='¥'+capIndex*4
 const workers=['小林','小许','阿哲','小方','小叶','阿禾','小麦'],shops=['山野咖啡','一炉面包','禾间餐厅','豆町食堂','小满花房','一页书店']
 const y=i=>28+i*46, z=i=>32+i*54
 let lines='',labels=''
 workers.forEach((w,i)=>{
 let r=rows.find(a=>a[0]===i)
 labels+=`<g opacity="${r?1:.52}"><circle cx="17" cy="${y(i)}" r="15" fill="var(--pine)"/><text x="17" text-anchor="middle" y="${y(i)+5}">${w[1]}</text><text x="41" y="${y(i)+5}">${lostWorker&&!i?'已退出':w}</text><circle cx="98" cy="${y(i)}" r="4" fill="var(--mint)"/></g>`
 })
 rows.forEach(([w,d,f],i)=>{
 let cy=z(i),sy=y(w),my=(cy+sy)/2
 if(w>=0){
 lines+=`<path d="M98 ${sy} C188 ${sy} 215 ${cy} 306 ${cy}" stroke="${f?'var(--sun)':'var(--mint)'}" stroke-width="2.8" fill="none" pathLength="1"/>`
 labels+=`<rect x="184" y="${my-11}" width="36" height="22" rx="8" fill="var(--pine)"/><text text-anchor="middle" x="202" y="${my+5}">${d}′</text>`
 }
 labels+=`<circle cx="306" cy="${cy}" r="4" fill="${w<0?'var(--coral)':'var(--mint)'}"/><text x="319" y="${cy+5}">${shops[i]}</text><text text-anchor="end" x="434" y="${cy+5}" style="fill:${w<0?'var(--coral)':f?'var(--sun)':'var(--mint)'}">${w<0?'缺人':f?'¥'+f:'✓'}</text>`
 })
 $('#network').innerHTML=`<div class="numbers">${[['已匹配',n+'/6'],['补贴','¥'+cost],['合计单程',walk+' 分']].map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')}</div>
 <svg role="img" aria-label="候选人到门店的匹配连线" viewBox="0 0 442 332">${lines+labels}</svg><div class="row"><small>绿线 · 无补贴　黄线 · 有补贴</small><small>路程 / 分钟</small></div>`
 $('#insight').innerHTML=`<div class="summary"><b>${whole[0]>near[0]?'全局匹配多补 '+(whole[0]-near[0])+' 班':'同样招满，少花 ¥'+(near[1]-whole[1])}</b><p>${lostWorker?'小林退出后，补齐六个工位至少要 ¥20。':'禾间餐厅改选小方，阿哲就能去豆町食堂。单店多走几分钟，整个商圈多一个选择。'}</p></div>${row('逐店就近',near[0]+'/6　¥'+near[1])}${row('全局匹配',whole[0]+'/6　¥'+whole[1])}`
}
function timeline(best,count){
 return `<section class="timeline"><b>从 ${count} 种组合里选出</b>${[0,1].map(d=>{
 let a=best.path.filter(j=>j.d===d)
 if(!a.length)return ''
 return '<div class="rail"><small>'+day[d]+'</small><div>'+a.map(j=>'<span style="left:'+((j.b-j.walk-300)/1140*100)+'%;width:'+((j.e-j.b+j.walk*2)/1140*100)+'%"><u style="inset:0 '+(j.walk/(j.e-j.b+2*j.walk)*100)+'%"></u></span>').join('')+'</div></div>'
 }).join('')}<div class="row"><small>05:00</small><small>黄色通勤 · 绿色上班</small><small>24:00</small></div></section>`
}

