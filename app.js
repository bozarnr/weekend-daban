const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const icon=(k,n=18)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+icons[k].map(([tag,p])=>'<'+tag+' '+Object.entries(p).map(([a,v])=>a+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const btn=(text,fn,cls='',aria='')=>`<button type="button" class="${cls}" onclick="${fn}" ${aria?'aria-label="'+aria+'"':''}>${text}</button>`
const num=x=>Math.round(x*100)/100, pad=x=>String(x).padStart(2,'0'),time=x=>pad(Math.floor(x/60))+':'+pad(x%60)
const mins=str=>{let [h,m]=str.split(':');return +h*60+ +m}
let sat=new Date();sat.setDate(sat.getDate()+(6-sat.getDay())%7)
let sun=new Date(sat);sun.setDate(sat.getDate()+1)
const dates=[sat,sun].map(d=>d.getMonth()+1+'月'+d.getDate()+'日'), day=['周六','周日']
const key='daban6-'+sat.getFullYear()+dates[0]
const seed=[
[8,'咖啡店吧台助手','山野咖啡','东门 · 梧桐路 16 号',0,14,18,28,10,2,'整理杯具、打包外带饮品，忙时帮忙叫号。店员负责萃取，提前教你看单。','需站立，穿防滑鞋'],
[3,'书店理货员','一页书店','北门 · 观澜街 28 号',1,9,12,30,8,1,'按书脊编号把新到的书放回书架，整理阅读区，帮读者找书。','可轮休，不搬重箱'],
[22,'花店打包助手','小满花房','南门 · 青年里 1 层',0,13,17,32,15,3,'修剪花脚、配好包装纸和丝带，按订单核对花束。花艺师现场带教。','接触花粉，提供手套'],
[2,'面包房装袋员','一炉面包','东门 · 梧桐路 22 号',1,8,12,26,6,2,'给冷却的面包装袋贴签，帮忙补齐货架。','需站立，提供围裙'],
[5,'音乐节检票员','回声现场','西门 · 星河广场',0,17,21,35,18,4,'核对电子票，给观众佩戴手环，引导分区入场。','户外站立，环境较嘈杂'],
[13,'宴会摆台员','禾间餐厅','北门 · 河畔路 3 号',1,15,19,32,16,3,'按座位表摆放名牌和餐具，协助开场前的最后检查。','需有服务经验',1],
[20,'快闪店收银员','日常商店','南门 · 青年里 2 层',0,9,12,30,12,1,'使用收银机扫码，核对库存和收据，打包售出商品。','需有收银经验',1],
[4,'市集摊位助手','田野周集','东门 · 周末市集',0,8,11,28,5,3,'摆放果蔬、更新价签、整理空篮。','户外，偶尔搬箱'],
[17,'阅读会签到员','晚风读书会','北门 · 文化中心',1,14,17,27,9,1,'核对参与名单、发放座位卡，结束后收回问卷。','可坐班，室内'],
[14,'晚餐传菜员','豆町食堂','东门 · 美食街 8 号',0,18.5,21.5,34,7,3,'对照桌号传菜、补充餐具，协助收台。','需走动，包晚餐'],
[6,'展览接待员','白墙画廊','西门 · 艺术街 6 号',0,14,17,35,22,2,'发放导览册，提醒观众展厅拍照规则。','可轮休，有座椅'],
[7,'婚礼现场布置','序言婚礼','北门 · 湖畔酒店',1,9,13,38,25,2,'跟着布置师铺设桌布、摆放花艺和席位卡。','需有活动经验',1],
[1,'手冲体验课助教','山野咖啡','东门 · 梧桐路 16 号',1,13,16,36,10,1,'准备滤纸和器具，协助学员使用手冲壶。','需有咖啡经验',1],
[9,'餐厅迎宾','青禾小馆','西门 · 广场 3 层',0,11,14,30,13,2,'登记排队人数，按桌型引导入座。','需站立，包午餐'],
[23,'毕业活动摄影','光圈工作室','南门 · 青年中心',1,16,19,55,14,1,'拍摄社团集体照，当场交付原片。','需摄影经验，自备相机',1],
[12,'自习室值班','拾光自习室','东门 · 梧桐路 5 号',1,18,21,24,5,1,'核销座位预约，检查灯光和插座，提醒按时闭店。','可坐班，室内']
].map(([pic,title,shop,addr,d,b,e,rate,walk,cap,desc,tip,exp=0],id)=>({id,pic,title,shop,addr,d,b:b*60,e:e*60,rate,walk,cap,desc,tip,exp,used:id===4?4:cap-1,wait:id===0,st:''}))
const initial=()=>({jobs:structuredClone(seed),fav:[],goal:200,windows:[[480,1260],[480,1260]],limit:20,notes:[],read:0,name:'小林',skill:'有校园活动志愿服务经验，周末时间稳定',review:{}})
let s=JSON.parse(localStorage.getItem(key)||'null')||initial(),page=0,filter=0,query='',sort=0,maxwalk=60,minrate=0,nofull=false,beginner=false,shopTab=0,planTab=0
const jobs=()=>s.jobs,find=id=>jobs().find(j=>j.id===id), pay=j=>num((j.e-j.b)*j.rate/60),when=j=>day[j.d]+' '+time(j.b)+'–'+time(j.e), span=j=>num((j.e-j.b)/60),locked=j=>['已录用','已到岗','待结算','已结算'].includes(j.st),active=j=>locked(j)||j.st==='待确认',total=a=>num(a.reduce((t,j)=>t+pay(j),0)),full=j=>j.used>=j.cap
const overlap=(a,b)=>a.d===b.d&&a.id!==b.id&&a.b-a.walk<b.e+b.walk&&b.b-b.walk<a.e+a.walk
const conflict=j=>jobs().find(o=>locked(o)&&overlap(o,j))
const fits=j=>{let w=s.windows[j.d];return w&&j.b-j.walk>=w[0]&&j.e+j.walk<=w[1]}
const save=()=>localStorage.setItem(key,JSON.stringify(s))
let timer
function toast(msg){clearTimeout(timer);let t=$('#toast');(dialog.open?dialog:document.body).append(t);t.textContent=msg;t.classList.add('show');timer=setTimeout(()=>t.classList.remove('show'),2600)}
const dialog=$('dialog')
function hide(){if($('#toast'))document.body.append($('#toast'));dialog.close()}
function modal(title,body,wide=false){if(clockId){stopClock();if($(".play"))$(".play").textContent="▶ 播放全天"}
 if($('#toast'))document.body.append($('#toast'));dialog.className=wide?'wide':'';dialog.innerHTML=`<div class="mh row"><h2>${title}</h2>${btn(icon('X',21),'hide()','round','关闭')}</div><div class="mb">${body}</div>`
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
dialog.onclick=e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hide()}}
function update(msg){save();hide();render();if(msg)toast(msg)}
function note(msg){s.notes.unshift(msg);update(msg)}
function go(p){stopClock();page=p;hide();render();window.scrollTo(0,0)}
const nav=['找兼职','我的班次','收藏夹','调度演示']
const logo='<svg width="37" height="37" viewBox="0 0 40 40"><rect x="1" y="1" width="38" height="38" rx="13" fill="#ffda36"/><path d="M23 5 8 23h10l-2 12 16-19H21z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="currentColor"/></svg>'
function render(){
 $('header').innerHTML=`<div class="wrap bar">${btn(logo+'周末搭班','go(0)','logo')}<nav>${(page===3?['商家工作台']:nav).map((x,i)=>btn(x+(i===1&&jobs().some(active)?'<i></i>':''),'go('+(page===3?3:i===3?4:i)+')',page===(i===3?4:i)||page===3?'current':'')).join('')}</nav>
 <div class="tools">${btn(icon(page===3?'UserRound':'Store')+(page===3?'学生端':'商家端')+icon('ArrowLeftRight',14),page===3?'go(0)':'go(3)','role')}${btn(icon('Bell',21)+(s.notes.length>s.read?'<i></i>':''),'messages()','bell','消息')}${btn(esc(s.name.slice(-1)),'profile()','avatar','个人设置')}</div></div>`
 $('main').innerHTML=page===0?home():page===3?merchant():page===4?studio():mine();if(page===0)results();if(page===4)screenMode===1?drawLab():paint()
 $('footer').innerHTML=`<div class="wrap row"><small>周末搭班 · 大学城体验版　商户与班次均为模拟，仅保存在本机</small><div>${btn('设计思考','research()')}${btn('平台试算','ops()')}${btn('使用说明','guide()')}${btn('重置体验','resetAsk()')}</div></div>`
}
const windowText=()=>s.windows.map((w,i)=>w?day[i]+' '+time(w[0])+'–'+time(w[1]):'').filter(Boolean).join(' / ')
function home(){
 return `<section class="hero"><div class="eyebrow">${icon('MapPin',17)}大学城 · 东校区 <em></em> ${dates[0]} — ${dates[1]}</div>
 <h1><span>这个周末，</span>想赚多少？</h1>
 <div class="planbar">${btn('目标 <strong>¥ '+s.goal+'</strong>'+icon('Pencil',15),'prefs()','money')}${btn(icon('CalendarDays')+ (s.windows.every(Boolean)?'周六、周日':s.windows[0]?'周六':'周日')+icon('ChevronDown',15),'prefs()','dates')}${btn('帮我排班 '+icon('ArrowRight',19),'plans()','dark')}</div>${btn("看商圈调度 "+icon("ArrowUpRight",15),"switchLab(0)","tour")}</section>${ribbon()}
 <div class="listhead row"><h2>附近的班次 <small id="count"></small></h2><label class="search">${icon('Search')}<input placeholder="搜索岗位、店名或地点" aria-label="搜索" value="${esc(query)}" oninput="query=this.value;results()"></label></div>
 <div class="row filters"><div id="tabs"></div><div class="sort">${icon('ArrowUpDown',16)}<select aria-label="排序" onchange="sort=+this.value;results()">${['综合排序','时薪最高','路程最短','总收入最高','最早开班'].map((v,i)=>`<option value="${i}" ${sort===i?'selected':''}>${v}</option>`).join('')}</select>${btn(icon('SlidersHorizontal',17)+'筛选'+(maxwalk<60||minrate||nofull||beginner?'<i></i>':''),'filters()','filter')}</div></div>
 <div id="results"></div>`
}
function filtered(){
 let a=jobs().filter(j=>(!filter||filter<=2&&j.d===filter-1||filter===3&&!j.exp||filter===4&&j.walk<=10||filter===5&&fits(j)&&j.walk<=s.limit)&&[j.shop,j.title,j.addr,j.desc].join('').includes(query.trim())&&j.walk<=maxwalk&&j.rate>=minrate&&(!nofull||!full(j))&&(!beginner||!j.exp))
 return sort?a.sort([null,(a,b)=>b.rate-a.rate,(a,b)=>a.walk-b.walk,(a,b)=>pay(b)-pay(a),(a,b)=>a.d-b.d||a.b-b.b][sort]):a
}
function results(){
 if(page!==0)return
 let a=filtered()
 $('#tabs').innerHTML=['全部','周六','周日','新手友好','步行10分钟内','符合我的空档'].map((v,i)=>btn(v,'filter='+i+';results()',filter===i?'on':'')).join('')
 $('#count').textContent=a.length+' 个';$('#results').innerHTML=grid(a)
}
const empty=(a,b,f)=>`<div class="empty">${icon('CalendarRange',36)}<h3>${a}</h3>${btn(b,f,'yellow')}</div>`
function clearFilters(){filter=sort=minrate=0;maxwalk=60;query='';nofull=beginner=false;go(0)}
function grid(a){return a.length?'<div class="grid">'+a.map(card).join('')+'</div>':empty('没找到合适的班次，换个条件试试','查看全部班次','clearFilters()')}
function heart(j){return btn(icon('Heart',19),'fav('+j.id+')','heart '+(s.fav.includes(j.id)?'liked':''),s.fav.includes(j.id)?'取消收藏':'收藏')}
function fav(id){let has=s.fav.includes(id);s.fav=has?s.fav.filter(x=>x!==id):s.fav.concat(id);save();render();toast(has?'已移出收藏夹':'已收藏，可在收藏夹查看')}
function card(j){
 return `<article><div class="photo"><img src="${j.pic}.jpg" alt="${esc(j.shop)}" loading="${j.id<4?'eager':'lazy'}"><span class="tag">${j.st|| (full(j)?'可候补':j.exp?'需经验':j.id===0&&j.cap-j.used===1?'急招 1 人':j.id===2?'当日结算':'新手友好')}</span>${heart(j)}</div>
 <div class="cardbody"><div class="row"><h3>${btn(esc(j.title),'detail('+j.id+')','stretched')}</h3><strong class="price"><b>¥</b>${j.rate}<small>/时</small></strong></div>
 <p>${esc(j.shop)}<em></em>${icon('Footprints',15)} 步行 ${j.walk} 分钟</p>
 <div class="row bottomline"><span>${icon('Clock3',16)}${when(j)}</span><b>约 ¥${pay(j)}</b></div></div></article>`
}
function filters(){
 modal('筛选班次',`<label>单程步行上限（分钟）<input id="dist" type="number" min="1" max="60" value="${maxwalk}"></label><label>最低时薪（元）<input id="rate" type="number" min="0" value="${minrate}"></label><label class="check"><input id="newbie" type="checkbox" ${beginner?'checked':''}>接受零经验</label><label class="check"><input id="open" type="checkbox" ${nofull?'checked':''}>只看未满员</label><div class="actions">${btn('重置全部','clearFilters()','light')}${btn('查看班次','applyFilters()','yellow')}</div>`)
}
function applyFilters(){
 if(!$('#dist').value||!$('#dist').reportValidity()||!$('#rate').reportValidity())return
 maxwalk=+$('#dist').value;minrate=+$('#rate').value;nofull=$('#open').checked;beginner=$('#newbie').checked;update()
}

const row=(a,b)=>`<div class="row line"><span>${a}</span><b>${b}</b></div>`
const actions=(...args)=>'<div class="actions">'+args.join('')+'</div>'
const mini=j=>`<div class="mini"><img src="${j.pic}.jpg" alt=""><div><b>${esc(j.title)}</b><small>${when(j)} · ${j.walk} 分钟路程</small></div><strong>¥${pay(j)}</strong></div>`
function detail(id){
 let j=find(id),c=conflict(j),check=full(j)?'加入候补':'报名这个班'
 let a=active(j)||['候补中','待补位'].includes(j.st)?btn('查看进度','go(1)','dark'):c?btn('查看冲突','go(1)','dark'):btn(check,'apply(['+id+'])','yellow')
 modal('班次详情',`<img class="cover" alt="" src="${j.pic}.jpg"><div class="row"><h2>${esc(j.title)}</h2><strong class="price">¥${j.rate}<small>/时</small></strong></div>
 <p>${esc(j.shop)} · ${esc(j.addr)}</p>${row(dates[j.d],when(j))}${row('从校门步行 '+j.walk+' 分钟', time(j.b-j.walk)+' 出发 · '+time(j.e+j.walk)+' 返校')}${row(span(j)+' 小时 · 完工当日结算','预计 ¥'+pay(j))}${row('已确认 '+j.used+' / '+j.cap+' 人',full(j)?'已满，候补不占用时间':'还差 '+(j.cap-j.used)+' 人')}
 <h3>到店做什么</h3><p>${esc(j.desc)}</p><p>${esc(j.tip)} · ${j.exp?'请先核对经验要求':'新手可报名'}</p>
 <div class="hint">${c?'和「'+esc(c.title)+'」的工作或通勤时间冲突。':!fits(j)||j.walk>s.limit?'超出你的排班偏好，单独报名请先核对往返时间。':'报名后等商家确认，录用才占用名额。'} 无需押金，不收中介费。</div>
 ${actions(btn(s.fav.includes(id)?'已收藏':'收藏','fav('+id+');detail('+id+')','light'),a)}`)
}
function apply(ids){
 let list=ids.map(find)
 if(list.some(j=>active(j)||conflict(j)||list.some(k=>overlap(j,k))))return toast('有重复或冲突班次，请重新选择')
 for(let j of list)j.st=full(j)?'候补中':'待确认'
 note(list.length===1?list[0].title+' · '+list[0].st:'已提交 '+list.length+' 个班次，等待各店确认')
 modal('已提交',list.map(mini).join('')+'<p>报名不等于录用。切到商家端可以处理申请，满员的班次会先排入候补。</p>'+actions(btn('我的班次','go(1)','light'),btn('切到商家端 '+icon('ArrowRight'),'shopTab=0;go(3)','yellow')))
}
function prefs(){
 modal('我能上班的时间',`<form onsubmit="setPrefs(event)"><div class="two"><label>收入目标（元）<input id="goal" type="number" value="${s.goal}" required min="1" max="9999"></label><label>单程最多走几分钟<input id="limit" type="number" value="${s.limit}" min="1" max="60" required></label></div>
 ${s.windows.map((w,i)=>`<label class="check"><input type="checkbox" id="d${i}" ${w?'checked':''}>${day[i]} · ${dates[i]}</label><div class="two"><label>最早出发<input id="start${i}" type="time" required value="${time(w?.[0]??480)}"></label><label>最晚返校<input type="time" id="end${i}" required value="${time(w?.[1]??1260)}"></label></div>`).join('')}
 <label class="check"><input id="simple" type="checkbox" ${s.simple?'checked':''}>只考虑零经验可做的班次</label>
 <div class="hint">排班默认从校门出发，每班结束后先回学校。已录用和待确认的时间会保留。</div><div class="actions"><button class="yellow">保存并看方案 ${icon('ArrowRight')}</button></div></form>`)
}
function setPrefs(e){
 e.preventDefault();let w=day.map((_,i)=>$('#d'+i).checked?[mins($('#start'+i).value),mins($('#end'+i).value)]:null)
 if(!w.some(Boolean)||w.some(x=>x&&x[1]<=x[0]))return toast('至少选一天，返校时间要晚于出发时间')
 s.ready=true;s.goal=+$('#goal').value;s.windows=w;s.limit=+$('#limit').value;s.simple=$('#simple').checked;save();render();plans()
}
function solve(){
 let reserved=jobs().filter(active),base=total(jobs().filter(locked)),need=num(s.goal-base)
 let reasons=[0,0,0,0,0]
 let a=jobs().filter(j=>{
 let r=full(j)||j.st==='待补位'?0:!fits(j)?1:j.walk>s.limit?2:s.simple&&j.exp?3:reserved.some(k=>j.id===k.id||overlap(j,k))?4:-1
 if(r!==-1)reasons[r]++
 return r<0
 }).sort((j,k)=>j.d-k.d||j.b-k.b)
 let opts=[]
 // Enumerate feasible subsets; a campus round trip separates consecutive shifts.
 function visit(i,path){
 if(path.length){
 let gross=total(path),walk=path.reduce((t,j)=>t+2*j.walk,0),cost=path.reduce((t,j)=>t+j.e-j.b,walk)
 opts.push({path,gross,walk,cost})
 }
 if(path.length===4)return
 for(let k=i;k<a.length;k++){let j=a[k];let busy=path.concat(reserved);if(busy.some(o=>overlap(j,o))||busy.filter(o=>j.d===o.d).length>=2||busy.filter(o=>j.d===o.d).reduce((t,o)=>t+o.e-o.b,j.e-j.b)>480)continue;visit(k+1,[...path,j])}
 }
 visit(0,[])
 const shortage=x=>Math.max(0,need-x.gross)
 opts.sort((x,y)=>shortage(x)-shortage(y)||(planTab===0?x.cost-y.cost:planTab===1?x.walk-y.walk:y.gross-x.gross)||y.gross-x.gross||x.cost-y.cost)
 return {opts,reasons,base,reserved}
}
function plans(){
 let {opts,reasons,base,reserved}=solve(),best=opts[0]
 let out=`<div class="row"><b>目标 ¥${s.goal} · 单程 ≤ ${s.limit} 分钟</b>${btn('改条件 '+icon('Pencil',14),'prefs()','link')}</div>
 <p>${windowText()}</p>${choices(opts,base)}`
 if(reserved.length)out+='<p>已确认 ¥'+base+'；待确认的班次只留时间，不计入收入。</p>'
 if(best){
 out+=`<div class="summary"><small>若全部录用，本周末预计</small><strong>¥${num(base+best.gross)}</strong><b>${base+best.gross>=s.goal?'已覆盖目标':'最接近目标，还差 ¥'+num(s.goal-base-best.gross)}</b><p>新增 ${best.path.length} 班 · 含往返 ${Math.floor(best.cost/60)} 小时 ${best.cost%60} 分 · 步行 ${best.walk} 分钟</p></div>`
 out+=timeline(best,opts.length);out+=best.path.map(j=>mini(j)+`<small>${esc(j.shop)} · ${time(j.b-j.walk)} 出发，${time(j.e+j.walk)} 回校 · ${j.exp?'需经验':'新手可做'}</small>`).join('')
 out+='<p>'+['达到目标后，选工作加走路总耗时最少的组合。','先尽量达标，再选来回步行最少的组合。','在可选的班次中，选预计总收入最高的组合。'][planTab]+'</p>'
 }else out+='<h3>没有可以新增的班次</h3><p>试试放宽出发、返校时间或步行上限。也可以到「我的班次」查看待确认申请。</p>'
 out+=`<details><summary>为什么这样排？共 ${opts.length} 种可行组合</summary><p>每班按往返学校预留时间。每天合计最多两班、工作 8 小时。依次排除：满员或补位中 ${reasons[0]}，不在空档 ${reasons[1]}，路太远 ${reasons[2]}，需经验 ${reasons[3]}，已占用 ${reasons[4]}。</p></details>`
 modal('周末排班',out+actions(btn('调整条件','prefs()','light'),best?btn('一起报名','apply(['+best.path.map(j=>j.id)+'])','yellow'):btn('查看全部','clearFilters()','yellow')))
}
function mine(){
 if(page===2)return '<h2 class="heading">收藏夹</h2>'+ (s.fav.length?grid(s.fav.map(find)):empty('还没有收藏的班次','去找兼职','go(0)'))
 let a=jobs().filter(j=>j.st).sort((a,b)=>a.d-b.d||a.b-b.b)
 return `<div class="row heading"><h2>我的班次</h2>${btn('再排一班','plans()','yellow')}</div><div class="stats">${[['已确认总额',total(a.filter(locked))],['其中已结算',total(a.filter(j=>j.st==='已结算'))],['待确认金额',total(a.filter(j=>j.st==='待确认'))]].map(([x,n])=>'<div><small>'+x+'</small><strong>¥'+n+'</strong></div>').join('')}</div>`+(a.length?a.map(j=>`<section class="item"><div class="row"><b>${esc(j.shop)} · ${dates[j.d]}</b><b class="status">${j.st}</b></div>${mini(j)}<small>${esc(j.addr)} · ${time(j.b-j.walk)} 出发 · ${time(j.e+j.walk)} 返校</small>
 ${actions(btn('详情','detail('+j.id+')','light'),['待确认','已录用','候补中','待补位'].includes(j.st)?btn('取消','cancelAsk('+j.id+')','light'):'',j.st==='已录用'?btn('模拟到岗','act('+j.id+',3)','yellow'):j.st==='待补位'?btn('接受补位','act('+j.id+',1)','yellow'):j.st==='已到岗'?btn('确认完工','act('+j.id+',4)','yellow'):j.st==='已结算'&&!s.review[j.id]?btn('评价','review('+j.id+')','yellow'):j.st==='待确认'||j.st==='待结算'?btn('商家处理','shopTab=0;go(3)','yellow'):'')}
 ${s.review[j.id]?'<p>我的评价：'+esc(s.review[j.id])+'</p>':''}</section>`).join(''):empty('还没报名，先看看附近的班次','去找兼职','go(0)'))
}
function cancelAsk(id){
 let j=find(id);modal('取消 '+esc(j.title)+'？','<p>'+(locked(j)?'名额会立即释放，商家可邀请候补。':'将撤回本次申请。')+'</p>'+actions(btn('再想想','hide()','light'),btn('确认取消','act('+id+',0)','yellow')))
}
function review(id){modal('这班做得怎么样？','<label>记录工作体验<textarea id="review" maxlength="100" placeholder="工作内容、带教、结算…"></textarea></label>'+actions(btn('提交评价','sendReview('+id+')','yellow')))}
function sendReview(id){if(!$('#review').value.trim())return toast('请先写下体验');s.review[id]=$('#review').value;update('评价已保存')}
function act(id,action){
 let j=find(id)
 if(action===1){
 if(full(j)||conflict(j))return toast('名额已满或已有时间冲突')
 j.used++;if(full(j)&&j.alt==="等待回复")j.alt="已满，邀请结束";j.st='已录用'
 for(let o of jobs())if(overlap(j,o)&&['待确认','待补位','候补中'].includes(o.st))o.st='冲突已撤回'
 }else if(action===0){if(locked(j))j.used--;j.st='已取消'}
 else j.st=['','','未录用','已到岗','待结算','已结算','待补位'][action]
 note(j.title+' · '+j.st)
}

function merchant(){
 let items=jobs().filter(j=>shopTab===0||shopTab===1&&['待确认','待结算','候补中'].includes(j.st)||shopTab===2&&!full(j)||shopTab===3&&j.mine)
 let priority=j=>['待确认','待结算','候补中','已取消','待补位','已录用','已到岗'].indexOf(j.st)+1||10
 items.sort((a,b)=>priority(a)-priority(b))
 return `<div class="row heading"><h2>周末用工</h2>${btn(icon('Plus')+'发布班次','publish()','yellow')}</div>
 <div class="row replay"><b>烘焙店多排一个人，几点来？</b>${btn("看订单回放","evidence()","link")}</div><p>商家体验模式 · 代管各演示门店，切换学生端可报名。</p><div class="row broker"><span>平台视角 · 这周补贴放在哪？</span>${btn('投入试算 '+icon('ArrowUpRight',16),'ops()','link')}</div><p></p>
 <div class="stats">${[['待确认',jobs().filter(j=>j.st==='待确认').length],['尚缺人数',jobs().reduce((t,j)=>t+j.cap-j.used,0)],['待结算',jobs().filter(j=>j.st==='待结算').length]].map(([x,n])=>'<div><small>'+x+'</small><strong>'+n+'</strong></div>').join('')}</div>
 <div class="seg">${['全部班次','待处理','未招满','我发布的'].map((x,i)=>btn(x,'shopTab='+i+';render()',shopTab===i?'dark':'')).join('')}</div>
 ${items.length?items.map(j=>`<section class="item"><div class="row"><b>${esc(j.shop)}</b><span class="status">${j.used}/${j.cap} 已确认</span></div>
 ${mini(j)}<small>满员预算 ¥${num(pay(j)*j.cap)} · ${full(j)?'已满员':'还差 '+(j.cap-j.used)+' 人'} · ${j.exp?'需相关经验':'可带教'}</small>
 ${j.st?`<div class="candidate"><b>${esc(s.name)} · ${j.st}</b><p>${esc(s.skill)} · 从校门步行 ${j.walk} 分钟</p>${j.st==='待确认'?actions(btn('婉拒','act('+j.id+',2)','light'),btn('确认录用','act('+j.id+',1)','yellow')):j.st==='待结算'?actions(btn('确认结算 ¥'+pay(j),'act('+j.id+',5)','yellow')):j.st==='候补中'&&!full(j)?actions(btn('邀请补位','act('+j.id+',6)','yellow')):''}${s.review[j.id]?'<p>收到评价：'+esc(s.review[j.id])+'</p>':''}</div>`:''}
 ${j.wait||j.alt?'<div class="candidate"><b>陈同学 · '+(j.alt||'自愿候补')+'</b><p>做过吧台打包，住在东门附近，接到通知后 15 分钟可到。</p>'+(!full(j)&&!j.alt&&j.st!=='待确认'?btn('邀请候补','backup('+j.id+')','light'):j.alt==='等待回复'?btn('模拟对方接受','backup('+j.id+')','yellow'):'')+'</div>':''}
 ${j.used>(locked(j)?1:0)+(j.alt==='已补位'?1:0)?actions(btn('模拟一人临时退出','loss('+j.id+')','light')):''}</section>`).join(''):empty('这里暂时没有班次','发布新班次','publish()')}`
}
function loss(id){let j=find(id);j.used--;note(j.title+' · 有人退出，空出 1 个名额')}
function backup(id){let j=find(id);if(full(j))return toast('已满员');if(j.alt==="等待回复"){j.used++;j.alt='已补位';if(full(j)&&['待确认','待补位'].includes(j.st))j.st='候补中'}else j.alt='等待回复';note(j.title+' · 陈同学'+j.alt)}
function publish(){
 modal('发布周末班次',`<form onsubmit="createJob(event)" oninput="budget()">
 <div class="two"><label>店名<input required name="shop" maxlength="16" value="梧桐书屋"></label><label>岗位<input required name="title" maxlength="12" value="图书整理员"></label></div>
 <label>门店地址<input required name="addr" value="东门 · 梧桐路 3 号" maxlength="40"></label>
 <div class="two"><label>日期<select name="d"><option value="0">周六</option><option value="1" selected>周日</option></select></label><label>步行分钟<input required name="walk" type="number" min="1" max="60" value="8"></label>
 <label>开始<input required name="b" type="time" min="06:00" max="22:00" value="10:00"></label><label>结束<input required name="e" type="time" min="06:00" max="23:00" value="13:00"></label>
 <label>时薪（元）<input name="rate" type="number" required min="1" max="500" value="30"></label><label>人数<input name="cap" type="number" required min="1" max="50" value="2"></label></div>
 <label>工作内容与要求<textarea required name="desc" maxlength="160">按编号整理书架，协助读者寻找图书。</textarea></label>
 <label class="check"><input name="exp" type="checkbox">需要相关经验</label>
 <div class="hint" id="budget"></div><div class="actions"><button class="yellow">确认发布</button></div></form>`);budget()
}
function draft(){
 let j=Object.fromEntries(new FormData($('dialog form')))
 for(let k of ['b','e'])j[k]=mins(j[k])
 for(let k of ['d','walk','cap','rate'])j[k]=+j[k]
 return j
}
function budget(){let j=draft();$('#budget').textContent=span(j)>0&&span(j)<=8?'每人 ¥'+pay(j)+' · 预计用工总额 ¥'+num(pay(j)*j.cap)+' · 当日结算':'单班请控制在 8 小时以内，结束需晚于开始'}
function createJob(e){
 e.preventDefault();let j=draft()
 if(!(span(j)>0&&span(j)<=8))return toast('请核对工作时间')
 if([j.title,j.shop,j.addr,j.desc].some(x=>!x.trim()))return toast('请填写完整信息')
 jobs().unshift({...j,id:Date.now(),pic:/书/.test(j.title)?17:/咖啡/.test(j.title)?1:20,used:0,st:'',mine:true,tip:'按店内分工，完工当日结算'})
 shopTab=3;note('已发布 '+j.title);filter=sort=minrate=0;query='';beginner=nofull=false;maxwalk=60
}
function messages(){s.read=s.notes.length;save();render();modal('消息',s.notes.length?s.notes.map(x=>'<p class="line">'+esc(x)+'</p>').join(''):'<p>还没有消息。报名和录用后，进度会出现在这里。</p>')}
function profile(){
 modal('学生档案',`<label>昵称<input id="name" maxlength="8" value="${esc(s.name)}"></label><label>想告诉店长的经验<textarea id="skills" maxlength="100">${esc(s.skill)}</textarea></label><p>大学城 · 东校区，所有路程从校门算起。体验时请使用虚构资料。</p>${actions(btn('重置体验','resetAsk()','light'),btn('保存','setProfile()','yellow'))}`)
}
function setProfile(){if(!$('#name').value.trim())return toast('请填写昵称');s.name=$('#name').value.trim();s.skill=$('#skills').value.trim();update('档案已保存')}
function resetAsk(){modal('恢复初始体验？','<p>本机的申请、收藏、新增班次和设置将清空。</p>'+actions(btn('保留','hide()','light'),btn('确认重置','resetAll()','yellow')))}
function resetAll(){s=initial();shopTab=planTab=0;save();clearFilters()}
function guide(){modal('怎样体验周末搭班？',`<h3>把岗位拆成一班一班的工作</h3><p>店里可能只缺午高峰两小时，学生却要花半天问清在哪、几点、到手多少。这里直接列出单班总额、往返时间和还缺几人。</p>
 <h3>先算回不回得来，再比钱</h3><p>点「帮我排班」。同样赚到 200 元，可以挑花时间最少的，也可以挑走路最少的。来不及回校的班次直接排除，差多少钱也照实显示。</p>
 <h3>报名不锁人，录用才占位</h3><p>一起报名后切到商家端，店长看经验和到店时间再确认。某班录用后，其他撞时间的申请自动撤回，减少重复占位。班次满了可以自愿候补，商家发邀请，学生接受后才算补齐。</p>
 <h3>试一次临时缺人</h3><p>在商家端找到山野咖啡，邀请陈同学候补，再模拟他接受。也可以报名已满的音乐节，在商家端模拟有人退出，邀请自己补位，再回学生端接受。</p>
 <small>体验版只在当前浏览器演示，无真实招聘、付款或外部消息。步行时间为示例值，图片来自 Unsplash。</small>`)}
render()

const samples=[[500,10,4,10,2,20,32],[100,3,0,10,2,20,25]]
let mode=1
function ops(i=mode){
 mode=i
 let vals=s.ops?.[i]||samples[i]
 modal('平台投入试算',`<small>假设数据 · 按每周 40 个待补工位试算，不影响演示订单</small>
 <div class="seg">${['推广期','常态期'].map((x,n)=>btn(x,'ops('+n+')',n===mode?'dark':'')).join('')}</div>
 <div class="hint">${mode?'只补临近开班还缺人的工位。先看减掉补贴后，学生和商家还愿不愿意回来。':'先让第一批学生和门店愿意试一次。只奖励首个完成的工位，报名不发钱。'}</div>
 <div id="estimate"></div>
 <form id="trial" oninput="calc()" onsubmit="event.preventDefault();saveOps()"><div class="two">${['每周预算（元）','学生每班奖励','门店每班减免','每班服务费','每班履约成本','无活动完工数','有活动完工数'].map((x,n)=>`<label>${x}<input type="number" required min="0" max="${n>4?40:99999}" value="${vals[n]}"></label>`).join('')}</div>
 <small>一人完成一个班记一次。增量为同等规模下活动组和对照组的差；实际应按相似商圈、时段做对照。改变奖励不会自动假设完工数上升。</small>
 <div class="actions">${btn('恢复示例','restoreOps()','light')}<button class="yellow">保存本机参数</button></div></form>`)
 calc()
}
function trial(){return $$('#trial input').map(x=>+x.value)}
function calc(){
 let [budget,reward,cut,fee,cost,old,now]=trial(),n=now-old,unit=reward+cut,out=now*unit,margin=now*(fee-cost)-out,delta=margin-old*(fee-cost)
 let err=!$('#trial').checkValidity()?'检查输入，完工数需在 0–40 之间。':cut>fee?'门店减免超过服务费，请降低减免。':''
 let msg=out>budget?'超出预算 ¥'+(out-budget)+'，最多补 '+Math.floor(budget/unit)+' 个工位。':n<=0?'没有新增完工，建议暂停活动。':delta<0?'按同样的单班贡献估算，只算活动额外带来的复用，不含原本就会完成的订单。':'相比不做活动，多贡献 ¥'+delta+'。'
 $('#estimate').innerHTML=err?'<p>'+err+'</p>':row('补贴支出 / 周预算','¥'+out+' / ¥'+budget)+row('每多完成一班的补贴',n>0?'¥'+num(out/n):'无正增量')+row('扣补贴和履约成本后','¥'+margin)+row('相对不补贴的贡献变化',(delta<0?'−':'+')+'¥'+Math.abs(delta))+row('回本所需新增无补贴完工',delta>=0?'0 次':fee<=cost?'每班贡献非正':Math.ceil(-delta/(fee-cost))+' 次')+'<p class="status">'+msg+'</p>'
 return !err&&out<=budget
}
function saveOps(){if(!calc())return toast('请先解决预算或费率问题');s.ops??={};s.ops[mode]=trial();save();hide();toast('已保存本机试算参数')}
function restoreOps(){if(s.ops)delete s.ops[mode];save();ops()}



function research(){
 modal('设计思考',`<small>周末搭班 · 产品研究</small>
<h3>一、先做透一个大学城</h3><p>英国 Stint 为学生提供 2–4 小时短班。日本 Timee 上市申请材料显示，2024 财年第二季度招募人数同比增长 91%。其 2025 财年第二季度业绩说明会披露，核心劳动者贡献了 55% 的工作次数；全年报告第 57 页显示，第四季度工位填充率为 86%，截至当年 10 月，有评价的劳动者中 65% 曾在同一地点工作至少两次。海外数据不能直接外推国内，但值得验证一个判断：先让同一商圈的店主和学生反复合作，比跨城拉注册更有价值。</p><h3>二、让到岗比报名更重要</h3><p>学生怕落选，会多报几家；商家怕临时缺人，会多找备选。报名不占名额，录用才锁定含通勤的时间，冲突申请自动撤回。满员后学生自愿候补，有人退出，候补者接受邀请才算补齐。熟客也可能绕开平台，所以靠替补和结算记录留住交易。重点看实际完工率和门店四周内再发班率。</p><h3>三、同样想赚 200 元，值不值得多花 74 分钟？</h3><p>Demo 默认 16 个模拟班次，单程步行最多 20 分钟，每天至多两班、工作 8 小时。排除满员、赶不回校和相互冲突的安排后，枚举出 69 种组合。假设具备摄影经验，按时薪从高到低接到达标，摄影加花店赚 293 元，工作和往返共 478 分钟；选“达标最快”，摄影加书店赚 255 元，用 404 分钟。少赚 38 元换回 74 分钟，取舍交给学生。班间自由时间不计入耗时。</p><h3>四、补贴究竟买到了什么？</h3><p>推广期试首班奖励与首单减免，常态期只补难招时段。假设同样 40 个工位，完工从 20 增至 32，每次完工补 14 元，共花 448 元。每多完成一班实际花 37.33 元。每班扣除履约成本后若贡献 8 元，活动当期比不补贴少赚 352 元，还要额外带来 44 次无补贴完工才回本。实际应按相近商圈分组对照，跟踪后续四周，排除只是从邻店转移的订单。</p>
 <details><summary>四种选择的代价 · 初始模拟数据</summary>
 ${row('方案','预计收入 / 工作加通勤')}
 ${row('时薪从高到低','¥293 / 478 分钟')}
 ${row('达标最快','¥255 / 404 分钟')}
 ${row('少走路','¥202 / 456 分钟')}
 ${row('多赚钱','¥473 / 878 分钟')}
 <p>少走路方案往返共 36 分钟，按时薪选要走 58 分钟。每天 08:00 至 21:00，班后先回学校。以上为固定算例，不读取你的申请。点下方排班可换条件重算。</p></details>
 <details><summary>行业资料与口径</summary>
 <p><a href="https://stint.co/en-gb/for-stinters" target="_blank" rel="noopener">Stint 学生端</a> · 短班时长</p>
 <p><a href="https://finance-frontend-pc-dist.west.edge.storage-yahoo.jp/disclosure/20240621/20240621534259.pdf" target="_blank" rel="noopener">Timee 上市申报材料</a> · 招募人数不同于实际到岗人数</p>
 <p><a href="https://minkabu.jp/news/4264960" target="_blank" rel="noopener">Timee 2025 财年第二季度业绩说明会</a> · 当季平台费率 29.1%，不等于利润率，也不作为本项目定价。</p>
 <p><a href="https://post.tokyoipo.com/tdnet/20251211/202512111530/20251211518014/140120251211518014.pdf#page=57" target="_blank" rel="noopener">Timee 2025 财年业绩，第 57 页</a> · 第四季度无通知缺勤约占已填工位的 0.4%，不含提前取消；重复工作比例并非四周留存。</p></details>
 ${actions(btn('按我的条件排班','plans()','light'),btn('试算回本次数','ops(0)','yellow'))}`)
}

