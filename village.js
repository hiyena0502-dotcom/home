'use strict';

const VILLAGE_GUIDE = [
  {key:'explore', title:'마을 주변을 한 번 둘러보기', help:'여행·탐험에서 주변 탐색을 눌러 재료를 찾아요.', module:'travel', gold:15, field:'수집'},
  {key:'sell', title:'찾은 물건을 하나 판매하기', help:'인벤토리에서 쓰지 않을 물건을 팔아 첫 수입을 얻어요.', module:'inventory', gold:15, field:'경영'},
  {key:'seed', title:'상점에서 씨앗 구매하기', help:'꽃씨를 사면 농장에서 들꽃을 기를 수 있어요.', module:'shop', gold:15, field:'수집'},
  {key:'harvest', title:'농장에서 첫 생산품 받기', help:'생산을 시작하고 완료되면 수령하세요. 홈에서도 완료 소식을 알려줘요.', module:'farm', gold:20, field:'경영'},
  {key:'delivery', title:'주민의 주문을 한 번 납품하기', help:'주문에 필요한 물건을 모아 전달하면 화폐·경험치·호감도를 얻어요.', module:'orders', gold:35, field:'교류'}
];
const VILLAGE_RESIDENTS = [
  {id:'village-guide',title:'모아',kind:'마을 안내인',personality:'차분하고 세심함',birthday:'04-12',notes:'처음부터 전부 해낼 필요는 없어. 오늘은 주변부터 둘러볼까?\n길에서 찾은 물건은 인벤토리에 모여. 남는 건 팔아도 괜찮아.\n꽃씨를 심었다면 잠깐 쉬었다 와. 다 자라면 홈에서 알려줄 거야.\n마을에서는 각자 다른 속도로 지내도 괜찮아.',closeLines:'네가 오면 마을 이야기를 나눌 사람이 생겨서 좋아.\n처음 만났을 때보다 제법 익숙해 보이네.\n오늘은 내가 길을 물어봐도 될 만큼 잘 아는 것 같은데?',personalEvent:'모아가 손으로 정리한 산책길 메모를 건넨다. “이제 네가 발견한 길도 적어줄래?”',loved:['flower','postcard'],disliked:['stone'],giftLove:'이걸 보니까 새로 안내판을 꾸미고 싶어졌어. 고마워!',giftNormal:'산책하다 내 생각을 해줬구나. 잘 쓸게.',giftDislike:'마음은 고마운데, 이건 내가 쓸 곳이 잘 떠오르지 않네.'},
  {id:'village-shopkeeper',title:'단우',kind:'잡화점 주인',personality:'실용적이고 붙임성 있음',birthday:'08-23',notes:'필요한 걸 적어두면 괜한 지출이 줄어. 내 가게 주인이 할 말은 아닌가?\n직접 만든 물건을 진열하면 손님들도 오래 살펴보더라.\n가구는 재료부터 모아 만들어도 좋아. 완성하면 네 방에 놓을 수 있지.\n가게를 열었다면 재고를 진열하고 판매 정산도 잊지 마.',closeLines:'너한테는 새 물건이 들어왔다는 이야기를 제일 먼저 하게 되네.\n오늘 장사는 어땠어? 잘 안 풀린 날에는 같이 정리해보자.\n우리 마을에 네 가게가 있어서 든든해.',personalEvent:'단우가 가게의 첫 장부를 펼쳐 보인다. “처음엔 나도 하나 파는 게 그렇게 어려웠어. 네 첫 판매 이야기도 여기 남길래?”',loved:['chair','wood'],disliked:['fish'],giftLove:'마침 꼭 필요했는데! 내 가게에 잘 어울리겠다.',giftNormal:'이건 어디에 놓으면 좋을까? 고마워.',giftDislike:'이건 보관하기가 조금 어렵겠는걸. 그래도 챙겨준 마음은 알겠어.'},
  {id:'village-cook',title:'유리',kind:'작은 찻집 주인',personality:'다정하고 호기심이 많음',birthday:'11-07',notes:'따뜻한 걸 만들고 있으면 기다리는 시간도 덜 지루해져.\n농장에서 막 받은 재료로 요리하면 기분부터 달라지더라.\n주문이 있어도 급하게 할 필요는 없어. 준비되면 가져다줘.\n오늘은 찻집 창가에 꽃을 놓아볼까 생각 중이야.',closeLines:'네 발소리를 들으면 차를 한 잔 더 준비하게 돼.\n오늘 만든 건 네 의견을 먼저 듣고 싶었어.\n아무것도 하지 않고 잠깐 앉아 있다 가도 괜찮아.',personalEvent:'유리가 비워둔 창가 자리를 가리킨다. “이 자리에 둘 이름표를 만들었어. 네가 쉬어 가는 자리로 해두려고.”',loved:['tea','flower','wheat'],disliked:['ore'],giftLove:'좋아하는 걸 기억해줬네! 다음에 같이 맛보자.',giftNormal:'이걸로 뭘 해볼 수 있을지 생각해봐야겠어. 고마워.',giftDislike:'내가 다루기엔 조금 어려운 재료야. 다른 친구라면 좋아할지도 몰라.'}
];
const VILLAGE_PETS = [
  {key:'dog',title:'보리',kind:'강아지',notes:'산책길에서 새로운 냄새를 찾는 걸 좋아하는 씩씩한 친구'},
  {key:'cat',title:'두부',kind:'고양이',notes:'조용히 곁에 앉아 있다가 살며시 다가오는 친구'},
  {key:'bird',title:'솔',kind:'작은 새',notes:'주변을 구경하고 함께 노는 시간을 좋아하는 호기심 많은 친구'}
];

function ensureVillage(s,now=Date.now()) {
  const e=s.extra??={};
  if(!e.village){
    e.village={version:1,started:false,guideCollapsed:false,claims:[],progress:Object.fromEntries(VILLAGE_GUIDE.map(x=>[x.key,0])),adopted:[],adoptionLinks:{},ordersDate:'',orders:[],orderHistory:[]};
    const available=new Set(contentItems(s).map(x=>x.id));
    e.npc??=[];
    for(const source of VILLAGE_RESIDENTS)if(!e.npc.some(x=>x.id===source.id))e.npc.push({...structuredClone(source),created:now,homeRegion:'기본 마을',affinity:0,loved:source.loved.filter(x=>available.has(x)),disliked:source.disliked.filter(x=>available.has(x))});
  }
  if(e.village.adoptionLinks===undefined){
    e.village.adoptionLinks={};const linked=new Set();
    for(const key of e.village.adopted){const template=VILLAGE_PETS.find(x=>x.key===key);const pet=(e.pets||[]).find(x=>!linked.has(x.id)&&(x.adoptionKey===key||(x.title===template.title&&x.kind===template.kind)||(x.kind===template.kind&&x.notes===template.notes)));if(pet){e.village.adoptionLinks[key]=pet.id;linked.add(pet.id)}}
  }
  refreshVillageOrders(s,now);
  return e.village;
}
function refreshVillageOrders(s,now=Date.now()) {
  const v=s.extra.village;if(!v||v.ordersDate===day(now))return;
  const c=contentOf(s),items=new Map(c.items.map(x=>[x.id,x]));
  const easy=c.recipes.filter(r=>recipeInputs(r).length===1&&recipeInputs(r)[0].count<=3).slice(0,8);
  v.ordersDate=day(now);v.orders=[];
  const residents=(s.extra.npc||[]).filter(x=>VILLAGE_RESIDENTS.some(a=>a.id===x.id));
  const candidates=[...residents,...(s.extra.npc||[]).filter(x=>!residents.includes(x))].slice(0,3);
  candidates.forEach((npc,i)=>{
    const preferred=['flower','chair','wheat'][i],recipe=v.progress.delivery>0&&easy.length?easy[(Math.floor(new Date(v.ordersDate+'T00:00:00Z').getTime()/86400000)+i)%easy.length]:c.recipes.find(r=>r.out===preferred)||easy[i%Math.max(1,easy.length)];
    if(!recipe||!items.has(recipe.out))return;
    const item=items.get(recipe.out),quantity=recipe.facility==='farm'?2:1;
    v.orders.push({id:'order-'+v.ordersDate+'-'+npc.id,residentId:npc.id,residentName:npc.title,item:item.id,itemName:item.name,quantity,gold:Math.min(1000000,Math.max(25,Math.ceil(item.price*quantity*1.25))),xp:8,affinity:3,facility:recipe.facility,date:v.ordersDate,deliveredAt:null,message:[`마을 입구를 꾸미고 싶어. ${item.name} ${quantity}개를 부탁해도 될까?`,`가게에 놓을 ${item.name} ${quantity}개가 필요해. 네가 만든 물건이면 좋겠어.`,`${item.name} ${quantity}개가 있으면 오늘 준비에 도움이 될 것 같아.`][i]});
  });
}
function startVillage(s){
  const v=ensureVillage(s);if(v.started)return false;
  v.started=true;
  if(!s.transactions.some(x=>x.villageKey==='welcome')){
    gameTrade(s,100,'마을 이사 지원금',{villageKey:'welcome'});
    for(const [key,count] of [['seed',3],['wood',3]])if(contentItems(s).some(x=>x.id===key))gameStock(s,key,count);
  }
  if(!(s.extra.rooms||[]).length)(s.extra.rooms??=[]).push({id:id(),title:'나의 작은 방',notes:'마을에서의 첫 공간',created:Date.now()});
  return true;
}
function syncVillageProgress(s,before){
  const v=s.extra.village;if(!v?.started)return;
  const previous=new Set(before.transactions.map(x=>x.id));
  for(const t of s.transactions.filter(x=>!previous.has(x.id))){
    if(t.source==='inventory-sale')v.progress.sell+=t.quantity||1;
    if(t.source==='shop-buy'&&contentItems(s).some(x=>x.id===t.item&&(/씨앗|씨$/.test(x.name)||x.category==='씨앗')))v.progress.seed+=t.quantity||1;
  }
  if((s.extra.lastExplore||0)!==(before.extra.lastExplore||0))v.progress.explore++;
  if((s.extra.progressCounters?.produced||0)>(before.extra.progressCounters?.produced||0)){
    const remaining=new Set((s.extra.jobs||[]).map(x=>x.id));
    v.progress.harvest+=(before.extra.jobs||[]).filter(x=>x.facility==='farm'&&x.end<=Date.now()&&!remaining.has(x.id)).reduce((n,x)=>n+(x.quantity||1),0);
  }
}
function claimVillageGuide(s,key){
  const v=ensureVillage(s),step=VILLAGE_GUIDE.find(x=>x.key===key);
  if(!step||!v.started||v.progress[key]<1)throw Error('아직 완료하지 않은 안내입니다.');
  if(v.claims.includes(key))throw Error('이미 받은 안내 보상입니다.');
  v.claims.push(key);if(v.claims.length===VILLAGE_GUIDE.length)v.guideCollapsed=true;gameTrade(s,step.gold,step.title+' 완료',{villageKey:'guide-'+key});gameXp(s,step.field,5);
}
function currentVillagePet(s,key){const linked=s.extra.village?.adoptionLinks?.[key];return (s.extra.pets||[]).find(x=>x.adoptionKey===key||x.id===linked)}
function adoptVillagePet(s,key){
  const v=ensureVillage(s),pet=VILLAGE_PETS.find(x=>x.key===key);if(!pet)throw Error('입양할 동물을 찾을 수 없습니다.');
  if(currentVillagePet(s,key))throw Error('이미 함께 지내는 친구입니다.');
  if(v.adopted.length)gameTrade(s,-100,pet.title+' 입양 준비',{source:'adoption'});
  const petId=id();(s.extra.pets??=[]).push({id:petId,adoptionKey:key,title:pet.title,kind:pet.kind,notes:pet.notes,created:Date.now(),bond:0,care:{food:70,clean:70,energy:70,fun:70,love:70}});v.adoptionLinks[key]=petId;if(!v.adopted.includes(key))v.adopted.push(key);
}
function villageAvailableStock(s,key){return s.extra.locks?.[key]?0:Math.max(0,(s.extra.stock?.[key]||0)-reservedStock(s,key))}
function deliverVillageOrder(s,key){
  const v=ensureVillage(s),order=v.orders.find(x=>x.id===key);
  if(!v.started)throw Error('마을 생활을 먼저 시작해 주세요.');
  if(!order||order.date!==day(Date.now()))throw Error('새로운 주문이 도착했습니다. 화면을 다시 확인하세요.');
  if(order.deliveredAt!==null)throw Error('이미 납품한 주문입니다.');
  const npc=(s.extra.npc||[]).find(x=>x.id===order.residentId);if(!npc)throw Error('주문한 주민을 찾을 수 없습니다.');
  if(villageAvailableStock(s,order.item)<order.quantity)throw Error('납품할 물건이 부족하거나 잠겨 있습니다. 배치 중인 물건은 사용할 수 없습니다.');
  gameStock(s,order.item,-order.quantity);gameTrade(s,order.gold,order.residentName+' 주문 납품',{source:'resident-order',orderId:order.id});gameXp(s,'교류',order.xp);npc.affinity=(npc.affinity||0)+order.affinity;
  order.deliveredAt=Date.now();v.orderHistory.push(structuredClone(order));v.progress.delivery++;
  const text=`${order.itemName} 잘 받았어. 덕분에 준비를 마칠 수 있겠어!`;
  (npc.socialLog??=[]).push({time:Date.now(),text});npc.last=text;
}
function collectVillageProduction(s){
  const ready=(s.extra.jobs||[]).filter(x=>x.end<=Date.now());if(!ready.length)throw Error('아직 완료된 생산이 없습니다.');
  for(const x of ready){gameStock(s,x.output,x.quantity||1);bumpProgress(s,'produced',x.quantity||1);economyXp(s,'production',2)}
  const ids=new Set(ready.map(x=>x.id));s.extra.jobs=s.extra.jobs.filter(x=>!ids.has(x.id));
}
function validateVillageState(s){
  const v=s.extra?.village;if(v===undefined)return;
  ensure(plain(v)&&v.version===1&&typeof v.started==='boolean'&&typeof v.guideCollapsed==='boolean','마을 안내 상태');
  const keys=VILLAGE_GUIDE.map(x=>x.key);ensure(plain(v.progress)&&keys.every(k=>integer(v.progress[k])),'마을 안내 진행');
  ensure(Array.isArray(v.claims)&&new Set(v.claims).size===v.claims.length&&v.claims.every(k=>keys.includes(k)),'마을 안내 보상');
  ensure(Array.isArray(v.adopted)&&new Set(v.adopted).size===v.adopted.length&&v.adopted.every(k=>VILLAGE_PETS.some(x=>x.key===k)),'입양 기록');
  if(v.adoptionLinks!==undefined)ensure(plain(v.adoptionLinks)&&Object.entries(v.adoptionLinks).every(([key,value])=>VILLAGE_PETS.some(x=>x.key===key)&&str(value)&&value.length>0),'입양 친구 연결');
  for(const pet of s.extra.pets||[])if(pet.adoptionKey!==undefined)ensure(VILLAGE_PETS.some(x=>x.key===pet.adoptionKey),'입양 동물 종류');
  ensure(v.ordersDate===''||dateStr(v.ordersDate),'주문 날짜');
  for(const [list,name] of [[v.orders,'주민 주문'],[v.orderHistory,'납품 기록']]){
    rows(list,name,x=>{ensure(str(x.residentId)&&str(x.residentName)&&str(x.item)&&str(x.itemName)&&str(x.message)&&dateStr(x.date)&&integer(x.quantity)&&x.quantity>0&&x.quantity<=100&&integer(x.gold)&&x.gold<=1000000&&integer(x.xp)&&x.xp<=1000&&integer(x.affinity)&&['farm','craft'].includes(x.facility)&&(x.deliveredAt===null||stamp(x.deliveredAt)),name)});
  }
  ensure(v.orders.length<=3,'오늘의 주문 수');
}

// The one-time migration adds playable residents without replacing existing records.
try{if(!blocked){validateState(state);if(!state.extra.village||state.extra.village.adoptionLinks===undefined||state.extra.village.ordersDate!==day(Date.now()))change(s=>ensureVillage(s))}}catch(e){enterRecoveryMode('마을 데이터를 확인할 수 없습니다. 원본은 보관되어 있습니다. 설정·백업에서 복구해 주세요.');console.error(e)}
