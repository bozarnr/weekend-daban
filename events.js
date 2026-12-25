const today=new Date().toLocaleDateString('sv-SE'), campaignKey='activity:'+today
function targetShift(){
 return jobs().filter(j=>j.id<16&&!full(j)&&!active(j)&&!conflict(j)&&!j.exp&&fits(j)&&j.walk<=s.limit).sort((a,b)=>(b.cap-b.used)-(a.cap-a.used)||a.walk-b.walk)[0]
}
function ribbon(){
 const j=targetShift()
 return '<div class="ribbon">'+icon('Ticket',23)+'<div><b>周末补班日</b><small>'+(j?esc(j.shop)+' · '+when(j)+' · 缺 '+(j.cap-j.used)+' 人':'今天的空档已排满？看看同学需要哪一班')+'</small></div>'+btn('今日任务 '+icon('ChevronRight',15),'tasks()')+'</div>'
}
function tasks(){
 let j=targetShift(),done=jobs().filter(x=>x.st==='已结算').length,applied=jobs().some(active)
 modal('今日任务',`<small>${today} · 演示活动，无现金发放</small>
 <div class="summary"><b>本周进度 · ${Number(!!s.ready)+Number(applied)+Number(done>0)} / 3</b>
 ${row('确认本周空档',s.ready?'已确认':btn('去确认','prefs()','link'))}
 ${row('报名合适的班次',applied?'已报名':btn('去选班','plans()','link'))}
 ${row('第一班完成结算',done?'已完成':btn('查进度','go(1)','link'))}</div>
 <h3>把缺人的一班发给同学</h3>
 ${j?mini(j)+actions(btn('查看班次','detail('+j.id+')','light'),btn('分享给同学','shareJob('+j.id+')','yellow')):'<p>暂时没有适合推荐的空缺。</p>'}
 <p>分享不占名额，也不用拉人才能报名。推广期只按首次完工结算奖励，同一个人只计一次。体验版不追踪收件人。</p>
 <label class="check"><input type="checkbox" onchange="localStorage.setItem('quietCampaign',this.checked?'1':'0')" ${localStorage.quietCampaign==='1'?'checked':''}>不再弹出每日活动</label>`)
}
async function shareJob(id){
 let j=find(id),url='https://bozarnr.github.io/weekend-daban/?shift='+id+'&week='+sat.getFullYear()+'-'+(sat.getMonth()+1)+'-'+sat.getDate()
 let text=j.shop+' · '+j.title+'，'+when(j)+'，预计 ¥'+pay(j)+'。周末搭班体验版，非真实招聘。'
 try{if(navigator.share){await navigator.share({title:'周末搭班',text,url});return}
 await navigator.clipboard.writeText(text+' '+url);toast('班次链接已复制')}
 catch(e){if(e.name!=='AbortError')modal('复制分享内容','<textarea readonly>'+esc(text+' '+url)+'</textarea>')}
}
function welcome(){
 let q=new URLSearchParams(location.search),id=Number(q.get('shift'))
 if(q.has('shift')){
 if(q.get('week')===sat.getFullYear()+'-'+(sat.getMonth()+1)+'-'+sat.getDate()&&Number.isInteger(id)&&id>=0&&id<16)detail(id)
 else toast('这份邀请已过期，看看本周的新班次')
 return
 }
 if(localStorage.quietCampaign==='1'||localStorage.getItem(campaignKey)||jobs().some(active))return
 let j=targetShift();if(!j)return
 localStorage.setItem(campaignKey,'1')
 const ad=document.createElement('aside');ad.className='offer'
 ad.innerHTML=btn(icon('X',17),'this.parentElement.remove()','round','关闭活动')+'<small>今日补班 · 体验活动</small><h3>'+esc(j.shop)+' 还缺 '+(j.cap-j.used)+' 人</h3><p>'+when(j)+' · 预计 ¥'+pay(j)+'</p>'+btn('看看这班 '+icon('ArrowRight',16),'this.parentElement.remove();detail('+j.id+')','dark')
 document.body.append(ad)
 const dismiss=e=>{if(!ad.contains(e.target)){ad.remove();document.removeEventListener('pointerdown',dismiss)}}
 document.addEventListener('pointerdown',dismiss);setTimeout(()=>{ad.remove();document.removeEventListener('pointerdown',dismiss)},6500)
}
function evidence(k=0){
 let [fixed,last,model,cap]=[[611,606,625,700],[341,364,372,396],[270,242,253,304]][k]
 modal('多排一个人，几点来？',`<small>历史回放 · 一家烘焙店 · 每天只加一个 3 小时班</small>
 <div class="seg">${['全部 20 天','周六','周日'].map((x,i)=>btn(x,'evidence('+i+')',i===k?'dark':'')).join('')}</div>
 <div class="summary"><small>比固定午班覆盖的交易笔数</small><strong>${model>fixed?'+':''}${model-fixed} 笔</strong><b>${k===2?'这十个周日，固定午班更好。':k===1?'周六的忙点比午饭时间更早。':'同样 60 个工时，多覆盖 2.3%。'}</b></div>
 ${[['固定 11–14 点',fixed],['照搬上周同一天的高峰',last],['提前选班',model],['事后知道全天交易的上限',cap]].map(([x,n])=>row(x,n+' 笔')+'<div class="meter"><div style="width:'+100*n/cap+'%"></div></div>').join('')}
 <p>周六多覆盖 31 笔，周日少 17 笔。先在周六试提前发班，周日保留午班；这个分日判断仍要用新样本验证。</p>
 <details><summary>数据与限制</summary><p>公开 <a href="https://github.com/ANSHUL0028/Bakery-sales-data-analysis" target="_blank" rel="noopener">Bread Basket</a> 交易样本，剔除 NONE 商品行后按日期和交易号去重，共 9,465 笔。2017 年 2 月 4 日至 4 月 9 日共十个周末。提前选班只看当日之前的数据。覆盖指班次期间原本发生的交易，非新增销售、缺员数或利润。</p></details>
 ${actions(btn('去发班','publish()','light'),btn('试算补贴','ops()','yellow'))}`)
}
window.addEventListener("DOMContentLoaded",welcome)
