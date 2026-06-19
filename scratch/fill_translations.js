const fs = require('fs');
const path = require('path');

const TRANSLATIONS = {
  "추천 메뉴가 뭐예요?": {
    jp: { say: "おすすめは何ですか？", pron: "오스스메와 난데스카?" },
    us: { say: "What do you recommend?", pron: "왓 두 유 레커멘드?" },
    vn: { say: "Bạn gợi ý món gì?", pron: "반 고이 이 몬 지?" },
    th: { say: "มีเมนูแนะนำไหมครับ/ค่ะ", pron: "미 메누 내남 마이 캅/카?" },
    fr: { say: "Qu'est-ce que vous recommandez?", pron: "케스끄 부 르꼬망데?" },
    it: { say: "Cosa mi consiglia?", pron: "꼬자 미 꼰실리아?" },
    tw: { say: "有推薦的菜嗎？", pron: "요우 투이졘 더 차이 마?" },
    es: { say: "¿Qué me recomienda?", pron: "께 메 레꼬미엔다?" },
    cn: { say: "有什么推荐的菜吗？", pron: "요우 션머 투이졘 더 차이 마?" },
    ph: { say: "Ano ang maire-rekomenda mo?", pron: "아노 앙 마이레 레코멘다 모?" }
  },
  "고수 빼주세요": {
    jp: { say: "パクチー抜きでお願いします", pron: "파쿠치 누키데 오네가이시마스" },
    us: { say: "No cilantro, please", pron: "노 실란트로, 플리즈" },
    vn: { say: "Đừng cho rau mùi", pron: "듬 쪼 라우 무이" },
    th: { say: "ไม่ใส่ผักชีครับ/ค่ะ", pron: "마이 싸이 팍치 캅/카" },
    fr: { say: "Sans coriandre, s'il vous plaît", pron: "쌍 꼬리앙드르, 씰 부 플레" },
    it: { say: "Senza coriandolo, per favore", pron: "센짜 꼬리안돌lo, 뻬르 파보레" },
    tw: { say: "不要香菜", pron: "부야오 썅차이" },
    es: { say: "Sin cilantro, por favor", pron: "씬 씰란뜨로, 뽀르 파보르" },
    cn: { say: "不要香菜", pron: "부야오 썅차이" },
    ph: { say: "Walang wansoy, please", pron: "왈랑 완소이, 플리즈" }
  },
  "땅콩 알레르기가 있어요": {
    jp: { say: "ピーナッツアレルギーがあります", pron: "피낫츠 아레루기-가 아리마스" },
    us: { say: "I have a peanut allergy", pron: "아이 해브 어 피넛 앨러지" },
    vn: { say: "Tôi bị dị ứng đậu phộng", pron: "또이 비 지 응 더우 풍" },
    th: { say: "แพ้ถั่วลิสงครับ/ค่ะ", pron: "패 투어 리송 캅/카" },
    fr: { say: "J'ai une allergie aux arachides", pron: "재 뷴 알레르지 오 자라시드" },
    it: { say: "Ho un'allergia alle arachidi", pron: "오 우날레르지아 알레 아라끼디" },
    tw: { say: "我對花生過敏", pron: "워 두이 화셩 궈민" },
    es: { say: "Tengo alergia a los cacahuetes", pron: "뗑고 알레르히아 아 로스 까까웨떼스" },
    cn: { say: "我对花生过敏", pron: "워 두이 화셩 궈민" },
    ph: { say: "May allergy ako sa mani", pron: "마이 앨러지 아꼬 사 마니" }
  },
  "여기에 견과류가 들어있나요?": {
    jp: { say: "ここにナッツ類は入っていますか？", pron: "코코니 낫츠루이와 하잇테 이마스카?" },
    us: { say: "Does this contain nuts?", pron: "더즈 디스 컨테인 너츠?" },
    vn: { say: "Cái này có chứa hạt không?", pron: "까이 나이 코 쯔아 핫 콩?" },
    th: { say: "อันนี้มีถั่วไหมครับ/ค่ะ", pron: "안니 미 투어 마이 캅/카?" },
    fr: { say: "Est-ce que cela contient des noix?", pron: "에스끄 스라 꽁띠앙 데 누아?" },
    it: { say: "Questo contiene frutta a guscio?", pron: "꾸에스또 꼰띠에네 프룻따 아 구쇼?" },
    tw: { say: "這裡面有堅果嗎？", pron: "저 리몐 요우 졘궈 마?" },
    es: { say: "¿Esto contiene frutos secos?", pron: "에스또 꼰띠에네 프루또스 쎄꼬스?" },
    cn: { say: "这里面有坚果吗？", pron: "저 리몐 요우 졘궈 마?" },
    ph: { say: "May mani ba ito?", pron: "마이 마니 바 이또?" }
  },
  "유제품 알레르기가 있어요": {
    jp: { say: "乳製品アレルギーがあります", pron: "뉴-세-힌 아레루기-가 아리마스" },
    us: { say: "I have a dairy allergy", pron: "아이 해브 어 데어리 앨러지" },
    vn: { say: "Tôi bị dị ứng với các sản phẩm từ sữa", pron: "또이 비 지 응 버이 깍 산 팜 뜨 스아" },
    th: { say: "ฉันแพ้ผลิตภัณฑ์นมครับ/ค่ะ", pron: "찬 패 플릿따판 놈 캅/카" },
    fr: { say: "J'ai une allergie aux produits laitiers", pron: "재 뷴 알레르지 오 프로듀이 레티에" },
    it: { say: "Ho un'allergia ai prodotti lattiero-caseari", pron: "오 우날레르지아 아이 프로도띠 라띠에로 까세아리" },
    tw: { say: "我對乳製品過敏", pron: "워 두이 루즈핀 궈민" },
    es: { say: "Tengo alergia a los productos lácteos", pron: "뗑고 알레르히아 아 로스 프로둑또스 락떼오스" },
    cn: { say: "我对乳制品过敏", pron: "워 두이 루즈핀 궈민" },
    ph: { say: "May allergy ako sa mga produktong gatas", pron: "마이 앨러지 아꼬 사 mga 프로둑똥 가따스" }
  },
  "글루텐 프리 메뉴가 있나요?": {
    jp: { say: "グルテンフリーのメニューはありますか？", pron: "구루텐후리-노 메뉴-와 아리마스카?" },
    us: { say: "Do you have gluten-free options?", pron: "두 유 해브 글루텐 프리 옵션스?" },
    vn: { say: "Có thực đơn không chứa gluten không?", pron: "코 특 던 콩 쯔아 글루텐 콩?" },
    th: { say: "มีเมนูกลูเตนฟรีไหมครับ/ค่ะ", pron: "미 메누 글루텐 프리 마이 캅/카?" },
    fr: { say: "Avez-vous des options sans gluten?", pron: "아베 부 데 좁시옹 쌍 글루텐?" },
    it: { say: "Avete opzioni senza glutine?", pron: "아베떼 옵찌오니 센짜 글루티네?" },
    tw: { say: "有無需麩質的菜單嗎？", pron: "요우 우쉬푸즈 더 차이단 마?" },
    es: { say: "¿Tienen opciones sin gluten?", pron: "띠엔엔 옵찌오네스 신 글루텐?" },
    cn: { say: "有无麸质的菜单吗？", pron: "요우 우푸즈 더 차이단 마?" },
    ph: { say: "May gluten-free menu ba kayo?", pron: "마이 글루텐 프리 메뉴 바 까요?" }
  },
  "덜 맵게 해주세요": {
    jp: { say: "辛さを控えめにしてください", pron: "카라사오 히카에메니 시테 쿠다사이" },
    us: { say: "Please make it less spicy", pron: "플리즈 메이크 잇 레스 스파이시" },
    vn: { say: "Làm ơn cho bớt cay", pron: "람 언 쪼 벗 까이" },
    th: { say: "ขอเผ็ดน้อยหน่อยครับ/ค่ะ", pron: "꺼 펫 너이 너이 캅/카" },
    fr: { say: "Moins épicé, s'il vous plaît", pron: "무앙 제피세, 씰 부 플레" },
    it: { say: "Meno piccante, per favore", pron: "메노 삐깐떼, 뻬르 파보레" },
    tw: { say: "請做不那麼辣", pron: "칭 쭤 부 나머 라" },
    es: { say: "Menos picante, por favor", pron: "메노스 삐깐떼, 뽀르 파보르" },
    cn: { say: "请做得不那么辣", pron: "칭 쭤 더 부 나머 라" },
    ph: { say: "Gawin mong hindi masyadong maanghang, please", pron: "가윈 몽 힌디 마샤동 마앙항, 플리즈" }
  },
  "이걸로 주문할게요": {
    jp: { say: "これをお願いします", pron: "코레오 오네가이시마스" },
    us: { say: "I'll have this one, please", pron: "아일 해브 디스 원, 플리즈" },
    vn: { say: "Cho tôi gọi món này", pron: "쪼 또이 고이 몬 나이" },
    th: { say: "เอาอันนี้ครับ/ค่ะ", pron: "아오 안니 캅/카" },
    fr: { say: "Je vais prendre ceci, s'il vous plaît", pron: "즈 베 프란드르 스씨, 씰 부 플레" },
    it: { say: "Prendo questo, per favore", pron: "쁘렌도 꾸에스또, 뻬르 파보레" },
    tw: { say: "我要點這個", pron: "워 야오 뎬 저거" },
    es: { say: "Tomaré esto, por favor", pron: "또마레 에스또, 뽀르 파보르" },
    cn: { say: "我要点这个", pron: "워 야오 뎬 저거" },
    ph: { say: "Ito po ang o-orderin ko", pron: "이또 포 앙 오오더린 코" }
  },
  "대기 시간이 얼마나 되나요?": {
    jp: { say: "待ち時間はどのくらいですか？", pron: "마치지칸와 도노쿠라이데스카?" },
    us: { say: "How long is the wait?", pron: "하우 롱 이즈 더 웨이트?" },
    vn: { say: "Thời gian chờ đợi là bao lâu?", pron: "터이 지안 쩌 더이 라 바오 라우?" },
    th: { say: "ต้องรอนานเท่าไหร่ครับ/ค่ะ", pron: "Tong 러 난 타오라이 캅/카?" },
    fr: { say: "Combien de temps faut-il attendre?", pron: "꽁비앙 드 꽁 포 띨 아땅드르?" },
    it: { say: "Quanto c'è da aspettare?", pron: "꽌또 체 다 아스뻬따레?" },
    tw: { say: "要等多久？", pron: "야오 등 도우쥬?" },
    es: { say: "¿Cuánto dura la espera?", pron: "¿꽌또 두라 라 에스뻬라?" },
    cn: { say: "要等多久？", pron: "야오 등 도우쥬?" },
    ph: { say: "Gaano katagal ang paghihintay?", pron: "가아노 까따갈 앙 빡히힌따이?" }
  },
  "계산서 주시겠어요?": {
    jp: { say: "お会計をお願いします", pron: "오카이케-오 오네가이시마스" },
    us: { say: "Can I get the check?", pron: "캔 아이 겟 더 체크?" },
    vn: { say: "Cho tôi xin hóa đơn", pron: "쪼 또이 신 호아 돈" },
    th: { say: "เก็บเงินด้วยครับ/ค่ะ", pron: "겝 응언 두아이 캅/카" },
    fr: { say: "L'addition, s'il vous plaît", pron: "라디시옹, 씰 부 플레" },
    it: { say: "Il conto, per favore", pron: "일 꼰또, 뻬르 파보레" },
    tw: { say: "請給我帳單", pron: "칭 게이 워 쟝단" },
    es: { say: "La cuenta, por favor", pron: "라 꾸엔따, 뽀르 파보르" },
    cn: { say: "请给我账单", pron: "칭 게이 워 쟝단" },
    ph: { say: "Puwede po bang mahingi ang bill?", pron: "뿌웨데 포 방 마힝이 앙 빌?" }
  },
  "포장해 주세요": {
    jp: { say: "持ち帰りでお願いします", pron: "모치카에리데 오네가이시마스" },
    us: { say: "Can I get this to go?", pron: "캔 아이 겟 디스 투 고?" },
    vn: { say: "Cho tôi mang về", pron: "쪼 또이 망 베" },
    th: { say: "ใส่ห่อกลับบ้านครับ/ค่ะ", pron: "싸이 호 끌랍 반 캅/카" },
    fr: { say: "À emporter, s'il vous plaît", pron: "아 앙뽀르떼, 씰 부 플레" },
    it: { say: "Da portare via, per favore", pron: "다 뽀르따레 비아, 뻬르 파보레" },
    tw: { say: "請打包", pron: "칭 다바오" },
    es: { say: "Para llevar, por favor", pron: "빠라 예바르, 뽀르 파보르" },
    cn: { say: "请打包", pron: "칭 다바오" },
    ph: { say: "Paki-take out po", pron: "빠끼 떼이크 아웃 포" }
  },
  "남은 음식 포장해 주실 수 있나요?": {
    jp: { say: "残ったものを持ち帰りにできますか？", pron: "노콧타 모노오 모치카에리니 데키마스카?" },
    us: { say: "Could you wrap this up, please?", pron: "쿠드 유 랩 디스 업, 플리즈?" },
    vn: { say: "Bạn có thể gói phần thức ăn thừa giúp tôi không?", pron: "반 코 테 고이 판 특 안 트아 줍 또이 콩?" },
    th: { say: "ห่ออาหารที่เหลือให้หน่อยได้ไหมครับ/ค่ะ", pron: "호 아한 티 루어 하이 너이 다이 마이 캅/카?" },
    fr: { say: "Pouvez-vous emballer les restes, s'il vous plaît?", pron: "뿌베 부 앙발레 레 레스트, 씰 부 플레?" },
    it: { say: "Può incartare gli avanzi, per favore?", pron: "뿌오 인까르따레 리 아반찌, 뻬르 파보레?" },
    tw: { say: "剩下的可以幫我打包嗎？", pron: "션시아 더 커이 방 워 다바오 마?" },
    es: { say: "¿Podría llevarme las sobras, por favor?", pron: "¿뿨드리아 예바르메 라스 소브라스, 뽀르 파보르?" },
    cn: { say: "剩下的可以帮我打包吗？", pron: "션시아 더 커이 방 워 다바오 마?" },
    ph: { say: "Puwede po bang paki-wrap ang natira?", pron: "뿌웨데 포 bang 빠끼 랩 앙 나띠라?" }
  },
  "물 좀 주시겠어요?": {
    jp: { say: "お水をいただけますか？", pron: "오미즈오 이타다케마스카?" },
    us: { say: "Could I have some water?", pron: "쿠드 아이 해브 섬 워터?" },
    vn: { say: "Cho tôi xin nước uống", pron: "쪼 또이 신 느억 우옹" },
    th: { say: "ขอน้ำเปล่าหน่อยครับ/ค่ะ", pron: "꺼 남쁠라오 너이 캅/카" },
    fr: { say: "Puis-je avoir de l'eau, s'il vous plaît?", pron: "퓌조아부아 드 로, 씰 부 플레?" },
    it: { say: "Posso avere dell'acqua, per favore?", pron: "뽀쏘 아베레 델라꾸아, 뻬르 파보레?" },
    tw: { say: "請給我水", pron: "칭 게이 워 수이" },
    es: { say: "¿Me da agua, por favor?", pron: "메 다 아구아, 뽀르 파보르?" },
    cn: { say: "请给我水", pron: "칭 게이 워 수이" },
    ph: { say: "Pahingi ng tubig, please", pron: "파힝이 응 투빅, 플리즈" }
  },
  "이거 얼마예요?": {
    jp: { say: "これはいくらですか？", pron: "코레와 이쿠라데스카?" },
    us: { say: "How much is this?", pron: "하우 머치 이즈 디스?" },
    vn: { say: "Cái này bao nhiêu tiền?", pron: "까이 나이 바오 니에우 띠엔?" },
    th: { say: "อันนี้เท่าไหร่ครับ/ค่ะ", pron: "안니 타오라이 캅/카?" },
    fr: { say: "C'est combien?", pron: "쎄 꽁비앙?" },
    it: { say: "Quanto costa questo?", pron: "꽌또 꼬스따 꾸에스또?" },
    tw: { say: "這個多少錢？", pron: "저거 둬샤오 쳰?" },
    es: { say: "¿Cuánto cuesta esto?", pron: "꽌또 꾸에스따 에스또?" },
    cn: { say: "这个多少钱？", pron: "저거 둬샤오 쳰?" },
    ph: { say: "Magkano ito?", pron: "마그카노 이또?" }
  },
  "입어봐도 될까요?": {
    jp: { say: "試着してもいいですか？", pron: "시차쿠 시테모 이이데스카?" },
    us: { say: "Can I try this on?", pron: "캔 아이 트라이 디스 온?" },
    vn: { say: "Tôi mặc thử được không?", pron: "또이 막 트 도오크 콩?" },
    th: { say: "ลองใส่ได้ไหมครับ/ค่ะ", pron: "ลอง 싸이 다이 마이 캅/카?" },
    fr: { say: "Puis-je l'essayer?", pron: "퓌즈 레쎄예?" },
    it: { say: "Posso provarlo?", pron: "뽀쏘 프로바를로?" },
    tw: { say: "可以試穿嗎？", pron: "커이 스촨 마?" },
    es: { say: "¿Puedo probármelo?", pron: "뿨도 쁘로바르멜로?" },
    cn: { say: "可以试穿吗？", pron: "커이 스촨 마?" },
    ph: { say: "Puwede ko ba itong isukat?", pron: "뿌웨데 코 바 이똥 이수깟?" }
  },
  "더 큰/작은 사이즈 있나요?": {
    jp: { say: "もっと大きい/小さいサイズはありますか？", pron: "못토 오오키이/치이사이 사이즈와 아리마스카?" },
    us: { say: "Do you have a bigger/smaller size?", pron: "두 유 해브 어 비거/스몰러 사이즈?" },
    vn: { say: "Có kích cỡ lớn hơn / nhỏ hơn không?", pron: "코 낏 꼬 론 혼 / 뇨 혼 콩?" },
    th: { say: "มีขนาดใหญ่กว่า/เล็กกว่านี้ไหมครับ/ค่ะ", pron: "미 카낫 야이 과/렉 과 니 마이 캅/카?" },
    fr: { say: "Avez-vous une taille plus grande/petite?", pron: "아베 부 윈 따이 플뤼 그랑드/쁘띳?" },
    it: { say: "Ha una taglia più grande/piccola?", pron: "아 우나 딸리아 뿨 그란데/삐꼴라?" },
    tw: { say: "有更大/更小的尺寸嗎？", pron: "요우 껑다/껑샤오 더 츠춘 마?" },
    es: { say: "¿Tiene una talla más grande/pequeña?", pron: "띠에네 우나 따야 마스 그란데/께뻬냐?" },
    cn: { say: "有更大/更小的尺寸吗？", pron: "요우 껑다/껑샤오 더 츠춘 마?" },
    ph: { say: "May mas malaki/maliit na size ba kayo?", pron: "마이 마스 말라끼/말리잇 나 사이즈 바 까요?" }
  },
  "다른 색상은 없나요?": {
    jp: { say: "他の色はありますか？", pron: "호카노 이로와 아리마스카?" },
    us: { say: "Do you have this in other colors?", pron: "두 유 해브 디스 인 아더 컬러스?" },
    vn: { say: "Cái này có màu khác không?", pron: "까이 나이 코 마우 깍 콩?" },
    th: { say: "มีสีอื่นไหมครับ/ค่ะ", pron: "미 씨 은 마이 캅/카?" },
    fr: { say: "Avez-vous ceci dans d'autres couleurs?", pron: "아베 부 스씨 당 도트르 꿀뢰르?" },
    it: { say: "Ha questo in altri colori?", pron: "아 꾸에스또 인 알트리 꼬로리?" },
    tw: { say: "有其他顏色嗎？", pron: "요우 치타 옌서 마?" },
    es: { say: "¿Tiene esto en otros colores?", pron: "띠에네 에스또 엔 오뜨로스 꼬로레스?" },
    cn: { say: "有其他颜色吗？", pron: "요우 치타 옌서 마?" },
    ph: { say: "May ibang kulay ba nito?", pron: "마이 이방 꿀라이 바 니또?" }
  },
  "그냥 둘러보는 중이에요": {
    jp: { say: "ただ見ているだけです", pron: "타다 미테이루 다케데스" },
    us: { say: "I'm just looking around", pron: "아임 저스트 룩킹 어라운드" },
    vn: { say: "Tôi chỉ xem xung quanh thôi", pron: "또이 찌 셈 쏭 꽌 또이" },
    th: { say: "แค่เดินดูเฉยๆ ครับ/ค่ะ", pron: "캐 던 두 처이처이 캅/카" },
    fr: { say: "Je regarde juste", pron: "즈 르가르드 쥐스트" },
    it: { say: "Sto solo dando un'occhiata", pron: "스또 솔로 단도 우녹끼아따" },
    tw: { say: "我只是隨便看看", pron: "워 즈스 수이볜 칸칸" },
    es: { say: "Solo estoy mirando", pron: "솔로 에스또이 미란도" },
    cn: { say: "我只是随便看看", pron: "워 즈스 수이볜 칸칸" },
    ph: { say: "Tinitingnan ko lang po", pron: "띠니띵난 코 랑 포" }
  },
  "선물용으로 포장해 주세요": {
    jp: { say: "プレゼント用に包装してください", pron: "푸레젠토 요-니 호-소-시테 쿠다사이" },
    us: { say: "Please wrap it as a gift", pron: "플리즈 랩 잇 애즈 어 기프트" },
    vn: { say: "Làm ơn gói nó lại như một món quà", pron: "람 언 고이 노 라이 뉴 못 먼 과" },
    th: { say: "ช่วยห่อเป็นของขวัญให้หน่อยครับ/ค่ะ", pron: "추아이 호 뻰 컹콴 하이 너이 캅/카" },
    fr: { say: "Pouvez-vous l'emballer comme un cadeau?", pron: "뿌베 부 랑발레 꼼 앵 까도?" },
    it: { say: "Può confezionarlo come regalo, per favore?", pron: "뿌오 꼰페찌오나를로 꼬메 레갈로, 뻬르 파보레?" },
    tw: { say: "請包裝成禮物", pron: "칭 바오쟝 청 리우" },
    es: { say: "Para regalo, por favor", pron: "빠라 레갈로, 뽀르 파보르" },
    cn: { say: "请包装成礼物", pron: "칭 바오쟝 청 리우" },
    ph: { say: "Paki-wrap po para pang-regalo", pron: "빠끼 랩 포 빠라 팡 레갈로" }
  },
  "면세 되나요?": {
    jp: { say: "免税になりますか？", pron: "멘제이오네가이시마스" },
    us: { say: "Is this tax-free?", pron: "이즈 디스 택스 프리?" },
    vn: { say: "Có được miễn thuế không?", pron: "코 도오크 미엔 투에 콩?" },
    th: { say: "ปลอดภาษีไหมครับ/ค่ะ", pron: "쁠럿 파시 마이 캅/카?" },
    fr: { say: "Est-ce hors taxe?", pron: "에스 오르 딱스?" },
    it: { say: "È esente da tasse?", pron: "에 에젠떼 다 따쎄?" },
    tw: { say: "可以退稅嗎？", pron: "커이 투이슈이 마?" },
    es: { say: "¿Es libre de impuestos?", pron: "에스 리브레 데 임뿌에스또스?" },
    cn: { say: "可以退税吗？", pron: "커이 투이슈이 마?" },
    ph: { say: "Tax-free ba ito?", pron: "택스 프리 바 이또?" }
  },
  "조금만 깎아주세요": {
    jp: { say: "少し安くしてもらえますか？", pron: "스코시 야스쿠 시테 모라에마스카?" },
    us: { say: "Can you give me a discount?", pron: "캔 유 기브 미 어 디스카운트?" },
    vn: { say: "Có thể giảm giá cho tôi một chút không?", pron: "코 테 잠 자 쪼 또이 못 줏 콩?" },
    th: { say: "ลดหน่อยได้ไหมครับ/ค่ะ", pron: "롯 너이 다이 마이 캅/카?" },
    fr: { say: "Pouvez-vous me faire une réduction?", pron: "뿌베 부 므 페르 윈 레뒥시옹?" },
    it: { say: "Può farmi uno sconto?", pron: "뿌오 파르미 우노 스꼰또?" },
    tw: { say: "可以便宜一點嗎？", pron: "커이 볜이 이뎬 마?" },
    es: { say: "¿Puede hacerme un descuento?", pron: "뿨데 아쎄르메 운 데스꾸엔또?" },
    cn: { say: "可以便宜一点吗？", pron: "커이 볜이 이뎬 마?" },
    ph: { say: "Puwede po bang humingi ng discount?", pron: "뿌웨데 포 bang 후밍이 응 디스카운트?" }
  },
  "카드로 계산할게요": {
    jp: { say: "カードで払います", pron: "카-도데 하라이마스" },
    us: { say: "I'll pay by card", pron: "아일 페이 바이 카드" },
    vn: { say: "Tôi sẽ thanh toán bằng thẻ", pron: "또이 새 탄 또안 방 테" },
    th: { say: "จ่ายด้วยบัตรครับ/ค่ะ", pron: "짜이 두아이 밧 캅/카" },
    fr: { say: "Je vais payer par carte", pron: "즈 베 페이에 파르 카르트" },
    it: { say: "Pago con carta", pron: "빠고 꼰 까르따" },
    tw: { say: "我要刷卡", pron: "워 야오 슈아카" },
    es: { say: "Pagaré con tarjeta", pron: "빠가레 꼰 따르헤따" },
    cn: { say: "我用卡付", pron: "워 용 카 푸" },
    ph: { say: "Magbabayad ako gamit ang card", pron: "마그바바야드 아꼬 가밋 앙 카드" }
  },
  "체크인 하고 싶어요": {
    jp: { say: "チェックインしたいのですが", pron: "첵쿠인 시타이노 데스가" },
    us: { say: "I'd like to check in", pron: "아이드 라이크 투 체크 인" },
    vn: { say: "Tôi muốn nhận phòng", pron: "또이 무온 년 퐁" },
    th: { say: "ขอเช็คอินครับ/ค่ะ", pron: "꺼 첵인 캅/카" },
    fr: { say: "Je voudrais m'enregistrer", pron: "즈 부드레 망르지스트레" },
    it: { say: "Vorrei fare il check-in", pron: "보레이 파레 일 첵인" },
    tw: { say: "我想辦理入住", pron: "워 샹 반리 루주" },
    es: { say: "Me gustaría registrarme", pron: "메 구스따리아 레히스뜨라르메" },
    cn: { say: "我想办理入住", pron: "워 샹 반리 루주" },
    ph: { say: "Gusto ko pong mag-check in", pron: "구스또 코 뽕 마그 첵 인" }
  },
  "체크아웃 하고 싶어요": {
    jp: { say: "チェックアウトしたいのですが", pron: "첵쿠아우토 시타이노 데스가" },
    us: { say: "I'd like to check out", pron: "아이드 라이크 투 체크 아웃" },
    vn: { say: "Tôi muốn trả phòng", pron: "또이 무온 짜 퐁" },
    th: { say: "ขอเช็คเอาท์ครับ/ค่ะ", pron: "꺼 첵아웃 캅/카" },
    fr: { say: "Je voudrais faire le check-out", pron: "즈 부드레 페르 르 첵아웃" },
    it: { say: "Vorrei fare il check-out", pron: "보레이 파레 일 첵아웃" },
    tw: { say: "我想辦理退房", pron: "워 샹 반리 퇴이방" },
    es: { say: "Me gustaría hacer el check-out", pron: "메 구스따리아 아쎄르 엘 첵아웃" },
    cn: { say: "我想办理退房", pron: "워 샹 반리 퇴이방" },
    ph: { say: "Gusto ko pong mag-check out", pron: "구스또 코 뽕 마그 첵 아웃" }
  },
  "짐을 보관해 주실 수 있나요?": {
    jp: { say: "荷物を預かっていただけますか？", pron: "니모츠오 아즈캇테 이타다케마스카?" },
    us: { say: "Can you keep my luggage?", pron: "캔 유 킵 마이 러기지?" },
    vn: { say: "Có thể giữ hành lý giúp tôi không?", pron: "코 테 지 하인 리 줍 또이 콩?" },
    th: { say: "ฝากกระเป๋าได้ไหมครับ/ค่ะ", pron: "빡 끄라빠오 다이 마이 캅/카?" },
    fr: { say: "Pouvez-vous garder mes bagages?", pron: "뿌베 부 가르데 메 바가지?" },
    it: { say: "Può tenere i miei bagagli?", pron: "뿌오 테네레 이 미에이 바갈리?" },
    tw: { say: "可以寄放行李嗎？", pron: "커이 지팡 싱리 마?" },
    es: { say: "¿Puede guardar mi equipaje?", pron: "뿨de 구아르다르 미 에끼빠헤?" },
    cn: { say: "可以寄存行李吗？", pron: "커이 지춘 싱리 마?" },
    ph: { say: "Puwede po bang paki-tabi ang bagahe ko?", pron: "뿌웨데 포 방 빠끼 따비 앙 바가헤 코?" }
  },
  "체크아웃 시간을 연장할 수 있나요?": {
    jp: { say: "チェックアウト時間を延長できますか？", pron: "첵쿠아우토 지칸오 엔초- 데키마스카?" },
    us: { say: "Can I get a late checkout?", pron: "캔 아이 겟 어 레이트 체크아웃?" },
    vn: { say: "Tôi có thể gia hạn thời gian trả phòng không?", pron: "또이 코 테 자 한 터이 지안 짜 퐁 콩?" },
    th: { say: "ขอเลื่อนเวลาเช็คเอาท์ได้ไหมครับ/ค่ะ", pron: "꺼 루언 웰라 첵아웃 다이 마이 캅/카?" },
    fr: { say: "Puis-je avoir un check-out tardif?", pron: "퓌즈 아부아 앵 첵아웃 따르디프?" },
    it: { say: "Posso posticipare il check-out?", pron: "뽀쏘 뽀스띠찌빠레 일 첵아웃?" },
    tw: { say: "可以延遲退房嗎？", pron: "커이 옌츠 퇴이방 마?" },
    es: { say: "¿Puedo salir más tarde?", pron: "¿뿨도 살리르 마스 따르데?" },
    cn: { say: "可以延迟退房吗？", pron: "커이 옌츠 퇴이방 마?" },
    ph: { say: "Puwede po bang mag-extend ng check out time?", pron: "뿌웨데 포 bang 마그 익스텐드 응 첵 아웃 따임?" }
  },
  "수건 좀 더 주실 수 있나요?": {
    jp: { say: "タオルを追加でもらえますか？", pron: "타오루오 츠이카데 모라에마스카?" },
    us: { say: "Can I have some more towels?", pron: "캔 아이 해브 섬 모어 타월스?" },
    vn: { say: "Cho tôi xin thêm khăn tắm được không?", pron: "쪼 또이 신 템 칸 탐 도오크 콩?" },
    th: { say: "ขอผ้าเช็ดตัวเพิ่มหน่อยครับ/ค่ะ", pron: "꺼 파쳇뚜아 펨 너이 캅/카" },
    fr: { say: "Puis-je avoir plus de serviettes?", pron: "퓌즈 아부아 플뤼 드 세르비에뜨?" },
    it: { say: "Posso avere altri asciugamani?", pron: "뽀쏘 아베레 알트리 아슈가마니?" },
    tw: { say: "可以再給我些毛巾嗎？", pron: "커이 자이 게이 워 시에 마오진 마?" },
    es: { say: "¿Me da más toallas, por favor?", pron: "메 다 마스 또아야스, 뽀르 파보르?" },
    cn: { say: "可以再给我些毛巾吗？", pron: "커이 자이 게이 워 시에 마오진 마?" },
    ph: { say: "Puwede po bang makahingi ng dagdag na tuwalya?", pron: "뿌웨데 포 bang 마까힝이 응 다그다그 나 뚜왈랴?" }
  },
  "방이 너무 추워요/더워요": {
    jp: { say: "部屋が寒すぎます/暑すぎます", pron: "헤야가 사무스기마스/아츠스기마스" },
    us: { say: "The room is too cold/hot", pron: "더 룸 이즈 투 콜드/핫" },
    vn: { say: "Phòng quá lạnh / nóng", pron: "퐁 과 라인 / 농" },
    th: { say: "ห้องหนาว/ร้อนเกินไปครับ/ค่ะ", pron: "헝 나오/론 껀 빠이 캅/카" },
    fr: { say: "La chambre est trop froide/chaude", pron: "라 셤브르 에 트로 프루아드/쇼드" },
    it: { say: "La camera è troppo fredda/calda", pron: "라 까메라 에 트롭뽀 프렛다/까르다" },
    tw: { say: "房間太冷了/太熱了", pron: "방졘 타이 렁 러 / 타이 러 러" },
    es: { say: "La habitación está demasiado fría/caliente", pron: "라 아비따시온 에스따 데마시아도 프리아/깔리엔떼" },
    cn: { say: "房间太冷了/太热了", pron: "방졘 타이 렁 러 / 타이 러 러" },
    ph: { say: "Masyadong malamig/mainit ang kuwarto", pron: "마샤동 말라믹/마이닛 앙 꾸와르또" }
  },
  "에어컨이 작동하지 않아요": {
    jp: { say: "エアコンが動きません", pron: "에아콘가 우고키마센" },
    us: { say: "The air conditioner doesn't work", pron: "디 에어컨디셔너 더즌트 워크" },
    vn: { say: "Máy điều hòa không hoạt động", pron: "마이 디에우 호아 콩 호앗 동" },
    th: { say: "แอร์ไม่ทำงานครับ/ค่ะ", pron: "애 마이 탐응안 캅/카" },
    fr: { say: "La climatisation ne fonctionne pas", pron: "라 끌리마티자시옹 뉘 봉크시온 빠" },
    it: { say: "L'aria condizionata non funziona", pron: "라리아 꼰디찌오나따 논 푼찌오나" },
    tw: { say: "冷氣不工作", pron: "렁치 부 공쭤" },
    es: { say: "El aire acondicionado no funciona", pron: "엘 아이레 아꼰디찌오나도 논 푼찌오나" },
    cn: { say: "空调不工作", pron: "콩탸오 부 공쭤" },
    ph: { say: "Hindi gumagana ang aircon", pron: "힌디 구마가나 앙 에어콘" }
  },
  "조식은 몇 시인가요?": {
    jp: { say: "朝食は何時ですか？", pron: "쵸-쇼쿠와 난지데스카?" },
    us: { say: "What time is breakfast?", pron: "왓 타임 이즈 브렉퍼스트?" },
    vn: { say: "Bữa sáng lúc mấy giờ?", pron: "브아 상 룩 메이 지어?" },
    th: { say: "อาหารเช้าเริ่มกี่โมงครับ/ค่ะ", pron: "아한 차오 럼 끼 몽 캅/카?" },
    fr: { say: "À quelle heure est le petit-déjeuner?", pron: "아 켈 외르 에 르 쁘띠 데죄네?" },
    it: { say: "A che ora è la colazione?", pron: "아 케 오라 에 라 꼬라찌오네?" },
    tw: { say: "早餐幾點開始？", pron: "자오찬 지뎠 카이스?" },
    es: { say: "¿A qué hora es el desayuno?", pron: "¿아 께 오라 에스 엘 데사유노?" },
    cn: { say: "早餐几点开始？", pron: "자오찬 지뎠 카이스?" },
    ph: { say: "Anong oras ang almusal?", pron: "아농 오라스 앙 알무살?" }
  },
  "와이파이 비밀번호가 뭐예요?": {
    jp: { say: "Wi-Fiのパスワードは何ですか？", pron: "와이파이노 파스워도와 난데스카?" },
    us: { say: "What's the Wi-Fi password?", pron: "왓츠 더 와이파이 패스워드?" },
    vn: { say: "Mật khẩu Wi-Fi là gì?", pron: "맛 카우 와이파이 라 기?" },
    th: { say: "รหัสไวไฟคืออะไรครับ/ค่ะ", pron: "라핫 와이파이 크 아라이 캅/카?" },
    fr: { say: "Quel est le mot de passe Wi-Fi?", pron: "켈 에 르 모 드 빠스 위피?" },
    it: { say: "Qual è la password del Wi-Fi?", pron: "구알 에 라 빠스워드 델 위피?" },
    tw: { say: "Wi-Fi 密碼是什麼？", pron: "와이파이 미마 스 션머?" },
    es: { say: "¿Cuál es la contraseña del Wi-Fi?", pron: "구알 에스 라 꼰뜨라쎄냐 델 위피?" },
    cn: { say: "Wi-Fi 密码是什么？", pron: "와이파이 미마 스 션머?" },
    ph: { say: "Ano ang password ng Wi-Fi?", pron: "아농 패스워드 응 와이파이?" }
  },
  "지하철역이 어디예요?": {
    jp: { say: "地下鉄の駅はどこですか？", pron: "치카테츠노 에키와 도코데스카?" },
    us: { say: "Where is the subway station?", pron: "웨어 이즈 더 서브웨이 스테이션?" },
    vn: { say: "Ga tàu điện ngầm ở đâu?", pron: "가 따우 디엔 응엄 어 더우?" },
    th: { say: "สถานีรถไฟใต้ดินอยู่ไหนครับ/ค่ะ", pron: "싸타니 롯파이 따이딘 유 나이 캅/카?" },
    fr: { say: "Où est la station de métro?", pron: "우 에 라 스따시옹 드 메트로?" },
    it: { say: "Dov'è la stazione della metropolitana?", pron: "도베 라 스따찌오ne 델라 메뜨로뿨리따나?" },
    tw: { say: "捷運站在哪裡？", pron: "졔윈잔 자이 나리?" },
    es: { say: "¿Dónde está la estación de metro?", pron: "돈데 에스따 라 에스따시온 데 메뜨로?" },
    cn: { say: "地铁站在哪里？", pron: "디톄잔 자이 나리?" },
    ph: { say: "Nasaan ang istasyon ng subway?", pron: "나사안 앙 이스타시온 응 서브웨이?" }
  },
  "교통카드는 어디서 사나요?": {
    jp: { say: "交通カードはどこで買えますか？", pron: "코-츠-카-도와 도코데 카에마스카?" },
    us: { say: "Where can I buy a transit card?", pron: "웨어 캔 아이 바이 어 트랜짓 카드?" },
    vn: { say: "Tôi có thể mua thẻ giao thông ở đâu?", pron: "또이 코 테 무아 테 자오 통 어 더우?" },
    th: { say: "ซื้อบัตรโดยสารได้ที่ไหนครับ/ค่ะ", pron: "스 밧 도이싼 다이 티 나이 캅/카?" },
    fr: { say: "Où puis-je acheter une carte de transport?", pron: "우 퓌즈 아쉬떼 윈 카르트 드 트랑스뽀르?" },
    it: { say: "Dove posso acquistare una tessera di viaggio?", pron: "도베 뽀쏘 아꾸이스따레 우나 떼쎄라 디 비아조?" },
    tw: { say: "交通卡在哪裡買？", pron: "교통카드 자이 나리 마이?" },
    es: { say: "¿Dónde puedo comprar una tarjeta de transporte?", pron: "돈데 뿨도 꼼쁘라르 우나 타르헤따 데 뜨란스뽀르떼?" },
    cn: { say: "交通卡在哪里买？", pron: "교통카드 자이 나리 마이?" },
    ph: { say: "Saan puwedeng bumili ng transit card?", pron: "사안 뿌웨뎅 부밀리 응 트랜짓 카드?" }
  },
  "표는 어디서 예매하나요?": {
    jp: { say: "切符はどこで買えますか？", pron: "킵푸와 도코데 카에마스카?" },
    us: { say: "Where can I buy a ticket?", pron: "웨어 캔 아이 바이 어 티켓?" },
    vn: { say: "Mua vé ở đâu?", pron: "무아 베 어 더우?" },
    th: { say: "ซื้อตั๋วได้ที่ไหนครับ/ค่ะ", pron: "스 뚜아 다이 티 나이 캅/카?" },
    fr: { say: "Où puis-je acheter un billet?", pron: "우 퓌즈 아쉬떼 앵 비예?" },
    it: { say: "Dove posso acquistare un biglietto?", pron: "Dove 뽀쏘 아꾸이스따레 운 비리에또?" },
    tw: { say: "票在哪裡買？", pron: "퍄오 자이 나리 마이?" },
    es: { say: "¿Dónde puedo comprar un boleto?", pron: "돈데 뿨도 꼼쁘라르 운 볼레또?" },
    cn: { say: "票在哪里买？", pron: "퍄오 자이 나리 마이?" },
    ph: { say: "Saan puwedeng bumili ng tiket?", pron: "사안 뿌웨뎅 부밀리 응 티켓?" }
  },
  "이 버스는 어디로 가나요?": {
    jp: { say: "このバスはどこに行きますか？", pron: "코노 바스 와 도코니 이키마스카?" },
    us: { say: "Where does this bus go?", pron: "웨어 더즈 디스 버스 고?" },
    vn: { say: "Xe buýt này đi đâu?", pron: "쎄 부잇 나이 디 더우?" },
    th: { say: "รถเมล์คันนี้ไปไหนครับ/ค่ะ", pron: "롯메 칸니 빠이 나이 캅/카?" },
    fr: { say: "Où va ce bus?", pron: "우 바 스 뷔스?" },
    it: { say: "Dove va questo autobus?", pron: "도베 바 꾸에스또 아우또부스?" },
    tw: { say: "這輛公車去哪裡？", pron: "저량 궁처 취 나리?" },
    es: { say: "¿A dónde va este autobús?", pron: "아 돈데 바 에스떼 아우또부스?" },
    cn: { say: "这辆公交车去哪里？", pron: "저량 궁자오처 취 나리?" },
    ph: { say: "Saan papunta ang bus na ito?", pron: "사안 빠뿐따 앙 버스 나 이또?" }
  },
  "여기서 내려주세요": {
    jp: { say: "ここで降ろしてください", pron: "코코데 오로시테 쿠다사이" },
    us: { say: "Please drop me off here", pron: "플리즈 드롭 미 오프 히어" },
    vn: { say: "Cho tôi xuống đây", pron: "쪼 또이 수옹 다이" },
    th: { say: "จอดตรงนี้ด้วยครับ/ค่ะ", pron: "쩌드 뜨롱니 두아이 캅/카" },
    fr: { say: "Déposez-moi ici, s'il vous plaît", pron: "데뽀제 무아 이씨, 씰 부 플레" },
    it: { say: "Mi lasci qui, per favore", pron: "미 라쉬 꾸이, 뻬르 파보레" },
    tw: { say: "請在這裡讓我下車", pron: "칭 자이 저리 랑 워 쌰처" },
    es: { say: "Déjeme aquí, por favor", pron: "데헤메 아끼, 뽀르 파보르" },
    cn: { say: "请在这里让我下车", pron: "칭 자이 저리 랑 워 쌰처" },
    ph: { say: "Paki-baba na lang po ako dito", pron: "빠끼 바바 나 랑 포 아꼬 디또" }
  },
  "시내까지 얼마나 걸려요?": {
    jp: { say: "市内までどのくらいかかりますか？", pron: "시나이마데 도노쿠라이 카카리마스카?" },
    us: { say: "How long to the city center?", pron: "하우 롱 투 더 시티 센터?" },
    vn: { say: "Mất bao lâu để đến trung tâm thành phố?", pron: "멋 bao lâu để đến 뚱 떰 타인 포?" },
    th: { say: "ไปถึงในเมืองใช้เวลานานเท่าไหร่ครับ/ค่ะ", pron: "빠이 틍 나이 므앙 차이 웰라 난 타오라이 캅/카?" },
    fr: { say: "Combien de temps pour aller au centre-ville?", pron: "꽁비앙 드 꽁 뿌르 알레 오 상뜨르 빌?" },
    it: { say: "Quanto tempo ci vuole per il centro?", pron: "꽌또 뗌뽀 치 부올레 뻬르 일 첸뜨로?" },
    tw: { say: "到市區要多久？", pron: "따오 스취 야오 도우쥬?" },
    es: { say: "¿Cuánto se tarda en llegar al centro?", pron: "¿꽌또 세 따르다 엔 예가르 알 쎈뜨로?" },
    cn: { say: "到市区要多久？", pron: "따오 스취 야오 도우쥬?" },
    ph: { say: "Gaano katagal papuntang city center?", pron: "가아노 까따갈 빠뿐땅 시티 센터?" }
  },
  "목적지까지 요금이 얼마인가요?": {
    jp: { say: "目的地までの料金はいくらですか？", pron: "모쿠테키치마데노 료-킨와 이쿠라데스카?" },
    us: { say: "How much is the fare to my destination?", pron: "하우 머치 이즈 더 페어 투 마이 데스티네이션?" },
    vn: { say: "Giá vé đến điểm đến của tôi là bao nhiêu?", pron: "자 베 덴 디엠 덴 꾸아 또이 라 바오 니에우?" },
    th: { say: "ค่าโดยสารไปยังจุดหมายปลายทางเท่าไหร่ครับ/ค่ะ", pron: "카 도이싼 빠이 양 쭛마이 쁠라이탕 타오라이 캅/카?" },
    fr: { say: "Combien coûte le trajet jusqu'à ma destination?", pron: "꽁비앙 꾸뜨 르 트라제 쥐스까 마 데스티나시옹?" },
    it: { say: "Quanto costa la tariffa fino a destinazione?", pron: "꽌또 꼬스따 라 따리파 피노 아 데스띠나찌오네?" },
    tw: { say: "到目的地費用是多少？", pron: "따오 무디디 페이융 스 둬샤오?" },
    es: { say: "¿Cuánto cuesta la tarifa hasta mi destino?", pron: "¿꽌또 꾸에스따 라 따리파 아스따 미 데스띠노?" },
    cn: { say: "到目的地费用是多少？", pron: "따오 무디디 페이융 스 둬샤오?" },
    ph: { say: "Magkano ang pamasahe papunta sa destinasyon ko?", pron: "마그카노 앙 빠마사헤 빠뿐따 사 데스띠나시온 코?" }
  },
  "택시를 불러주실 수 있나요?": {
    jp: { say: "タクシーを呼んでいただけますか？", pron: "탁시-오 욘데 이타다케마스카?" },
    us: { say: "Could you call a taxi for me?", pron: "쿠드 유 콜 어 택시 포 미?" },
    vn: { say: "Bạn có thể gọi taxi giúp tôi không?", pron: "반 코 테 고이 딱시 줍 또이 콩?" },
    th: { say: "ช่วยเรียกแท็กซี่ให้หน่อยได้ไหมครับ/ค่ะ", pron: "추아이 리억 택시 하이 너이 다이 마이 캅/카?" },
    fr: { say: "Pouvez-vous m'appeler un taxi?", pron: "뿌베 부 마쁠레 앵 딱시?" },
    it: { say: "Può chiamarmi un taxi?", pron: "Può 끼아마르미 운 딱시?" },
    tw: { say: "可以幫我叫計程車嗎？", pron: "커이 방 워 쟈오 지청처 마?" },
    es: { say: "¿Podría llamarme un taxi, por favor?", pron: "뿨드리아 야마르메 운 딱시, 뽀르 파보르?" },
    cn: { say: "可以帮我叫出租车吗？", pron: "커이 방 워 쟈오 추주처 마?" },
    ph: { say: "Puwede mo ba akong tawagan ng taxi?", pron: "뿌웨데 mo ba akong 타와간 응 택시?" }
  },
  "공항 가는 버스는 어디서 타요?": {
    jp: { say: "空港行きのバスはどこで乗りますか？", pron: "쿠-코-이키노 바스 와 도코데 노리마스카?" },
    us: { say: "Where do I catch the airport bus?", pron: "웨어 두 아이 캐치 디 에어포트 버스?" },
    vn: { say: "Tôi có thể đón xe buýt ra sân bay ở đâu?", pron: "또이 코 테 돈 쎄 부잇 라 산 바이 어 더우?" },
    th: { say: "ขึ้นรถบัสไปสนามบินได้ที่ไหนครับ/ค่ะ", pron: "큰 롯바스 빠이 싸남빈 다이 티 나이 캅/카?" },
    fr: { say: "Où puis-je prendre le bus pour l'aéroport?", pron: "우 퓌즈 프란드르 르 뷔스 뿌르 라에로뽀르?" },
    it: { say: "Dove si prende l'autobus per l'aeroporto?", pron: "도베 시 쁘렌데 라우또부스 뻬르 라에로뽀르또?" },
    tw: { say: "去機場的巴士在哪裡搭？", pron: "취 지창 더 바스 자이 나리 다?" },
    es: { say: "¿Dónde tomo el autobús para el aeropuerto?", pron: "돈데 또모 엘 아우또부스 빠라 엘 아에로뿌에르또?" },
    cn: { say: "去机场的巴士在哪里搭？", pron: "취 지창 더 바스 자이 나리 다?" },
    ph: { say: "Saan sumasakay ng bus papuntang airport?", pron: "사안 수마사카이 응 버스 빠뿐땅 에어포트?" }
  },
  "의사를 불러주세요": {
    jp: { say: "医者を呼んでください", pron: "이샤오 욘데 쿠다사이" },
    us: { say: "Please call a doctor", pron: "플리즈 콜 어 닥터" },
    vn: { say: "Làm ơn gọi bác sĩ giúp tôi", pron: "람 언 고이 박 시 줍 또이" },
    th: { say: "ช่วยเรียกหมอหน่อยครับ/ค่ะ", pron: "추아이 리억 머 너이 캅/카" },
    fr: { say: "Appelez un médecin, s'il vous plaît", pron: "아쁠레 안 메드생, 씰 부 플레" },
    it: { say: "Chiami un medico, per favore", pron: "끼아미 운 메디꼬, 뻬르 파보레" },
    tw: { say: "請幫我叫醫生", pron: "칭 방 워 쟈오 이셩" },
    es: { say: "Llame a un médico, por favor", pron: "야메 아 운 메디꼬, 뽀르 파보르" },
    cn: { say: "请帮我叫医生", pron: "칭 방 워 쟈오 이셩" },
    ph: { say: "Paki-tawag ang doktor, please", pron: "빠끼 따왁 앙 독똔, 플리즈" }
  },
  "응급상황이에요!": {
    jp: { say: "緊急事態です！", pron: "킹큐-지타이데스!" },
    us: { say: "It's an emergency!", pron: "잇츠 언 이머전시!" },
    vn: { say: "Đây là trường hợp khẩn cấp!", pron: "데이 라 쯔엉 합 칸 껍!" },
    th: { say: "ฉุกเฉินครับ/ค่ะ!", pron: "축천 캅/카!" },
    fr: { say: "C'est une urgence !", pron: "쎄 뛰눌정스!" },
    it: { say: "È un'emergenza!", pron: "에 우네메르젠짜!" },
    tw: { say: "這是緊急情況！", pron: "저 스 진지 칭쾅!" },
    es: { say: "¡Es una emergencia!", pron: "¡에스 우나 에메르헨시아!" },
    cn: { say: "这是紧急情况！", pron: "저 스 진지 칭쾅!" },
    ph: { say: "Emergency ito!", pron: "이머전시 이또!" }
  },
  "약국이 어디에 있나요?": {
    jp: { say: "薬局はどこにありますか？", pron: "薬局(얏쿄쿠)와 도코니 아리마스카?" },
    us: { say: "Where is the pharmacy?", pron: "웨어 이즈 더 파머시?" },
    vn: { say: "Hiệu thuốc ở đâu?", pron: "히에우 투억 어 더우?" },
    th: { say: "ร้านขายยาอยู่ไหนครับ/ค่ะ", pron: "란 카이야 유 나이 캅/카?" },
    fr: { say: "Où est la pharmacie?", pron: "우 에 라 파르마시?" },
    it: { say: "Dov'è la farmacia?", pron: "도베 라 파르마치아?" },
    tw: { say: "藥局在哪裡？", pron: "야오쥐 자이 나리?" },
    es: { say: "¿Dónde hay una farmacia?", pron: "돈데 아이 우나 파르마시아?" },
    cn: { say: "药店在哪里？", pron: "야오뎬 자이 나리?" },
    ph: { say: "Nasaan ang pinakamalapit na botika?", pron: "나사안 앙 삐나까 말라뿨 나 보띠까?" }
  },
  "근처에 큰 병원이 어디예요?": {
    jp: { say: "近くに大きな病院はどこですか？", pron: "치카쿠니 오오키나 뵤-인와 도코데스카?" },
    us: { say: "Where is the nearest big hospital?", pron: "웨어 이즈 더 니어리스트 빅 하스피털?" },
    vn: { say: "Bệnh viện lớn gần nhất ở đâu?", pron: "베인 비엔 론 건 녓 어 더우?" },
    th: { say: "โรงพยาบาลใหญ่ที่ใกล้ที่สุดอยู่ไหนครับ/ค่ะ", pron: "롱파야반 야이 티 깔이 티 숫 유 나이 캅/카?" },
    fr: { say: "Où est le grand hôpital le plus proche?", pron: "우 에 르 그랑 오삐딸 레 쁠뤼 프로쉬?" },
    it: { say: "Dov'è il grande ospedale più vicino?", pron: "도베 일 그란데 오스뻬달레 뿨 비치노?" },
    tw: { say: "附近的大醫院在哪裡？", pron: "푸진 더 다이이위엔 자이 나리?" },
    es: { say: "¿Dónde está el hospital grande más cercano?", pron: "돈데 에스따 엘 호스삐딸 그란데 마스 쎄르까노?" },
    cn: { say: "附近的大医院在哪里？", pron: "푸진 더 다이이위엔 자이 나리?" },
    ph: { say: "Nasaan ang pinakamalapit na malaking ospital?", pron: "나사안 앙 삐나까말라뿨 나 마라킹 오스피탈?" }
  },
  "진통제 있나요?": {
    jp: { say: "痛み止めはありますか？", pron: "이타미도메와 아리마스카?" },
    us: { say: "Do you have painkillers?", pron: "두 유 해브 페인킬러스?" },
    vn: { say: "Bạn có thuốc giảm đau không?", pron: "반 코 투억 잠 다우 콩?" },
    th: { say: "มียาแก้ปวดไหมครับ/ค่ะ", pron: "미 야 깨 뿌엇 마이 캅/카?" },
    fr: { say: "Avez-vous des analgésiques?", pron: "아베 부 데 자날제지끄?" },
    it: { say: "Ha degli antidolorifici?", pron: "Ha 데리 안띠돌로리피치?" },
    tw: { say: "有止痛藥嗎？", pron: "요우 즈통야오 마?" },
    es: { say: "¿Tiene analgésicos?", pron: "띠에네 아날헤시꼬스?" },
    cn: { say: "有止痛药吗？", pron: "요우 즈통야오 마?" },
    ph: { say: "Mayroon ba kayong gamot sa sakit?", pron: "마이로온 바 까용 가못 사 사낏?" }
  },
  "감기약 주세요": {
    jp: { say: "風邪薬をください", pron: "카제구스리오 쿠다사이" },
    us: { say: "Cold medicine, please", pron: "콜드 메디신, 플리즈" },
    vn: { say: "Làm ơn cho tôi thuốc cảm cúm", pron: "람 언 쪼 또이 투억 깜 꿈" },
    th: { say: "ขอยาแก้หวัดหน่อยครับ/ค่ะ", pron: "꺼 야 깨 왓 너이 캅/카" },
    fr: { say: "Médicament contre le rhume, s'il vous plaît", pron: "메디까망 꽁뜨르 르 륨, 씰 부 플레" },
    it: { say: "Medicina per il raffreddore, per favore", pron: "메디치나 뻬르 일 라프렛도레, 뻬르 파보레" },
    tw: { say: "請給我感冒藥", pron: "칭 게이 워 간마오야오" },
    es: { say: "Medicina para el resfriado, por favor", pron: "메디시나 빠라 엘 레스프리아도, 뽀르 파보르" },
    cn: { say: "请给我感冒药", pron: "칭 게이 워 간마오야오" },
    ph: { say: "Pahingi ng gamot sa sipon, please", pron: "파힝이 응 가못 사 씨뽄, 플리즈" }
  },
  "배가 아파요": {
    jp: { say: "お腹が痛いです", pron: "오나카가 이타이데스" },
    us: { say: "My stomach hurts", pron: "마이 스토먹 허츠" },
    vn: { say: "Tôi bị đau bụng", pron: "또이 비 다우 붕" },
    th: { say: "ปวดท้องครับ/ค่ะ", pron: "뿌엇 통 캅/카" },
    fr: { say: "J'ai mal au ventre", pron: "재 말 오 방뜨르" },
    it: { say: "Mi fa male la pancia", pron: "미 파 마레 라 빤치아" },
    tw: { say: "我肚子痛", pron: "워 두즈 통" },
    es: { say: "Me duele el estómago", pron: "메 두에레 엘 에스또마고" },
    cn: { say: "我肚子痛", pron: "워 두즈 통" },
    ph: { say: "Masakit ang tiyan ko", pron: "마사끼 앙 띠얀 코" }
  },
  "머리가 어지러워요": {
    jp: { say: "頭がクラクラします", pron: "아타마가 쿠라쿠라 시마스" },
    us: { say: "I feel dizzy", pron: "아이 필 디지" },
    vn: { say: "Tôi thấy chóng mặt", pron: "또이 타이 쫑 맛" },
    th: { say: "ฉันรู้สึกเวียนหัวครับ/ค่ะ", pron: "찬 루슥 위안후아 캅/카" },
    fr: { say: "Je me sens étourdi", pron: "즈 므 쌍 제뚜르디" },
    it: { say: "Mi gira la testa", pron: "미 지라 라 테스따" },
    tw: { say: "我頭暈", pron: "워 토우윤" },
    es: { say: "Me siento mareado", pron: "메 시엔또 마레아도" },
    cn: { say: "我头晕", pron: "워 토우윤" },
    ph: { say: "Nahihilo ako", pron: "나히힐로 아꼬" }
  },
  "입장료가 얼마예요?": {
    jp: { say: "入場料はいくらですか？", pron: "뉴-조-료-와 이쿠라데스카?" },
    us: { say: "How much is the entrance fee?", pron: "하우 머치 이즈 디 엔트런스 피?" },
    vn: { say: "Giá vé vào cửa là bao nhiêu?", pron: "자 베 바오 꾸아 라 바오 니에우?" },
    th: { say: "ค่าเข้าชมเท่าไหร่ครับ/ค่ะ", pron: "카 카오촘 타오라이 캅/카?" },
    fr: { say: "Combien coûte le ticket d'entrée ?", pron: "꽁비앙 꾸뜨 르 띠께 당트레?" },
    it: { say: "Quanto costa il biglietto d'ingresso?", pron: "꽌또 꼬스따 일 비리에또 딩그레쏘?" },
    tw: { say: "門票是多少錢？", pron: "먼퍄오 스 둬샤오 쳰?" },
    es: { say: "¿Cuánto cuesta la entrada?", pron: "꽌또 꾸에스따 라 엔트라다?" },
    cn: { say: "门票是多少钱？", pron: "먼 퍄오 스 둬샤오 쳰?" },
    ph: { say: "Magkano ang entrance fee?", pron: "마그카ano ang entrance fee?" }
  },
  "무료 입장인가요?": {
    jp: { say: "入場無料ですか？", pron: "뉴-조- 무료-데스카?" },
    us: { say: "Is admission free?", pron: "이즈 어드미션 프리?" },
    vn: { say: "Có được vào cửa miễn phí không?", pron: "코 도오크 바오 꾸아 미엔 피 콩?" },
    th: { say: "เข้าชมฟรีไหมครับ/ค่ะ", pron: "카오촘 프리 마이 캅/카?" },
    fr: { say: "L'entrée est-elle gratuite ?", pron: "랑트레 에 뗄 그라튀뜨?" },
    it: { say: "L'ingresso è gratuito?", pron: "링그레쏘 에 그라뚜이또?" },
    tw: { say: "是免費入場嗎？", pron: "스 면페이 루창 마?" },
    es: { say: "¿La entrada es gratuita?", pron: "라 엔뜨라다 에스 그라뚜이따?" },
    cn: { say: "是免费入学吗？", pron: "스 면페이 루창 마?" },
    ph: { say: "Libre ba ang pagpasok?", pron: "libre ba ang pagpasok?" }
  },
  "할인 혜택이 있나요?": {
    jp: { say: "割引特典はありますか？", pron: "와리비키 토쿠텐와 아리마스카?" },
    us: { say: "Are there any discounts?", pron: "아 데어 애니 디스카운츠?" },
    vn: { say: "Có chương trình giảm giá nào không?", pron: "코 쯔엉 찐 잠 자 나오 콩?" },
    th: { say: "มีส่วนลดอะไรไหมครับ/ค่ะ", pron: "미 쑤언롯 아라이 마이 캅/카?" },
    fr: { say: "Y a-t-il des réductions ?", pron: "이 아 띨 데 레뒥시옹?" },
    it: { say: "Ci sono sconti?", pron: "치 소노 스꼰띠?" },
    tw: { say: "有折扣優惠嗎？", pron: "요우 저코우 요우훼이 마?" },
    es: { say: "¿Hay algún descuento?", pron: "아이 알군 데스꾸엔또?" },
    cn: { say: "有折扣优惠吗？", pron: "요우 저코우 요우훼이 마?" },
    ph: { say: "Mayroon bang mga discount?", pron: "mayroon bang mga discount?" }
  },
  "사진 좀 찍어주시겠어요?": {
    jp: { say: "写真を撮っていただけますか？", pron: "샤신오 톳테 이타다케마스카?" },
    us: { say: "Could you take a photo of us?", pron: "쿠드 유 테이크 어 포토 오브 어스?" },
    vn: { say: "Chụp giúp tôi một tấm ảnh được không?", pron: "춥 줍 또이 못 떰 안 도오크 콩?" },
    th: { say: "ช่วยถ่ายรูปให้หน่อยได้ไหมครับ/ค่ะ", pron: "추아이 타이룹 하이 너이 다이 마이 캅/카?" },
    fr: { say: "Pouvez-vous prendre une photo, s'il vous plaît?", pron: "뿌베 부 프란드르 뷴 포또, 씰 부 플레?" },
    it: { say: "Ci farebbe una foto, per favore?", pron: "치 파레베 우나 포또, 뻬르 파보레?" },
    tw: { say: "可以幫我們拍照嗎？", pron: "커이 방 워먼 파이쟈오 마?" },
    es: { say: "¿Podría hacernos una foto, por favor?", pron: "뿨드리아 아쎄르노스 우나 포또, 뽀르 파보르?" },
    cn: { say: "可以帮我们拍张照吗？", pron: "커이 방 워먼 파이쟝쟈오 마?" },
    ph: { say: "Puwede mo ba kaming kunan ng larawan?", pron: "뿌웨데 mo ba kaming kunan ng larawan?" }
  },
  "여기서 사진 찍어도 되나요?": {
    jp: { say: "ここで写真を撮ってもいいですか？", pron: "코코데 샤신오 톳테모 이이데스카?" },
    us: { say: "Can I take pictures here?", pron: "캔 아이 테이크 픽처스 히어?" },
    vn: { say: "Tôi có thể chụp ảnh ở đây không?", pron: "또이 코 테 춥 안 어 대이 콩?" },
    th: { say: "ถ่ายรูปที่นี่ได้ไหมครับ/ค่ะ", pron: "타이룹 티니 다이 마이 캅/카?" },
    fr: { say: "Puis-je prendre des photos ici ?", pron: "퓌즈 프란드르 데 포또 이씨?" },
    it: { say: "Posso fare foto qui?", pron: "뽀쏘 파레 포또 꾸이?" },
    tw: { say: "這裡可以拍照嗎？", pron: "저리 커이 파이쟈오 마?" },
    es: { say: "¿Se pueden hacer fotos aquí?", pron: "세 뿌에덴 아쎄르 포또스 아끼?" },
    cn: { say: "这里可以拍照吗？", pron: "저리 커이 파이쟈오 마?" },
    ph: { say: "Puwede bang kumuha ng larawan dito?", pron: "뿌웨데 bang kumuha ng larawan dito?" }
  },
  "몇 시에 문 닫나요?": {
    jp: { say: "何時に閉まりますか？", pron: "난지니 시마리마스카?" },
    us: { say: "What time do you close?", pron: "왓 타임 두 유 클로즈?" },
    vn: { say: "Mấy giờ cửa hàng đóng cửa?", pron: "메이 지어 끄아 항 동 끄아?" },
    th: { say: "ปิดกี่โมงครับ/ค่ะ", pron: "삣 끼 몽 캅/카?" },
    fr: { say: "À quelle heure fermez-vous ?", pron: "아 켈 외르 페르메 부?" },
    it: { say: "A che ora chiude?", pron: "아 케 오라 끼우데?" },
    tw: { say: "幾點關門？", pron: "지뎠 관먼?" },
    es: { say: "¿A qué ora cierran?", pron: "아 께 오라 씨에란?" },
    cn: { say: "几点关门？", pron: "지뎠 관먼?" },
    ph: { say: "Anong oras kayo nagsasara?", pron: "anong oras kayo nagsasara?" }
  },
  "한국어 오디오 가이드 있나요?": {
    jp: { say: "韓国語のオーディオガイドはありますか？", pron: "캉코쿠고노 오-디오가이도와 아리마스카?" },
    us: { say: "Do you have a Korean audio guide?", pron: "두 유 해브 어 코리안 오디오 가이드?" },
    vn: { say: "Có hướng dẫn viên âm thanh bằng tiếng Hàn không?", pron: "코 흐엉 전 비엔 암 탄 방 띵 한 콩?" },
    th: { say: "มีเครื่องบรรยายออดิโอภาษาเกาหลีไหมครับ/ค่ะ", pron: "미 크르앙 반야이 오디오 파사 까올리 마이 캅/카?" },
    fr: { say: "Avez-vous un audioguide en coréen ?", pron: "아베 부 앤 오디오기드 앙 꼬레앙?" },
    it: { say: "Avete un'audioguida in coreano?", pron: "아베떼 우나우디오구이다 인 꼬레아노?" },
    tw: { say: "有韓語語音導覽嗎？", pron: "요우 한위 위인다오란 마?" },
    es: { say: "¿Tienen audioguía en coreano?", pron: "띠에네 아우디오기아 엔 꼬레아노?" },
    cn: { say: "有韩语语音导览吗？", pron: "요우 한위 위인다오란 마?" },
    ph: { say: "Mayroon bang Korean audio guide?", pron: "mayroon bang Korean audio guide?" }
  },
  "가장 가까운 화장실이 어디예요?": {
    jp: { say: "一番近いトイレはどこですか？", pron: "이치반 치카이 토이레와 도코데스카?" },
    us: { say: "Where is the nearest restroom?", pron: "웨어 이즈 더 니어리스트 레스트룸?" },
    vn: { say: "Nhà vệ sinh gần nhất ở đâu?", pron: "냐 vệ sinh gần nhất ở đâu?" },
    th: { say: "ห้องน้ำที่ใกล้ที่สุดอยู่ไหนครับ/ค่ะ", pron: "헝남 티 깔이 티 숫 유 나이 캅/카?" },
    fr: { say: "Où sont les toilettes les plus proches?", pron: "우 송 레 투알레뜨 레 쁠뤼 프로쉬?" },
    it: { say: "Dov'è il bagno più vicino?", pron: "도베 일 바뇨 뿨 비치노?" },
    tw: { say: "最近的廁所在哪裡？", pron: "쯔이진 더 처숴 자이 나리?" },
    es: { say: "¿Dónde está el baño más cercano?", pron: "돈데 에스따 엘 바뇨 마스 쎄르까노?" },
    cn: { say: "最近的洗手间在哪里？", pron: "쯔이진 더 시쇼우졘 자이 나리?" },
    ph: { say: "Nasaan ang pinakamalapit na banyo?", pron: "나사안 앙 삐나까 말라뿨 나 바뇨?" }
  }
};

const targetFiles = [
  path.join(__dirname, '../index.html'),
  path.join(__dirname, '../piclingo (3).html')
];

targetFiles.forEach(file => {
  if (!fs.existsSync(file)) {
    console.log(`File not found: ${file}`);
    return;
  }
  let content = fs.readFileSync(file, 'utf8');
  
  // Find the exact block starting with var TRANSLATIONS = { and ending with };
  // followed by function selectCountry(code)
  const regex = /var TRANSLATIONS = \{[\s\S]*?\};\s*(?=function selectCountry)/;
  
  const replacement = `var TRANSLATIONS = ${JSON.stringify(TRANSLATIONS, null, 2)};\n\n    `;
  
  if (regex.test(content)) {
    content = content.replace(regex, replacement);
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Successfully updated translations in: ${file}`);
  } else {
    console.log(`Could not find TRANSLATIONS block in: ${file}`);
  }
});
