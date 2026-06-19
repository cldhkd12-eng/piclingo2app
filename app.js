function logo(size){
  var isSplash = (current === 'splash');
  var imgName = isSplash ? 'app_logo_yellow.png' : 'app_logo.png';
  var style = 'object-fit: contain;';
  if (isSplash) {
    style += ' background: transparent;';
  } else {
    style += ' background: #ffffff; border-radius: ' + Math.round(size * 0.2) + 'px; padding: ' + Math.round(size * 0.08) + 'px; box-shadow: 0 4px 12px rgba(0,0,0,0.04);';
  }
  return '<img src="' + imgName + '" width="'+size+'" height="'+size+'" style="'+style+'" alt="PicLingo">';
}

var CATS = {
  food:{name:"음식점", color:"#E0625A", bg:"#FFEAEA", count:124, banner:"linear-gradient(135deg,#E0625A,#B23B45)",
    icon:'<path d="M3 2v7c0 1.1.9 2 2 2a2 2 0 0 0 2-2V2M5 2v9M21 15V2a5 5 0 0 0-3 9v11"/>',
    sub:"현지인처럼 주문하는 데 유용한 표현들이에요.", filters:["전체","주문","요청","결제"],
    tip:"문장 끝에 please 를 붙이면 어디서든 정중하고 부드러운 인상을 줄 수 있어요.",
    phrases:[
      {intent:"추천 메뉴가 뭐예요?", say:"What do you recommend?", pron:"왓 두 유 레커멘드?", tags:["주문","필수"]},
      {intent:"덜 맵게 해주세요", say:"Please make it less spicy", pron:"플리즈 메이크 잇 레스 스파이시", tags:["요청","맛 조절"]},
      {intent:"계산서 주시겠어요?", say:"Can I get the check?", pron:"캔 아이 겟 더 체크?", tags:["결제","정중"]},
      {intent:"포장해 주세요", say:"Can I get this to go?", pron:"캔 아이 겟 디스 투 고?", tags:["요청","포장"]},
      {intent:"물 좀 주시겠어요?", say:"Could I have some water?", pron:"쿠드 아이 해브 섬 워터?", tags:["요청"]}]},
  shopping:{name:"쇼핑", color:"#8B5CF6", bg:"#F1E9FF", count:92, banner:"linear-gradient(135deg,#8B5CF6,#6D3DD6)",
    icon:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
    sub:"가격 흥정부터 사이즈 문의까지 한 번에.", filters:["전체","가격","사이즈","결제"],
    tip:"가격을 물을 땐 How much is this? 가 가장 무난하고 자연스러워요.",
    phrases:[
      {intent:"이거 얼마예요?", say:"How much is this?", pron:"하우 머치 이즈 디스?", tags:["가격","필수"]},
      {intent:"입어봐도 될까요?", say:"Can I try this on?", pron:"캔 아이 트라이 디스 온?", tags:["사이즈"]},
      {intent:"조금만 깎아주세요", say:"Can you give me a discount?", pron:"캔 유 기브 미 어 디스카운트?", tags:["가격","흥정"]},
      {intent:"카드로 계산할게요", say:"I'll pay by card", pron:"아일 페이 바이 카드", tags:["결제"]}]},
  hotel:{name:"호텔 & 숙소", color:"#D9A300", bg:"#FFF4D6", count:56, banner:"linear-gradient(135deg,#E0A93B,#B97E1E)",
    icon:'<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20"/>',
    sub:"체크인부터 객실 요청까지 편하게 말해보세요.", filters:["전체","체크인","요청","문의"],
    tip:"체크인 시 예약자 이름과 함께 말하면 훨씬 빠르게 안내받을 수 있어요.",
    phrases:[
      {intent:"체크인 하고 싶어요", say:"I'd like to check in", pron:"아이드 라이크 투 체크 인", tags:["체크인","필수"]},
      {intent:"수건 좀 더 주실 수 있나요?", say:"Can I have some more towels?", pron:"캔 아이 해브 섬 모어 타월스?", tags:["요청"]},
      {intent:"조식은 몇 시인가요?", say:"What time is breakfast?", pron:"왓 타임 이즈 브렉퍼스트?", tags:["문의"]},
      {intent:"와이파이 비밀번호가 뭐예요?", say:"What's the Wi-Fi password?", pron:"왓츠 더 와이파이 패스워드?", tags:["문의"]}]},
  traffic:{name:"교통", color:"#3B82F6", bg:"#E3F0FF", count:86, banner:"linear-gradient(135deg,#3B82F6,#1E5BD0)",
    icon:'<path d="M8 6v6m8-6v6M4 11h16M5 17V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM7 19v2M17 19v2"/>',
    sub:"길을 묻고 목적지까지 막힘없이 이동해요.", filters:["전체","길찾기","택시","대중교통"],
    tip:"목적지 이름은 또박또박, 가능하면 지도를 함께 보여주면 확실해요.",
    phrases:[
      {intent:"지하철역이 어디예요?", say:"Where is the subway station?", pron:"웨어 이즈 더 서브웨이 스테이션?", tags:["길찾기","필수"]},
      {intent:"여기서 내려주세요", say:"Please drop me off here", pron:"플리즈 드롭 미 오프 히어", tags:["택시"]},
      {intent:"시내까지 얼마나 걸려요?", say:"How long to the city center?", pron:"하우 롱 투 더 시티 센터?", tags:["문의"]},
      {intent:"공항 가는 버스는 어디서 타요?", say:"Where do I catch the airport bus?", pron:"웨어 두 아이 캐치 디 에어포트 버스?", tags:["대중교통"]}]},
  hospital:{name:"병원 & 건강", color:"#EC4C68", bg:"#FFE9EE", count:48, banner:"linear-gradient(135deg,#EC4C68,#C42B4C)",
    icon:'<path d="M12 8v8M8 12h8"/><rect x="3" y="4" width="18" height="16" rx="3"/>',
    sub:"증상을 정확히 전달해 빠르게 도움받으세요.", filters:["전체","응급","증상","약국"],
    tip:"급할 땐 It's an emergency. 라고 먼저 말하면 우선 안내받을 수 있어요.",
    phrases:[
      {intent:"의사를 불러주세요", say:"Please call a doctor", pron:"플리즈 콜 어 닥터", tags:["응급","필수"]},
      {intent:"배가 아파요", say:"My stomach hurts", pron:"마이 스토먹 허츠", tags:["증상"]},
      {intent:"약국이 어디에 있나요?", say:"Where is the pharmacy?", pron:"웨어 이즈 더 파머시?", tags:["약국"]},
      {intent:"머리가 어지러워요", say:"I feel dizzy", pron:"아이 필 디지", tags:["증상"]}]},
  sight:{name:"관광", color:"#22A565", bg:"#E2F7EC", count:74, banner:"linear-gradient(135deg,#22A565,#137A47)",
    icon:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.5"/>',
    sub:"명소를 더 깊이 즐기는 표현을 모았어요.", filters:["전체","입장","사진","안내"],
    tip:"사진을 부탁할 땐 Could you take a photo of us? 가 가장 정중해요.",
    phrases:[
      {intent:"입장료가 얼마예요?", say:"How much is the entrance fee?", pron:"하우 머치 이즈 디 엔트런스 피?", tags:["입장","필수"]},
      {intent:"사진 좀 찍어주시겠어요?", say:"Could you take a photo of us?", pron:"쿠드 유 테이크 어 포토 오브 어스?", tags:["사진"]},
      {intent:"여기서 사진 찍어도 되나요?", say:"Can I take pictures here?", pron:"캔 아이 테이크 픽처스 히어?", tags:["사진","허가"]},
      {intent:"가장 가까운 화장실이 어디예요?", say:"Where is the nearest restroom?", pron:"웨어 이즈 더 니어리스트 레스트룸?", tags:["안내"]}]}
};
var CAT_ORDER=["food","shopping","hotel","traffic","hospital","sight"];
var QUICK={"안녕하세요":"Hello","감사합니다":"Thank you","죄송합니다":"I'm sorry","실례합니다":"Excuse me","얼마예요":"How much is it?","화장실이 어디예요":"Where is the restroom?","도와주세요":"Please help me","메뉴 주세요":"Menu, please","계산서 주세요":"Check, please","물 주세요":"Water, please","이거 주세요":"I'll have this one","길을 잃었어요":"I'm lost","사진 찍어주세요":"Please take a photo"};

var saved=[], notif=true, current='splash', currentCat=null, activeTag='전체';
var stage=document.getElementById('stage'), nav=document.getElementById('nav'), sbar=document.getElementById('statusbar');
var navHistory=[];
var currentUser = {
  name: "PicLingo",
  email: "hello@piclingo.app",
  provider: "local",
  avatarInitials: ""
};
function socialLogin(provider) {
  var overlay = document.getElementById('overlay');
  var content = '';
  if (provider === 'google') {
    content = '<div class="modal" style="max-width:320px;text-align:left;padding:24px;border-radius:28px;background:#fff;box-shadow:var(--shadow-lg)">' +
      '<div style="text-align:center;margin-bottom:20px;">' +
      '<svg width="32" height="32" viewBox="0 0 24 24" style="margin-bottom:8px;"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22-.03-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>' +
      '<h3 style="font-size:18px;font-weight:900;color:#1a1a1a;">구글 계정으로 로그인</h3>' +
      '<p style="font-size:12.5px;color:#5f6368;margin-top:4px;">PicLingo 연결</p>' +
      '</div>' +
      '<div style="border:2px solid #f1f3f4;border-radius:16px;overflow:hidden;">' +
      '<div onclick="selectSocialUser(\'google\', \'김여행\', \'traveler.kim@gmail.com\')" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:2px solid #f1f3f4;background:#fff;" onmouseover="this.style.background=\'#f8f9fa\'" onmouseout="this.style.background=\'#fff\'">' +
      '<div style="width:36px;height:36px;border-radius:50%;background:#e8f0fe;color:#1a73e8;display:grid;place-items:center;font-weight:800;font-size:14px;">김</div>' +
      '<div>' +
      '<div style="font-size:14px;font-weight:800;color:#3c4043;">김여행</div>' +
      '<div style="font-size:12px;color:#5f6368;">traveler.kim@gmail.com</div>' +
      '</div>' +
      '</div>' +
      '<div onclick="selectSocialUser(\'google\', \'이글로벌\', \'global.lee@gmail.com\')" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;background:#fff;" onmouseover="this.style.background=\'#f8f9fa\'" onmouseout="this.style.background=\'#fff\'">' +
      '<div style="width:36px;height:36px;border-radius:50%;background:#e8f0fe;color:#1a73e8;display:grid;place-items:center;font-weight:800;font-size:14px;">이</div>' +
      '<div>' +
      '<div style="font-size:14px;font-weight:800;color:#3c4043;">이글로벌</div>' +
      '<div style="font-size:12px;color:#5f6368;">global.lee@gmail.com</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<button onclick="closeModal()" style="width:100%;margin-top:16px;height:48px;border-radius:16px;background:#f1f3f4;color:#3c4043;font-size:14px;font-weight:800;">취소</button>' +
      '</div>';
  } else if (provider === 'kakao') {
    content = '<div class="modal" style="max-width:320px;text-align:left;padding:24px;border-radius:28px;background:#fff;box-shadow:var(--shadow-lg)">' +
      '<div style="text-align:center;margin-bottom:20px;">' +
      '<div style="width:44px;height:44px;border-radius:50%;background:#FEE500;display:grid;place-items:center;margin:0 auto 8px;box-shadow:0 4px 10px rgba(254,229,0,0.3)">' +
      '<svg width="22" height="20" viewBox="0 0 24 22" fill="#3A1D1D"><path d="M12 2C6.5 2 2 5.6 2 10c0 2.8 1.9 5.3 4.7 6.7-.2.7-.7 2.6-.8 3-.1.5.2.5.4.4.2-.1 2.6-1.8 3.7-2.5.7.1 1.4.1 2 .1 5.5 0 10-3.6 10-8S17.5 2 12 2z"/></svg>' +
      '</div>' +
      '<h3 style="font-size:18px;font-weight:900;color:#191919;">카카오 로그인</h3>' +
      '<p style="font-size:12.5px;color:#666;margin-top:4px;">간편로그인으로 빠르게 시작하세요</p>' +
      '</div>' +
      '<div style="border:2px solid #f9f9f9;border-radius:16px;overflow:hidden;">' +
      '<div onclick="selectSocialUser(\'kakao\', \'라이언\', \'ryan.travel@kakao.com\')" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;border-bottom:2px solid #f9f9f9;background:#fff;" onmouseover="this.style.background=\'#f9f9f9\'" onmouseout="this.style.background=\'#fff\'">' +
      '<div style="width:36px;height:36px;border-radius:50%;background:#FEE500;color:#3A1D1D;display:grid;place-items:center;font-weight:800;font-size:14px;">라</div>' +
      '<div>' +
      '<div style="font-size:14px;font-weight:800;color:#191919;">라이언</div>' +
      '<div style="font-size:12px;color:#666;">ryan.travel@kakao.com</div>' +
      '</div>' +
      '</div>' +
      '<div onclick="selectSocialUser(\'kakao\', \'네오\', \'neo.world@kakao.com\')" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;background:#fff;" onmouseover="this.style.background=\'#f9f9f9\'" onmouseout="this.style.background=\'#fff\'">' +
      '<div style="width:36px;height:36px;border-radius:50%;background:#ECEFF1;color:#37474F;display:grid;place-items:center;font-weight:800;font-size:14px;">네</div>' +
      '<div>' +
      '<div style="font-size:14px;font-weight:800;color:#191919;">네오</div>' +
      '<div style="font-size:12px;color:#666;">neo.world@kakao.com</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<button onclick="closeModal()" style="width:100%;margin-top:16px;height:48px;border-radius:16px;background:#f5f5f5;color:#666;font-size:14px;font-weight:800;">취소</button>' +
      '</div>';
  } else if (provider === 'naver') {
    content = '<div class="modal" style="max-width:320px;text-align:left;padding:24px;border-radius:28px;background:#fff;box-shadow:var(--shadow-lg)">' +
      '<div style="text-align:center;margin-bottom:20px;">' +
      '<div style="width:44px;height:44px;border-radius:50%;background:#03C75A;display:grid;place-items:center;margin:0 auto 8px;color:#fff;font-weight:900;font-size:20px;box-shadow:0 4px 10px rgba(3,199,90,0.3)">N</div>' +
      '<h3 style="font-size:18px;font-weight:900;color:#191919;">네이버 로그인</h3>' +
      '<p style="font-size:12.5px;color:#666;margin-top:4px;">네이버 아이디로 간편하게 로그인</p>' +
      '</div>' +
      '<div style="border:2px solid #f9f9f9;border-radius:16px;overflow:hidden;">' +
      '<div onclick="selectSocialUser(\'naver\', \'초록여행자\', \'travel.green@naver.com\')" style="display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;background:#fff;" onmouseover="this.style.background=\'#f9f9f9\'" onmouseout="this.style.background=\'#fff\'">' +
      '<div style="width:36px;height:36px;border-radius:50%;background:#03C75A;color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px;">초</div>' +
      '<div>' +
      '<div style="font-size:14px;font-weight:800;color:#191919;">초록여행자</div>' +
      '<div style="font-size:12px;color:#666;">travel.green@naver.com</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<button onclick="closeModal()" style="width:100%;margin-top:16px;height:48px;border-radius:16px;background:#f5f5f5;color:#666;font-size:14px;font-weight:800;">취소</button>' +
      '</div>';
  }
  overlay.innerHTML = content;
  overlay.classList.add('show');
}
function selectSocialUser(provider, name, email) {
  closeModal();
  toast(provider === 'google' ? '구글 계정으로 로그인 완료!' : '카카오 계정으로 로그인 완료!');
  currentUser.name = name;
  currentUser.email = email;
  currentUser.provider = provider;
  currentUser.avatarInitials = name.charAt(0);
  setTimeout(function(){
    go('home');
  }, 500);
}
function goBack(){
  if(navHistory.length>0){
    var prev=navHistory.pop();
    go(prev.tab,prev.arg,true);
  }else{
    if(current!=='home')go('home',null,true);
  }
}
function ico(p,sz,sw){sz=sz||20;sw=sw||2;return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';}
var I={
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  cam:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  back:'<path d="M19 12H5M11 18l-6-6 6-6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  search:'<path d="m21 21-4.3-4.3M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"/>',
  sound:'<path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7"/>',
  copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  bm:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  bmf:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" fill="currentColor"/>',
  bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>',
  chev:'<path d="m9 18 6-6-6-6"/>',swap:'<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>',
  flash:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 6 9-6"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  star:'<path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.5 6.8L12 17.3 5.9 20.9l1.5-6.8L2.2 8.9l6.9-.6z"/>',
  gallery:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>'
};
function isSaved(p){return saved.some(function(s){return s.intent===p.intent;});}
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('show');},1700);}
function speak(text,lang){try{var u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=lang.indexOf('ko')===0?1:.92;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){toast('이 브라우저는 음성을 지원하지 않아요');}}
function copy(t){try{navigator.clipboard.writeText(t);}catch(e){}toast('복사되었어요');}
function closeModal(){document.getElementById('overlay').classList.remove('show');}
function toggleSave(k,idx,btn){var p=CATS[k].phrases[idx];var i=saved.findIndex(function(s){return s.intent===p.intent;});
  if(i>=0){saved.splice(i,1);if(btn){btn.classList.remove('on');btn.innerHTML=ico(I.bm,18);}toast('저장 목록에서 뺐어요');}
  else{var o={};for(var key in p)o[key]=p[key];o.cat=CATS[k].name;saved.push(o);if(btn){btn.classList.add('on');btn.innerHTML=ico(I.bmf,18);}document.getElementById('overlay').classList.add('show');}}

function go(tab,arg,isBack){
  if(tab==='splash'||tab==='login'){
    navHistory=[];
  }else if(!isBack&&current!==tab){
    navHistory.push({tab:current,arg:currentCat});
  }
  current=tab; if(tab==='category')currentCat=arg;
  var noNav=(tab==='splash'||tab==='login'||tab==='signup');
  nav.classList.toggle('hide',noNav);
  sbar.classList.toggle('light',tab==='splash');
  render();
  var map={home:'home',camera:'camera',phrases:'phrases',category:'phrases',saved:'saved',settings:null};
  var items=document.querySelectorAll('.navitem');
  for(var n=0;n<items.length;n++)items[n].classList.toggle('on',items[n].dataset.tab===map[tab]);
}

function render(){
  var h='';
  if(current==='splash')h=scrSplash();
  else if(current==='login')h=scrLogin();
  else if(current==='signup')h=scrSignup();
  else if(current==='home')h=scrHome();
  else if(current==='camera')h=scrCamera();
  else if(current==='phrases')h=scrPhrases();
  else if(current==='category')h=scrCategory(currentCat);
  else if(current==='saved')h=scrSaved();
  else if(current==='settings')h=scrSettings();
  stage.innerHTML='<div class="screen active">'+h+'</div>';
}

function scrSplash(){setTimeout(function(){if(current==='splash')go('login');},2000);
  return '<div class="splash" onclick="go(\'login\')"><div class="logobig">'+logo(108)+'</div><div class="wm">PicLingo</div><div class="tag">당신의 든든한 현지 친구</div><div class="loader"><i></i><i></i><i></i></div></div>';}

function travelIllo(){return '<img src="welcome_illo.png" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" alt="Welcome">';}
function scrLogin(){return '<div class="auth"><div class="authtop">'+logo(88)+'<div class="wm" style="margin-top:12px">PicLingo</div><div class="tag">당신의 든든한 현지 친구</div></div><div class="authpad"><div class="illo">'+travelIllo()+'</div><div class="welcome"><h2>다시 오셨군요!</h2><p>여행하고 번역할 준비 되셨나요?</p></div><div class="field"><label>이메일</label><div class="inp">'+ico(I.mail,18)+'<input type="email" placeholder="hello@traveler.com"></div></div><div class="field"><label>비밀번호</label><div class="inp">'+ico(I.lock,18)+'<input type="password" id="pw1" placeholder="********"><button class="eye" onclick="togPw(\'pw1\',this)">'+ico(I.eye,18)+'</button></div></div><div class="forgot"><a>비밀번호를 잊으셨나요?</a></div><button class="bigbtn primary" onclick="auth()">로그인 '+ico(I.arrow,18,2.4)+'</button><button class="bigbtn outline" onclick="go(\'signup\')">회원가입</button><div class="ordiv">또는 다음으로 계속하기</div><div class="socials"><button class="soc" style="background:#03C75A" onclick="socialLogin(\'naver\')">N</button><button class="soc" style="background:#FEE500;color:#3A1D1D" onclick="socialLogin(\'kakao\')"><svg width="22" height="20" viewBox="0 0 24 22" fill="#3A1D1D"><path d="M12 2C6.5 2 2 5.6 2 10c0 2.8 1.9 5.3 4.7 6.7-.2.7-.7 2.6-.8 3-.1.5.2.5.4.4.2-.1 2.6-1.8 3.7-2.5.7.1 1.4.1 2 .1 5.5 0 10-3.6 10-8S17.5 2 12 2z"/></svg></button><button class="soc" style="background:#fff;border:1px solid var(--line)" onclick="socialLogin(\'google\')"><svg width="22" height="22" viewBox="0 0 24 24"><path fill="#4285F4" d="M22 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3.1-4.5 3.1-7.5z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.4-2.6c-.9.6-2.1 1-3.2 1-2.5 0-4.6-1.7-5.4-4H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.6 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.6L6.6 14z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.6 10c.8-2.3 2.9-4 5.4-4z"/></svg></button><button class="soc" style="background:#1877F2" onclick="auth()"><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7v-3.5h3.1V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.2h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg></button></div><div class="terms">계속 진행하면 <u>이용약관</u>과 개인정보 처리방침에<br>동의하는 것으로 간주됩니다.</div></div></div>';}
function togPw(id,btn){var el=document.getElementById(id);el.type=el.type==='password'?'text':'password';btn.style.color=el.type==='text'?'var(--y-text)':'var(--muted)';}
function auth(){toast('환영해요! 로그인 중...');setTimeout(function(){go('home');},650);}

function scrSignup(){return '<div class="auth"><div class="subhead" style="padding:14px 26px 4px"><button class="back" onclick="goBack()">'+ico(I.back,20,2.4)+'</button><div style="flex:1;text-align:center;font-weight:800;color:var(--y-text);font-size:19px;margin-right:38px">PicLingo</div></div><div class="authpad" style="padding-top:6px"><div style="text-align:center;margin-top:8px">'+logo(64)+'<h2 style="font-size:25px;font-weight:800;letter-spacing:-.03em;margin-top:14px">PicLingo 시작하기</h2><p style="font-size:14px;color:var(--muted);margin-top:6px">오늘, 친근한 여정을 함께 시작해요</p></div><div class="field"><label>이름</label><div class="inp">'+ico(I.user,18)+'<input placeholder="홍길동"></div></div><div class="field"><label>이메일</label><div class="inp">'+ico(I.mail,18)+'<input type="email" placeholder="hong@example.com"></div></div><div class="field"><label>비밀번호</label><div class="inp">'+ico(I.lock,18)+'<input type="password" id="pw2" placeholder="********"><button class="eye" onclick="togPw(\'pw2\',this)">'+ico(I.eye,18)+'</button></div></div><div class="field"><label>비밀번호 확인</label><div class="inp">'+ico(I.lock,18)+'<input type="password" id="pw3" placeholder="********"><button class="eye" onclick="togPw(\'pw3\',this)">'+ico(I.eye,18)+'</button></div></div><button class="bigbtn primary" onclick="signupGo()">계정 만들기</button><div class="switchline">이미 계정이 있으신가요? <b onclick="go(\'login\')">로그인</b></div></div></div>';}
function signupGo(){toast('계정을 만들었어요!');setTimeout(function(){go('home');},700);}

function appbar(){
  var showBack = (current !== 'home' || navHistory.length > 0);
  var backBtn = showBack ? '<button class="back" onclick="goBack()" style="margin-right:12px;width:38px;height:38px;border-radius:12px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;color:var(--ink);box-shadow:var(--shadow-sm);transition:transform .12s">'+ico(I.back,20,2.4)+'</button>' : '';
  return '<div class="appbar" style="display:flex;align-items:center">'+backBtn+'<div class="brand" style="flex:1">'+logo(36)+' PicLingo</div><button class="iconbtn" onclick="go(\'settings\')">'+ico(I.gear,19)+'</button></div>';
}
function catGrid(){return CAT_ORDER.map(function(k){var c=CATS[k];return '<button class="cat" onclick="go(\'category\',\''+k+'\')"><div class="ico" style="background:'+c.bg+';color:'+c.color+'">'+ico(c.icon,21)+'</div><div class="name">'+c.name+'</div><div class="cnt">'+c.count+'개 표현</div></button>';}).join('');}
function scrHome(){return '<div class="scroll">'+appbar()+'<div style="margin:2px 2px 0"><div class="h-title">오늘은 어디를<br>여행해 볼까요?</div><div class="h-sub">사진 한 장이면 메뉴판도, 표지판도 바로 번역돼요.</div></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px"><div class="sec-title">빠른 번역</div></div><div class="qbar"><input id="qinput" placeholder="번역할 내용을 입력하세요..." onkeydown="if(event.key===\'Enter\')doQuick()"><button class="go" onclick="doQuick()">'+ico(I.arrow,18,2.6)+'</button></div><div class="qresult" id="qresult"></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:24px"><div class="sec-title">상황별 표현</div><span class="link" onclick="go(\'phrases\')">전체 보기</span></div><div class="grid">'+catGrid()+'</div><div class="tip"><div class="b">'+ico(I.bulb,18)+'</div><div><div class="h">오늘의 여행 팁</div><div class="p">영어 오프라인 팩을 받아 두면 인터넷이 없는 곳에서도 번역할 수 있어요!</div></div></div></div>';}
function doQuick(){var inp=document.getElementById('qinput'),box=document.getElementById('qresult');var text=inp.value.trim();if(!text)return;
  box.classList.add('show');box.innerHTML='<div class="src">번역 중...</div><div class="out" style="color:var(--muted)">잠시만 기다려 주세요</div>';
  translate(text).then(function(out){var j=JSON.stringify(out).replace(/"/g,'&quot;');box.innerHTML='<div class="src">한국어 -> 영어</div><div class="out">'+out+'</div><div class="qa"><button class="minibtn" onclick="speak('+j+',\'en-US\')">'+ico(I.sound,18)+' 듣기</button><button class="minibtn" onclick="copy('+j+')">'+ico(I.copy,18)+' 복사</button></div>';});}
function translate(text){return fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:text})}).then(function(r){if(!r.ok)throw new Error('API Error');return r.json();}).then(function(d){if(d.translatedText)return d.translatedText;throw new Error('No translation');}).catch(function(){var key=Object.keys(QUICK).find(function(k){return text.indexOf(k)>=0;});return key?QUICK[key]:text+' (오프라인 - 표현집에서 찾지 못했어요)';});}

function scrCamera(){return '<div class="scroll"><div class="subhead"><button class="back" onclick="goBack()">'+ico(I.back,20,2.4)+'</button><div class="ttl">카메라 번역</div><button class="iconbtn">'+ico(I.flash,18)+'</button></div><div class="capture" id="cap"><div class="menu"></div><div class="scan"></div><div class="hint"><div class="ring">'+ico(I.cam,26)+'</div>메뉴나 표지판을 비추고<br>촬영 버튼을 눌러보세요</div>' +
  '<div class="menu-highlight h1" style="top: 55px; left: 37.5%; width: 14px; height: 85px;"></div>' +
  '<div class="menu-highlight h2" style="top: 195px; left: 35.5%; width: 14px; height: 70px;"></div>' +
  '<div class="menu-highlight h3" style="top: 195px; left: 40.5%; width: 14px; height: 70px;"></div>' +
  '<div class="menu-highlight h4" style="top: 195px; left: 45.5%; width: 14px; height: 70px;"></div>' +
  '<div class="menu-highlight h5" style="top: 195px; left: 50.5%; width: 14px; height: 70px;"></div>' +
  '<div class="menu-highlight h6" style="top: 55px; left: 55%; width: 14px; height: 85px;"></div>' +
  '<div class="menu-highlight h7" style="top: 55px; left: 73%; width: 14px; height: 85px;"></div>' +
  '<div class="menu-highlight h8" style="top: 230px; left: 8.5%; width: 55px; height: 85px;"></div>' +
  '<svg class="capture-lines" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:0; opacity:0; transition:opacity 0.4s;">' +
  '<line x1="32%" y1="60" x2="37.5%" y2="70" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '<line x1="30%" y1="200" x2="35.5%" y2="210" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '<line x1="36%" y1="230" x2="40.5%" y2="225" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '<line x1="45.5%" y1="165" x2="45.5%" y2="195" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '<line x1="52%" y1="110" x2="50.5%" y2="195" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '<line x1="58%" y1="50" x2="56.5%" y2="60" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '<line x1="74%" y1="165" x2="74%" y2="140" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '<line x1="10%" y1="160" x2="25%" y2="230" stroke="#FFC400" stroke-width="1.5" stroke-dasharray="3,3" />' +
  '</svg>' +
  '<span class="glasstag tag-yellow smalltag t1" style="top: 40px; left: 16%; z-index: 2;">Shoyu Ramen<small>쇼유라멘</small></span>' +
  '<span class="glasstag tag-white smalltag t2" style="top: 180px; left: 14%; z-index: 2;">Yakisoba<small>야키소바</small></span>' +
  '<span class="glasstag tag-yellow smalltag t3" style="top: 220px; left: 20%; z-index: 2;">Gyoza<small>교자</small></span>' +
  '<span class="glasstag tag-white smalltag t4" style="top: 150px; left: 39%; z-index: 2;">Udon<small>우동</small></span>' +
  '<span class="glasstag tag-yellow smalltag t5" style="top: 90px; left: 48%; z-index: 2;">Oden<small>오뎅</small></span>' +
  '<span class="glasstag tag-white smalltag t6" style="top: 40px; left: 60%; z-index: 2;">Shio Ramen<small>시오라멘</small></span>' +
  '<span class="glasstag tag-yellow smalltag t7" style="top: 165px; left: 75%; z-index: 2;">Oshinko<small>절임반찬</small></span>' +
  '<span class="glasstag tag-white smalltag t8" style="top: 130px; left: 2%; z-index: 2;">Draft Beer<small>생맥주</small></span></div><div class="shutterbar"><div class="smallcircle">'+ico(I.flash,20)+'</div><button class="shutter" onclick="capture(false)"></button><input type="file" id="albumInput" accept="image/*" style="display:none;" onchange="uploadImage(this)"><label for="albumInput" class="smallcircle" style="cursor:pointer;">'+ico(I.gallery,20)+'</label></div><div id="resultArea"></div></div>';}
function uploadImage(input) {
  if (input.files && input.files[0]) {
    var reader = new FileReader();
    reader.onload = function(e) {
      var cap = document.getElementById('cap');
      cap.style.backgroundImage = "url('" + e.target.result + "')";
      capture(true);
    };
    reader.readAsDataURL(input.files[0]);
  }
}
function capture(isUpload){var cap=document.getElementById('cap'),area=document.getElementById('resultArea');if(cap.classList.contains('done')&&!isUpload){cap.classList.remove('done');cap.style.backgroundImage="url('menu_background.png')";area.innerHTML='';return;}cap.classList.add('scanning');area.innerHTML='';toast('이미지 분석 중...');setTimeout(function(){cap.classList.remove('scanning');cap.classList.add('done');area.innerHTML=resultBlock(isUpload);if(isUpload){document.querySelector('.capture .t1').innerHTML="Welcome<small>환영합니다</small>";document.querySelector('.capture .t2').innerHTML="Delicious Food<small>맛있는 음식</small>";}else{document.querySelector('.capture .t1').innerHTML="Shoyu Ramen<small>쇼유라멘</small>";document.querySelector('.capture .t2').innerHTML="Yakisoba<small>야키소바</small>";}},1300);}
function resultBlock(isUpload){var items=isUpload?[{ko:"환영합니다",src:"Welcome · 사진 텍스트 번역",price:"성공"},{ko:"맛있는 음식",src:"Delicious Food · 식사 메뉴 발견",price:""}]:[{ko:"쇼유라멘",src:"醤油ラーメン · 깔끔한 간장 라멘",price:"850엔"},{ko:"야키소바",src:"焼きそば · 철판 볶음면",price:"730엔"},{ko:"교자",src:"餃자 / 餃子 · 바삭한 군만두",price:"480엔"},{ko:"생맥주",src:"生ビール · 시원한 생맥주",price:"500엔"},{ko:"오뎅",src:"おでん · 모듬 오뎅",price:"450엔"}];var all=items.map(function(i){return i.ko+' '+i.price;}).join(', ');var koAll=items.map(function(i){return i.ko;}).join(', ');return '<div class="langflip"><span class="lp">'+(isUpload?'영어':'일본어')+'</span><span class="sw">'+ico(I.swap,16,2.4)+'</span><span class="lp">한국어</span></div><div class="reslabel">번역된 텍스트</div><div class="transcard">'+items.map(function(i){return '<div class="trow"><div><div class="ko">'+i.ko+'</div><div class="src">'+i.src+'</div></div><div class="price">'+i.price+'</div></div>';}).join('')+'<div class="actions"><button class="btn ghost" onclick="copy(\''+all+'\')">'+ico(I.copy,18)+' 복사하기</button><button class="btn primary" onclick="speak(\''+koAll+'\',\'ko-KR\')">'+ico(I.sound,18)+' 듣기</button></div></div>';}

function scrPhrases(){return '<div class="scroll">'+appbar()+'<div style="margin:2px 2px 0"><div class="h-title" style="font-size:25px">상황별 회화</div><div class="h-sub">상황을 골라 꼭 필요한 표현을 찾아보세요.</div></div><div class="search">'+ico(I.search,18)+'<input placeholder="표현 검색..." onkeyup="globalSearch(this.value)"></div><div class="grid" style="margin-top:14px">'+catGrid()+'</div></div>';}
function globalSearch(v){v=v.trim();if(!v)return;for(var i=0;i<CAT_ORDER.length;i++){var k=CAT_ORDER[i];if(CATS[k].phrases.some(function(p){return p.intent.indexOf(v)>=0||p.say.toLowerCase().indexOf(v.toLowerCase())>=0;})){go('category',k);var vv=v;setTimeout(function(){var s=document.getElementById('catSearch');if(s){s.value=vv;filterCat(vv);}},60);return;}}}

function scrCategory(key){var c=CATS[key];activeTag='전체';var chips=c.filters.map(function(f,i){return '<button class="chip '+(i===0?'on':'')+'" onclick="filterTag(this,\''+key+'\',\''+f+'\')">'+f+'</button>';}).join('');return '<div class="scroll"><div class="subhead"><button class="back" onclick="goBack()">'+ico(I.back,20,2.4)+'</button><div class="ttl">'+c.name+'</div></div><div class="h-sub" style="margin:14px 2px 0">'+c.sub+'</div><div class="chips">'+chips+'</div><div class="search" style="margin-top:14px">'+ico(I.search,18)+'<input id="catSearch" placeholder="표현 검색..." onkeyup="filterCat(this.value)"></div><div id="plist">'+listPhrases(key)+'</div><div class="tip-pink"><div class="h">'+ico(I.bulb,15,2.2)+' 여행 꿀팁</div><div class="p">'+c.tip+'</div></div></div>';}
function listPhrases(key,filter,tag){filter=filter||'';tag=tag||'전체';var c=CATS[key];var shown=0;var out=c.phrases.map(function(p,idx){if(filter&&!(p.intent.indexOf(filter)>=0||p.say.toLowerCase().indexOf(filter.toLowerCase())>=0))return '';if(tag&&tag!=='전체'&&p.tags.indexOf(tag)<0)return '';shown++;var feat=(idx===0&&!filter&&tag==='전체');var on=isSaved(p);var tags=p.tags.map(function(t){return '<span class="pt '+(t==='응급'?'urgent':'')+'">'+t+'</span>';}).join('');return '<div class="pcard '+(feat?'feat':'')+'">'+(feat?'<div class="star">'+ico(I.star,12)+' 자주 쓰는 표현</div>':'')+'<div class="row1"><div><div class="intent">'+p.intent+'</div><div class="say">'+p.say+'</div><div class="pron">'+p.pron+'</div><div class="ptags">'+tags+'</div></div><div class="tools"><button class="sound" onclick="speak(\''+p.say.replace(/'/g,"\\'")+'\',\'en-US\')">'+ico(I.sound,18)+'</button><button class="save '+(on?'on':'')+'" onclick="toggleSave(\''+key+'\','+idx+',this)">'+ico(on?I.bmf:I.bm,18)+'</button></div></div></div>';}).join('');return shown?out:'<div style="text-align:center;color:var(--muted);padding:36px 0;font-size:14px">검색 결과가 없어요</div>';}
function filterTag(btn,key,tag){var chips=document.querySelectorAll('.chip');for(var i=0;i<chips.length;i++)chips[i].classList.remove('on');btn.classList.add('on');activeTag=tag;document.getElementById('plist').innerHTML=listPhrases(key,document.getElementById('catSearch').value,tag);}
function filterCat(v){document.getElementById('plist').innerHTML=listPhrases(currentCat,v,activeTag);}

function scrSaved(){var body;if(!saved.length){body='<div class="empty"><div class="e-ic">'+ico(I.bm,30)+'</div><b>저장한 표현이 없어요</b><span>회화에서 마음에 드는 표현의<br>북마크를 눌러 저장해 보세요.</span></div>';}else{body=saved.map(function(s,i){return '<div class="savedcard"><div><div class="si">'+s.intent+'</div><div class="ss">'+s.say+'</div><div class="sr">'+s.pron+' · '+s.cat+'</div></div><div style="display:flex;flex-direction:column;gap:8px"><button class="sound" style="width:38px;height:38px;border-radius:12px;background:var(--grad-y);display:grid;place-items:center;color:var(--y-deep);box-shadow:var(--shadow-y)" onclick="speak(\''+s.say.replace(/'/g,"\\'")+'\',\'en-US\')">'+ico(I.sound,18)+'</button><button class="save on" style="width:38px;height:38px;border-radius:12px;background:#fff7e0;border:1px solid #ffe08a;display:grid;place-items:center;color:var(--y-text)" onclick="unsave('+i+')">'+ico(I.bmf,18)+'</button></div></div>';}).join('');}return '<div class="scroll">'+appbar()+'<div style="margin:2px 2px 0"><div class="h-title" style="font-size:25px">저장한 표현</div><div class="h-sub">'+(saved.length?saved.length+'개의 표현을 모았어요.':'언제든 다시 꺼내 볼 수 있어요.')+'</div></div>'+body+'</div>';}
function unsave(i){saved.splice(i,1);render();toast('저장 목록에서 뺐어요');}

function scrSettings(){
  var avContent = currentUser.avatarInitials ? currentUser.avatarInitials : ico(I.user,40);
  return '<div class="scroll"><div class="subhead"><button class="back" onclick="goBack()">'+ico(I.back,20,2.4)+'</button><div class="ttl">설정</div></div><div class="profile"><div class="av">'+avContent+'</div><div class="nm">'+currentUser.name+'</div><div class="em">'+currentUser.email+'</div></div><div class="glabel">계정</div><div class="group"><div class="grow"><span class="gi" style="background:#fff7e0;color:var(--y-text)">'+ico(I.user,18)+'</span><div class="gt"><b>내 정보 수정</b><span>이름, 이메일, 사진</span></div>'+ico(I.chev,18,2.2)+'</div><div class="grow"><span class="gi" style="background:#e3f0ff;color:#3B82F6">'+ico(I.lock,18)+'</span><div class="gt"><b>비밀번호 변경</b></div>'+ico(I.chev,18,2.2)+'</div></div><div class="glabel">앱 설정</div><div class="group"><div class="grow"><span class="gi" style="background:#fff7e0;color:var(--y-text)">'+ico('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',18)+'</span><div class="gt"><b>알림</b><span id="notifLbl">'+(notif?'켜짐':'꺼짐')+'</span></div><div class="toggle '+(notif?'on':'')+'" onclick="notif=!notif;this.classList.toggle(\'on\');document.getElementById(\'notifLbl\').textContent=notif?\'켜짐\':\'꺼짐\'"></div></div><div class="grow"><span class="gi" style="background:#f1e9ff;color:#8B5CF6">'+ico(I.swap,18)+'</span><div class="gt"><b>언어 설정</b><span>한국어 -> 영어</span></div>'+ico(I.chev,18,2.2)+'</div><div class="grow"><span class="gi" style="background:#eef0f2;color:var(--ink-2)">'+ico('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',18)+'</span><div class="gt"><b>화면 테마</b><span>라이트 모드</span></div>'+ico(I.chev,18,2.2)+'</div></div><div class="glabel">일반</div><div class="group"><div class="grow"><span class="gi" style="background:#fff7e0;color:var(--y-text)">'+ico('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',18)+'</span><div class="gt"><b>도움말 & 지원</b></div>'+ico(I.chev,18,2.2)+'</div><div class="grow"><span class="gi" style="background:#eef0f2;color:var(--ink-2)">'+ico('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',18)+'</span><div class="gt"><b>앱 정보</b><span>PicLingo v2.4.0</span></div>'+ico(I.chev,18,2.2)+'</div><div class="grow" onclick="go(\'login\')"><span class="gi" style="background:#ffeaea;color:#d6453a">'+ico('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',18)+'</span><div class="gt"><b style="color:#d6453a">로그아웃</b></div></div></div><div style="text-align:center;color:var(--muted);font-size:12.5px;margin-top:24px">호기심 많은 여행자를 위해 만들었어요 :)</div></div>';}

(function(){var items=document.querySelectorAll('.navitem');for(var n=0;n<items.length;n++){(function(el){el.onclick=function(){go(el.dataset.tab);};})(items[n]);}})();
function tick(){var d=new Date();document.getElementById('clock').textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');}
tick();setInterval(tick,10000);
go('splash');
