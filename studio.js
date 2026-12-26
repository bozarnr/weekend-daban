let screenMode=0, hour=3, picked=-1, clockId=null, rates=[90,35,10,2], heat=true
const venues=['山野咖啡','一炉面包','禾间餐厅','豆町食堂','小满花房','一页书店'],people=['小林','小许','阿哲','小方','小叶','阿禾','小麦']
const storesXY=[[103,94],[338,67],[617,116],[585,333],[304,363],[104,290]],homesXY=[[220,131],[123,193],[498,220],[543,70],[407,298],[222,303],[335,170]]
function stopClock(){clearInterval(clockId);clockId=null}
function switchLab(i){stopClock();screenMode=i;go(4)}
function studio(){
 const head='<div class="row studiohead"><h2>大学城调度室</h2><div class="seg">'+['商圈地图','匹配连线','经营试算'].map((x,i)=>btn(x,'switchLab('+i+')',i===screenMode?'dark':'')).join('')+'</div></div>'
 if(screenMode===1)return head+lab()
 return head+`<div class="console stage"><section id="scene" class="board">
 <div class="row"><b id="readout"></b><small>情景模拟 · 非实时</small></div>
 <div id="view"></div>
 <div id="scrubber"><div id="hist"></div>
 <input aria-label="模拟时刻" id="hour" type="range" min="0" max="13" value="${hour}" oninput="jump(+this.value)">
 <div class="row times"><small>08:00</small><small>午高峰</small><small>下午茶</small><small>晚高峰</small><small>21:00</small></div></div>
 <div class="row control">${btn('▶ 播放全天','playDay()','yellow play')}${btn('回到午高峰','jump(3)','jump')}${screenMode?'':btn(heat?'关闭热区':'显示热区','heat=!heat;this.textContent=heat?&quot;关闭热区&quot;:&quot;显示热区&quot;;paint()','jump')}</div></section>
 <aside class="knobs"><div id="score"></div>
 <div class="seg" id="methods"></div>
 <div class="row"><b>单时段补贴上限</b><strong id="cap"></strong></div>
 <input aria-label="单时段预算" type="range" min="0" max="6" value="${capIndex}" oninput="capIndex=+this.value;paint()">
 <div class="row"><small>¥0</small><small>¥24</small></div>
 <label class="check crisis"><input type="checkbox" ${lostWorker?'checked':''} onchange="lostWorker=+this.checked;paint()">模拟小林临时退出</label>
 ${screenMode?rates.map((v,i)=>`<div class="row"><label for="r${i}">${['完工概率','下次复购概率','单班服务费','单班履约成本'][i]}</label><b id="v${i}"></b></div><input id="r${i}" type="range" min="0" max="${[100,100,25,12][i]}" value="${v}" oninput="rates[${i}]=+this.value;paint()">`).join(''):''}
 <div id="response"></div><div class="actions">${btn(screenMode?'回到地图':'查看经营试算','switchLab('+(screenMode?0:2)+')','dark')}${btn('恢复默认','restoreScene()','light')}</div>
 <details><summary>推演假设</summary><p>14 个独立时刻，不累计订单。每店最多一个新增工位，同一时刻每人只接一班。步行、可用性和接班门槛均模拟；连线不代表导航。先按店序就近邀请，或全局优先多补工位，再节省补贴和路程。匹配不等于实际到岗。</p></details></aside></div>
 <div class="row replay"><b>对照真实记录 · 烘焙店的 60 小时用工</b>${btn('看订单回放','evidence()','link')}</div><div class="row broker"><span>活动要多久才能回本？</span>${btn('投入试算','ops(0)','link')}</div>`
}
function restoreScene(){rates=[90,35,10,2];capIndex=2;lostWorker=0;globalMode=1;hour=3;picked=-1;heat=true;switchLab(screenMode)}
function jump(i){stopClock();hour=i;paint()}
function playDay(){
 if(clockId){stopClock();paint();return}
 hour=0;paint()
 clockId=setInterval(()=>{if(page!==4||!$('#view'))return stopClock();if(hour===13){stopClock();paint();return}hour++;paint()},1450)
 $('.play').textContent='Ⅱ 暂停'
}
function inspectShop(i){stopClock();picked=picked===i?-1:i;paint()}
function street(needs,away,rows){
 let lines='',pins='',halos=''
 storesXY.forEach(([x,y],i)=>{
 let [w,t,f]=rows[i],open=needs.includes(String(i)),hue=!open?'#73867c':w<0?'#be4020':f?'#ffcf35':'#125a44'
 if(heat&&open)halos+='<circle cx="'+x+'" cy="'+y+'" r="'+(w<0?106:84)+'" fill="url(#'+(w<0?'hot':'ok')+')"/>'
 if(w>=0){
 let [u,v]=homesXY[w],d='M'+u+' '+v+' Q'+(x+u)/2+' '+(y+v-64)/2+' '+x+' '+y
 lines+='<g opacity="'+(picked<0||picked===i?1:.26)+'"><path d="'+d+'" fill="none" stroke="#fff" stroke-width="9"/><path d="'+d+'" fill="none" stroke="'+(f?'#d58e00':'#127859')+'" stroke-width="5" stroke-dasharray="10 5" class="route"/></g>'
 }
 pins+=`<g role="button" aria-label="${venues[i]}" tabindex="0" onclick="inspectShop(${i})" onkeydown="if(event.key==='Enter')inspectShop(${i})" transform="translate(${x} ${y})" class="shopPin">
 ${picked===i?'<circle r="31" fill="none" stroke="#132e25" stroke-width="3"/>':''}
 <circle r="21" fill="${hue}" stroke="white" stroke-width="4"/><text y="7" fill="${f?'#192c26':'white'}" font-size="22">${!open?'–':w<0?'!':f?'¥':'✓'}</text>
 <rect x="-54" y="24" rx="9" width="108" height="30" fill="#fffef7"/><text y="46" font-size="20" fill="#213b30">${venues[i]}</text></g>`
 })
 return `<svg class="town" viewBox="0 0 720 440" aria-label="大学城学生与用工门店示意图"><defs>
 <pattern id="blocks" width="87" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)"><rect width="87" height="64" fill="#f9f8eb"/><rect x="3" y="3" width="81" height="58" rx="9" fill="#e6e6d8"/><path d="M14 22h34m10 0h12M14 43h56" stroke="#d5d7c8" stroke-width="13"/></pattern>
 ${['ok','hot'].map((k,i)=>'<radialGradient id="'+k+'"><stop stop-color="'+(i?'#ff5120':'#30be78')+'" stop-opacity=".85"/><stop offset="1" stop-color="'+(i?'#ff5120':'#30be78')+'" stop-opacity="0"/></radialGradient>').join('')}</defs>
 <rect width="720" height="440" fill="url(#blocks)"/><path d="M-20 374Q170 250 390 358T750 181" stroke="#a4d9e8" fill="none" stroke-width="38"/>
 <path d="M10 0H155L102 54 0 96ZM720 293 617 440H720Z" fill="#badfae"/>
 <path d="M-10 186L730 67M158 -40L260 470M468 -20L553 445M-10 275L720 212" stroke="#fffefa" stroke-width="17" fill="none"/>
 <g transform="rotate(-9 365 220)"><rect x="240" y="130" width="235" height="165" rx="24" fill="#c4dbb4" stroke="#fff" stroke-width="7"/><rect x="259" y="154" width="63" height="111" rx="31" fill="#a3cfad" stroke="#fff" stroke-width="3"/><path d="M260 210h62" stroke="white" stroke-width="2"/><path d="M355 159h96v24h-96zm0 87h96v24h-96z" fill="#e6eece"/><text x="395" y="219" fill="#5b7759" font-size="21">东校区</text></g>
 ${halos+lines}
 ${homesXY.map(([x,y],i)=>away.includes(String(i))||!i&&lostWorker?'':'<g transform="translate('+x+' '+y+')"><circle r="17" stroke="white" stroke-width="3" fill="#243d35"/><text y="6" fill="white" font-size="18">'+people[i][1]+'</text></g>').join('')}
 ${pins}</svg>
 <div class="legend"><span>✓ 已配</span><span>¥ 补贴</span><span>! 缺人</span><span>– 暂无需求</span></div>`
}
function economy(pair){
 const [done,repeat,fee,service]=rates, cost=fee-service
 const profit=([n,c])=>num(done/100*(n*cost-c+n*repeat/100*cost))
 rates.forEach((x,i)=>$('#v'+i).textContent=i<2?x+'%':'¥'+x)
 let a=pair[globalMode],flow=profit(a),base=profit(pair[0]),terms=[a[0]*fee,-a[0]*service,-a[1],a[0]*repeat/100*cost].map(v=>num(v*done/100))
 let max=Math.max(1,...terms.map(Math.abs))
 return `<div class="gross"><small>本时段预期贡献 · 含一次复购</small><strong>¥${flow}</strong><span>比逐店就近 ${num(flow-base)>=0?'+':''}${num(flow-base)} 元</span></div>
 ${terms.map((v,i)=>`<div class="cash"><div class="row"><b>${['服务费收入','履约成本','完工补贴','下次复购贡献'][i]}</b><span>${v>0?'+':''}${v}</span></div><div><div style="width:${Math.abs(v)/max*100}%;background:var(${v<0?'--coral':'--mint'})"></div></div></div>`).join('')}
 <small>按完工收取服务费并支付成本和补贴。复购最多计一次，假设无需再次补贴。非实际利润。</small>`
}
function paint(){
 let [needs,away,frames]=scenes[hour],pair=frames[lostWorker*7+capIndex], [n,c,w,rows]=pair[globalMode]
 $('#readout').textContent='周六 '+time(480+hour*60)+' · '+(hour<3?'早市':hour<6?'午高峰':hour<9?'下午茶':hour<12?'晚高峰':'收店前')
 $('#view').innerHTML=screenMode?economy(pair):street(needs,away,rows)
 $('#hour').value=hour;$('.play').textContent=clockId?'Ⅱ 暂停':'▶ 播放全天'
 $('#hist').innerHTML=scenes.map(([d,,f],i)=>'<button aria-label="'+(i+8)+'点" onclick="jump('+i+')" class="'+(i===hour?'here':'')+'"><span style="height:'+d.length*6+'px"><u style="height:'+f[lostWorker*7+capIndex][globalMode][0]*6+'px"></u></span></button>').join('')
 $('#score').innerHTML='<div class="numbers">'+[['匹配工位',n+'/'+needs.length],['补贴额','¥'+c],['剩余缺口',needs.length-n]].map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div>'
 $('#methods').innerHTML=['逐店就近','全局匹配'].map((x,i)=>btn(x,'globalMode='+i+';paint()',i===globalMode?'dark':'')).join('')
 $('#cap').textContent='¥'+capIndex*4
 let [a,b]=pair,focus=picked<0?rows.findIndex(([w],i)=>w<0&&needs.includes(String(i))):picked
 if(focus===-1)focus=rows.findIndex(([w])=>w>=0)
 if(focus===-1)focus=Number(needs[0])
 let [id,t,f]=rows[focus]
 $('#response').innerHTML=(screenMode?'':'<div class="focus"><b>'+venues[focus]+'</b><p>'+(!needs.includes(String(focus))?'当前时段不需要加人。':id<0?'还缺 1 人，试试调整预算或换种匹配方式。':people[id]+' · 步行 '+t+' 分钟 · '+(f?'完工补 ¥'+f:'无需补贴'))+'</p><small>点地图上的店名，可查看人选</small></div>')+
 row('逐店就近',a[0]+' 人 / ¥'+a[1])+row('全局匹配',b[0]+' 人 / ¥'+b[1])+'<p class="delta">'+(b[0]>a[0]?'全局匹配多补 '+(b[0]-a[0])+' 个工位':b[1]<a[1]?'匹配人数相同，少花 ¥'+(a[1]-b[1]):'这档预算下，两种分配的工位数和补贴相同。')+'</p>'
}
function choices(opts,base){
 if(!opts.length)return ''
 const gap=x=>Math.max(0,s.goal-base-x.gross)
 let a=['达标最快','少走路','多赚钱'].map((title,i)=>{
 let p=opts.slice().sort((x,y)=>gap(x)-gap(y)||(i===0?x.cost-y.cost:i===1?x.walk-y.walk:y.gross-x.gross)||y.gross-x.gross||x.cost-y.cost)[0]
 return btn('<span>'+title+'</span><strong>¥'+num(base+p.gross)+'</strong><small>'+Math.floor(p.cost/60)+'时'+p.cost%60+'分</small><small>步行 '+p.walk+' 分</small>','planTab='+i+';plans()',i===planTab?'chosen':'')
 })
 return '<div class="choices">'+a.join('')+'</div>'
}


