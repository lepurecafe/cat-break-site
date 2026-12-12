// Korean, English, Japanese. Keys match each page’s data attributes.
const messages = {
  "title": ["Little Visit, Mac에 찾아오는 동물 친구들","Little Visit, little breaks for Mac","Little Visit、Macに遊びにくる動物たち"],
  "titleSoon": ["새해에 찾아올 Mac 친구들, Little Visit","Little Visit, new friends for your Mac this January","新年、Macに新しい友だちがやってくる。Little Visit"],
  "description": ["쉬는 시간마다 Mac으로 찾아오는 마일로와 써니를 만나 보세요.","Meet Milo and Sunny. They stop by your Mac when it’s time for a break.","休み時間になると、マイロとサニーがあなたのMacに遊びにきます。"],
  "skip": ["본문으로 바로 가기","Skip to content","本文へ移動"],
  "nav": ["주요 메뉴","Main menu","メインメニュー"],
  "meet": ["첫 만남","First visit","はじめまして"],
  "friends": ["친구들","Friends","友だち"],
  "tour": ["앱 둘러보기","The app","アプリ紹介"],
  "language": ["언어","Language","言語"],
  "walk": ["Little Visit 글자 위로 걸어오는 주황색 고양이 마일로","Milo, an orange tabby, walks across the Little Visit lettering.","Little Visitの文字の上を歩く茶トラのマイロ"],
  "first": ["쓰던 문장 위로, ","Mid-sentence, ","書きかけの一行に、"],
  "second": ["쉬는 시간이 걸어와요.","your break walks in.","ひと休みがやってくる。"],
  "firstSoon": ["새해엔, 쉬는 시간에 ","A new year, ","新しい年、"],
  "secondSoon": ["친구를 만나세요.","new friends on your Mac.","休み時間に新しい友だちを。"],
  "get": ["Mac에서 무료로 시작하기","Get it free for Mac","Macで無料ではじめる"],
  "getSoon": ["1월 15일 공개 예정","Planned for January 15","1月15日公開予定"],
  "campaign": ["책상 위 마일로가 Mac 안으로 걸어 들어와요.","Milo steps from a sunlit desk into a Mac.","机の上からMacの中へ、マイロが歩いていきます。"],
  "groupTitle": ["다음엔 누가 올까요?","Who’s coming by next?","次はだれが来るかな？"],
  "welcome": ["마일로와 써니는 무료예요. ","Milo and Sunny visit for free. ","マイロとサニーは無料で遊びにきます。"],
  "visitors": ["좋아하는 친구를 고르거나, 깜짝 방문을 기다려 보세요.","Pick a favorite or let the next visit be a surprise.","お気に入りの子を選べます。だれが来るかは、おまかせにもできます。"],
  "lineup": ["고양이 일곱 마리와 강아지 일곱 마리","Seven cats and seven dogs","7匹の猫と7匹の犬"],
  "packs": ["함께 찾아오는 친구들","Friends who visit together","一緒に遊びにくる友だち"],
  "terms": ["다른 친구들은 앱에서 한 번만 구입하면 돼요. ","Other friends are available as one-time purchases. ","ほかの友だちはアプリ内で一度購入すれば、何度でも会えます。"],
  "packsInfo": ["팩으로 만나면 한 마리씩 오기도, 셋이 함께 오기도 해요.","Each pack includes solo visits and a visit from all three together.","パックなら、1匹ずつの訪問に加えて、3匹そろって遊びにきます。"],
  "app": ["작업하던 문서와 표 위로 동물 친구들이 찾아와요.","The animals walk right across your documents and spreadsheets.","作業中の書類や表の上に動物たちがやってきます。"],
  "schedule": ["한 시간마다 3분, 어때요?","How about 3 minutes every hour?","1時間に3分、ひと休みしませんか？"],
  "choose": ["친구가 올 시간과 머물 시간을 정해 보세요.","Choose how often your friends visit and how long they stay.","遊びにくる間隔と、一緒に過ごす時間を決められます。"],
  "snooze": ["아직 바쁘다면 10분 미뤄도 괜찮아요.","Still busy? Put off a visit for 10 minutes.","手が離せないときは、10分だけ先に延ばせます。"],
  "prev": ["이전 화면","Previous screenshot","前の画面"],
  "next": ["다음 화면","Next screenshot","次の画面"],
  "screens": ["Little Visit 앱 화면","Little Visit on Mac","Little Visitの画面"],
  "bye": ["쉬는 시간에 만나요.","See you on your next break.","休み時間に、またね。"],
  "byeSoon": ["새해에 만나요.","See you in January.","新しい年に会いましょう。"],
  "launch": ["Mac용 Cat Break가 2027년 1월 15일, ","Cat Break for Mac becomes Little Visit ","Mac版Cat Breakは、2027年1月15日に"],
  "planned": ["Little Visit으로 찾아올 예정이에요.","in an update planned for January 15, 2027.","Little Visitとして登場する予定です。"],
  "final": ["Mac App Store에서 무료로 받기","Free on the Mac App Store","Mac App Storeで無料ダウンロード"],
  "finalSoon": ["친구들 만나기","Meet the friends","友だちに会いに行く"],
  "policy": ["macOS 26 이상에서 이용할 수 있어요. 앱 내 구입 항목이 있어요.","Requires macOS 26 or later. Offers in-app purchases.","macOS 26以降に対応。アプリ内課金があります。"],
  "sleeping": ["몸을 길게 뻗고 잠든 마일로","Milo stretches out for a nap.","体を伸ばして眠るマイロ"],
  "foot": ["도움말","Help","ヘルプ"],
  "support": ["문의","Contact","お問い合わせ"],
  "privacy": ["개인정보 처리방침","Privacy","プライバシーポリシー"],
  "milo": ["마일로","Milo","マイロ"],
  "miloAction": ["느긋한 산책","Takes it slow","のんびりお散歩"],
  "miloImage": ["주황색 줄무늬 고양이","Orange tabby","茶トラ"],
  "sunny": ["써니","Sunny","サニー"],
  "sunnyAction": ["앞발로 인사","Offers a paw","おててで挨拶"],
  "sunnyImage": ["래브라도 강아지","Labrador pup","ラブラドールの子犬"],
  "ash": ["애쉬","Ash","アッシュ"],
  "ashAction": ["살짝 뻗은 앞발","Reaches out","そっと手を伸ばす"],
  "ashImage": ["은회색 줄무늬 고양이","Silver tabby","サバトラ"],
  "pearl": ["펄","Pearl","パール"],
  "pearlAction": ["세수하고 낮잠","Grooms, then naps","毛づくろいのあとにお昼寝"],
  "pearlImage": ["크림색 줄무늬 고양이","Cream tabby","クリーム色のトラ猫"],
  "cleo": ["클레오","Cleo","クレオ"],
  "cleoAction": ["꼬리 잡기 놀이","Chases a swishing tail","しっぽを追いかける"],
  "cleoImage": ["삼색 고양이","Calico","三毛猫"],
  "doni": ["동이","Doni","ドニ"],
  "doniAction": ["총총 달려와요","Trots over","とことこ駆け寄る"],
  "doniImage": ["강아지","Puppy","子犬"],
  "mocha": ["모카","Mocha","モカ"],
  "mochaAction": ["킁킁, 무슨 냄새지?","Sniffs around","あちこちくんくん"],
  "mochaImage": ["강아지","Puppy","子犬"],
  "rusty": ["러스티","Rusty","ラスティ"],
  "rustyAction": ["놀다가 꾸벅","Plays, then dozes","遊んだらうとうと"],
  "rustyImage": ["시바견 강아지","Shiba puppy","柴犬の子犬"],
  "jett": ["제트","Jett","ジェット"],
  "jettAction": ["신나는 뜀박질","Loves to run","元気に走り回る"],
  "jettImage": ["시바견 강아지","Shiba puppy","柴犬の子犬"],
  "snow": ["스노우","Snow","スノー"],
  "snowAction": ["가까이 와서 폴짝","Hops up close","近くでぴょん"],
  "snowImage": ["시바견 강아지","Shiba puppy","柴犬の子犬"],
  "benny": ["베니","Benny","ベニー"],
  "bennyAction": ["장난 한 번, 낮잠 한 번","Plays, then settles","ひと遊びしてひと休み"],
  "bennyImage": ["퍼그 강아지","Pug puppy","パグの子犬"],
  "luna": ["루나","Luna","ルナ"],
  "lunaAction": ["두리번두리번","Looks around","きょろきょろ"],
  "lunaImage": ["샴 고양이","Siamese kitten","シャムの子猫"],
  "nero": ["네로","Nero","ネロ"],
  "neroAction": ["동그랗게 웅크려요","Curls up tight","ふわっと丸くなる"],
  "neroImage": ["검은 장모 고양이","Long-haired black kitten","毛の長い黒い子猫"],
  "peach": ["피치","Peach","ピーチ"],
  "peachAction": ["두 발로 꾹꾹","Kneads with both paws","両手でふみふみ"],
  "peachImage": ["스핑크스 고양이","Sphynx kitten","スフィンクスの子猫"],
  "cats": ["고양이 팩","Cat Pack","猫パック"],
  "catsAction": ["애쉬와 펄, 클레오가 꼭 붙어 잠들어요.","Ash, Pearl and Cleo snuggle up for a nap.","アッシュ、パール、クレオが寄り添って眠ります。"],
  "catsImage": ["세 친구의 단체 방문","Three cats together","一緒に遊びにきた3匹の猫"],
  "shibas": ["시바 팩","Shiba Pack","柴犬パック"],
  "shibasAction": ["러스티와 제트, 스노우가 함께 뛰놀아요.","Rusty, Jett and Snow tumble around together.","ラスティ、ジェット、スノーが一緒に遊びます。"],
  "shibasImage": ["세 친구의 단체 방문","Three Shibas together","一緒に遊びにきた3匹の柴犬"],
  "01-little-break": ["첫 방문 크게 보기","Enlarge First visit","はじめての訪問を拡大"],
  "01-little-breakAlt": ["첫 방문. 쉬는 시간이 되면 마일로가 작업 중인 창 위로 걸어와요. 회의가 길어지면 10분 미뤄도 돼요.","First visit. Milo walks onto your document when it’s time for a break.","はじめての訪問。休み時間になると書類の上にマイロが歩いてきます。"],
  "02-my-friends": ["내 친구들 크게 보기","Enlarge My Friends","わたしの友だちを拡大"],
  "02-my-friendsAlt": ["내 친구들. 메뉴 막대에서 다음에 볼 친구를 골라요. 누가 올지 궁금한 날엔 깜짝 방문을 켜 보세요.","My Friends. Choose a friend or turn on surprise visits in the menu bar.","わたしの友だち。メニューバーから次の友だちを選べます。"],
  "03-discover-friends": ["새 친구 둘러보기 크게 보기","Enlarge Discover Friends","新しい友だちを探すを拡大"],
  "03-discover-friendsAlt": ["새 친구 둘러보기. 마음에 드는 친구는 앱에서 한 번만 구입하면 돼요. 고양이 팩과 시바 팩은 각각 세 친구의 개별 방문과 함께 오는 장면을 담았어요.","Discover Friends. Find individual friends, the Cat Pack and the Shiba Pack.","新しい友だちを探す。友だちを1匹ずつ、または猫パックや柴犬パックで迎えられます。"],
  "04-meet-sunny": ["써니 미리보기 크게 보기","Enlarge Meet Sunny","サニーに会うを拡大"],
  "04-meet-sunnyAlt": ["써니 미리보기. 써니는 앞발부터 내밀어요. 새 친구를 입양하기 전에도 각자 어떻게 인사하는지 미리 볼 수 있어요.","Meet Sunny. Sunny greets you with a paw. Preview any friend before choosing.","サニーに会う。前足を伸ばすサニー。お迎えする前に友だちの様子を見られます。"],
  "05-break-schedule": ["시간 설정 크게 보기","Enlarge Break schedule","休憩の設定を拡大"],
  "05-break-scheduleAlt": ["시간 설정. 한 시간마다 3분씩은 어때요? 작업하는 시간에 맞춰 방문 간격과 쉬는 시간을 정해 보세요.","Break schedule. Choose the time between visits and the length of each break.","休憩の設定。遊びにくる間隔や休憩の長さを決められます。"]
};

const masthead = document.querySelector('#name');
function fitTitle() {
  const title = masthead.firstElementChild;
  const em = parseFloat(getComputedStyle(masthead).fontSize);
  const ratio = masthead.clientWidth / title.getBoundingClientRect().width;
  if (Number.isFinite(ratio) && ratio > 0 && Math.abs(1-ratio) > 0.001) masthead.style.fontSize = (em * ratio) + 'px';
}
fitTitle();
document.fonts.ready.then(fitTitle);
new ResizeObserver(fitTitle).observe(masthead.parentElement);

const one = sel => document.querySelector(sel);
const all = sel => [...document.querySelectorAll(sel)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const languages = ['ko','en','ja'];
const storeMedia = 'little-visit/20261212/';
const media = window.embeddedMedia || (path => path);
const preview = one('#inside video');
const films = all('video');
const langLinks = all('.languages a');
let edition = document.body.dataset.edition;
const autoAllowed = () => !reduced.matches && !navigator.connection?.saveData;

// A pause requested by the visitor lasts until they press play. The two
// clips share neither a playhead nor an ended handler.
function player(video) {
  let visible=false, userPaused=false, pausedByPage=false, blocked=false;
  function stop() {
    if (!video.paused) {
      pausedByPage=true;
      video.pause();
    }
  }
  function update() {
    if (!visible || document.hidden) return stop();
    if (userPaused || video.ended || blocked || !autoAllowed() || !video.paused) return;
    video.muted=true;
    video.play().catch(error=>{
      if (error.name==='AbortError') return;
      blocked=true;
      video.controls=true;
    });
  }
  video.controls=!autoAllowed();
  video.addEventListener('play',()=>{
    pausedByPage=false;
    userPaused=false;
    blocked=false;
    films.forEach(other=>{ if(other!==video) other.pause(); });
  });
  video.addEventListener('pause',()=>{
    if (!pausedByPage && !video.ended && !video.seeking) userPaused=true;
    pausedByPage=false;
  });
  // Use the native transport on demand. No permanent play badge.
  const reveal=()=>{ video.controls=true; };
  ['pointermove','pointerdown','focus','ended','error'].forEach(event=>video.addEventListener(event,reveal));
  video.addEventListener('pointerleave',()=>{
    if(!video.paused && !video.matches(':focus-visible')) video.controls=false;
  });
  const observer=new IntersectionObserver(([entry])=>{
    if(document.fullscreenElement===video || video.webkitDisplayingFullscreen) return;
    if(entry.intersectionRatio>=.55) visible=true;
    else if(entry.intersectionRatio<.25) visible=false;
    update();
  },{threshold:[0,.25,.55]});
  observer.observe(video);
  document.addEventListener('visibilitychange',update);
  function motionChanged(){
    if(!autoAllowed()) { stop(); reveal(); }
    else update();
  }
  reduced.addEventListener('change',motionChanged);
  navigator.connection?.addEventListener('change',motionChanged);
  return src=>{
    if(video.getAttribute('src')===src) return;
    stop();
    video.src=src;
    blocked=false;
    video.controls=userPaused || !autoAllowed();
    update();
  };
}

const switchPreview=films.map(player)[1];
function setLanguage(requested){
  const lang=languages.includes(requested)?requested:'ko';
  const index=languages.indexOf(lang);
  const text=key=>messages[key][index];
  const folder=lang==='en'?'en-US':lang;
  document.documentElement.lang=lang;
  document.title=text(edition==='teaser'?'titleSoon':'title');
  one('meta[property="og:title"]').content=document.title;
  all('meta[name="description"],meta[property="og:description"]').forEach(el=>el.content=text('description'));
  all('[data-copy]').forEach(el=>el.textContent=text(el.dataset.copy));
  all('[data-label]').forEach(el=>el.setAttribute('aria-label',text(el.dataset.label)));
  all('[data-alt]').forEach(el=>el.alt=text(el.dataset.alt));
  langLinks.forEach(link=>{
    if (link.hreflang===lang) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  });
  const region={ko:'kr/',ja:'jp/',en:''}[lang];
  all('[data-store]').forEach(el=>el.href='https://apps.apple.com/'+region+'app/id6814966578');
  one('[data-copy=privacy]').href='?lang='+lang+'#privacy-'+lang;
  all('[data-shot]').forEach(link=>{
    const src=media(storeMedia+'screenshots/'+folder+'/'+link.dataset.shot+'.png');
    link.href=src;
    const image=link.querySelector('img');
    if(image.getAttribute('src')!==src) image.src=src;
  });
  switchPreview(media(storeMedia+'videos/'+folder+'/Little-Visit-Mac-App-Preview-'+lang.toUpperCase()+'.mp4'));
  fitTitle();
}
function refreshLinks(){
  langLinks.forEach(link=>{
    const url=new URL(location.href);
    url.searchParams.set('lang',link.hreflang);
    url.hash=url.hash.replace(/-(en|ko|ja)$/, '-'+link.hreflang);
    link.href=url.href;
  });
}
function fromURL(){
  
  const hashLang=location.hash.match(/-(en|ko|ja)$/)?.[1];
  setLanguage(hashLang || new URL(location.href).searchParams.get('lang') || 'en');
  refreshLinks();
}
langLinks.forEach(link=>link.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey) return;
  refreshLinks();
  try { history.replaceState(null,'',link.href); }
  catch { return; } // Local file viewers can require normal navigation.
  event.preventDefault();
  fromURL();
}));
window.addEventListener('hashchange',fromURL);
window.addEventListener('popstate',fromURL);
fromURL();

if(!reduced.matches){
  const portraits=new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting) return;
      target.classList.add('arrived');
      portraits.unobserve(target);
    });
  },{threshold:.08});
  all('.friend').forEach((item,i)=>{
    item.style.setProperty('--delay',(i%7)*26+'ms');
    portraits.observe(item);
  });
}

function rail(list,group){
  const items=[...list.children];
  let lastWidth=list.clientWidth, chosen=0;
  const index=()=>{
    const point=list.scrollLeft;
    const nearest=items.map(el=>Math.abs(el.offsetLeft-items[0].offsetLeft-point));
    return nearest.indexOf(Math.min(...nearest));
  };
  function seek(i,smooth=true){
    chosen=i;
    const x=items[i].offsetLeft-items[0].offsetLeft;
    list.scrollTo({left:x,behavior:smooth&&!reduced.matches?'smooth':'instant'});
  }
  function move(by){
    const last=list.scrollWidth-list.clientWidth;
    const n=index();
    if(by===1 && list.scrollLeft>=last-2)seek(0);
    else if(by===-1 && list.scrollLeft<=2)seek(items.length-1);
    else seek(Math.max(0,Math.min(items.length-1,n+by)));
  }
  list.addEventListener('scroll',()=>{
    if(lastWidth===list.clientWidth)chosen=index();
  },{passive:true});
  new ResizeObserver(()=>{
    if(lastWidth!==list.clientWidth){
      lastWidth=list.clientWidth;
      seek(chosen,false);
    }
  }).observe(list);
  group.hidden=false;
  group.querySelector('.prev').addEventListener('click',()=>move(-1));
  group.querySelector('.next').addEventListener('click',()=>move(1));
  return seek;
}
const focusScreen=rail(one('.screens'),one('.tour .arrows'));
// The browser can restore a previous horizontal offset at the end of loading.
focusScreen(2,false);
window.addEventListener('pageshow',event=>{
  if(!event.persisted) focusScreen(2,false);
});
document.documentElement.classList.add('ready');

// Date is absolute (Korea time). A backgrounded tab catches up when shown.
function syncEdition(){
  if(edition!=='teaser')return;
  const remaining=Date.parse(document.body.dataset.launch)-Date.now();
  if(remaining>0) {
    window.clearTimeout(syncEdition.timer);
    syncEdition.timer=window.setTimeout(syncEdition,Math.min(remaining,86400000));
    return;
  }
  const release=one('#after-launch').content;
  one('.hero .message').replaceWith(release.querySelector('.message'));
  one('.hero .actions').replaceWith(release.querySelector('.actions'));
  one('.start > div').replaceWith(release.querySelector('.details'));
  edition=document.body.dataset.edition='release';
  fromURL();
}
syncEdition();
window.addEventListener('pageshow',syncEdition);
document.addEventListener('visibilitychange',syncEdition);
