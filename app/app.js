/* 2.17.2.t12 개념 카드 장면 그림(Canva, 피니 그림체) — img/sc/<카드 키>.png 가 있는 것만 */
var SCIMG=["hk2|amtae","hk2|bantak","hk2|bochun","hk2|bongo","hk2|bukbang","hk2|buma","hk2|candle","hk2|changssi","hk2|chinese","hk2|chongqing","hk2|chungsan","hk2|daejeon","hk2|dmz","hk2|dokdo","hk2|dongailbo","hk2|dongbuk","hk2|e14","hk2|e228","hk2|e31","hk2|e419","hk2|e510","hk2|e516","hk2|e518","hk2|e610","hk2|e615","hk2|e625","hk2|e63","hk2|e815","hk2|exp100","hk2|gaeseong","hk2|geumgang","hk2|geummo","hk2|gonan","hk2|gongchul","hk2|gwangbokgun","hk2|gwangju","hk2|gyeongbu","hk2|gyoche","hk2|haetbit","hk2|heavy","hk2|hungnam","hk2|hyungpyung","hk2|ilchang","hk2|imf","hk2|incheon","hk2|jangbal","hk2|june","hk2|line38","hk2|masan","hk2|middle","hk2|minrip","hk2|mulsan","hk2|nakdong","hk2|night","hk2|nongji2","hk2|oecd","hk2|oil1","hk2|olympic","hk2|plan1","hk2|posco","hk2|saemaul","hk2|sanmi","hk2|seongun","hk2|seoulsu","hk2|shanghai","hk2|simin","hk2|sinsa","hk2|sottae","hk2|toji","hk2|uiyongdae","hk2|unjoin","hk2|vietnam","hk2|vnarod","hk2|waegok","hk2|wonsan","hk2|yeonpyeong","sc|acidrain","sc|ammon","sc|asteroid","sc|blastf","sc|ceno","sc|cyano","sc|desert","sc|dino","sc|ecocorr","sc|elnino","sc|eminduct","sc|epyr","sc|ess","sc|fuelcell","sc|generator","sc|greenhouse","sc|hydropp","sc|lanina","sc|led","sc|lidar","sc|mammoth","sc|meso","sc|motor","sc|natsel","sc|neutral","sc|nuclearpp","sc|nutria","sc|oceanacid","sc|overhunt","sc|paleo","sc|pcr","sc|photosyn","sc|precam","sc|regen","sc|respir","sc|rust","sc|sealevel","sc|seedbank","sc|smartfarm","sc|smartgrid","sc|solarpv","sc|stroma","sc|thermalpp","sc|tidal","sc|transformer","sc|trilob","sc|upwell","sc|volcano","sc|vr","sc|warming","sc|wind","sc|zeroh"];
/* 2.17.2.t17 흐름의 경계 사건 */
var OVB={f11:[["1910","국권 피탈"],["1912","토지 조사 사업"],["1919","3·1 운동"]],f12:[["1919","3·1 운동 뒤 문화 통치"],["1926","6·10 만세 운동"],["1927","신간회 결성"]],f13:[["1931","만주 사변"],["1937","중일 전쟁"],["1938","국가 총동원법"]],f14:[["1941","태평양 전쟁"],["1940","한국광복군 창설"],["1943","카이로 회담"]],f21:[["1945","8·15 광복"],["1945","38도선 분할 점령"]],f22:[["1945","모스크바 3국 외상 회의"],["1946","제1차 미소 공동 위원회"],["1946","좌우 합작 운동"]],f23:[["1947","유엔 총회 한국 문제 이관"],["1948","5·10 총선거"]],f24:[["1948","대한민국 정부 수립"],["1948","반민족 행위 처벌법"],["1949","농지 개혁법"]],f25:[["1950","6·25 전쟁 발발"],["1950","인천 상륙 작전"],["1953","정전 협정"]],f31:[["1953","정전 협정"],["1954","사사오입 개헌"],["1960","3·15 부정 선거"]],f32:[["1960","4·19 혁명"],["1961","5·16 군사 정변"],["1965","한일 협정"]],f33:[["1972","10월 유신"],["1973","중화학 공업화 선언"],["1979","부마 민주 항쟁"]],f34:[["1979","10·26 사태"],["1980","5·18 민주화 운동"],["1987","6월 민주 항쟁"]],f35:[["1987","6월 민주 항쟁"],["1997","외환 위기"],["2000","6·15 남북 공동 선언"]]};
var DROPN=50;
/* 2.17.2.t20 역사 TMI(로딩 화면 일화). 인물 이미지 뒤 사람 냄새 나는 이야기만. 비극·논쟁 금지, 현대 정치인은 취미 같은 중립적 이야기만. u = 이어지는 단원, pre = 근현대 이전(덤) */
var ANEC=[
{id:"kg1",u:["h13","h15"],p:"김구",t:"'백범(白凡)'은 하얀 호랑이가 아니래요. 가장 천대받던 백정의 '백'과 평범한 사람인 범부의 '범'을 따서, 누구나 나만큼 나라를 사랑하는 사람이 되자는 뜻이었대요.",s:"『백범일지』"},
{id:"bjh",u:["h16","h14"],p:"방정환",t:"방정환은 열 살 무렵 환등기를 선물 받고, 동네 아이들을 모아 무성 영화 변사 흉내를 냈대요. 그때 익힌 말솜씨가 나중에 동화 구연이 됐고요.",s:"서울시 미디어허브(2020) · 경남신문"},
{id:"yuh",u:["h17","h21"],p:"여운형",t:"여운형은 일제 경찰에 붙잡힐 위험을 무릅쓰고도 야구 경기를 보러 갔을 만큼 스포츠광이었대요. 축구·농구 협회장에 조선체육회장까지 맡았고요.",s:"스포츠 칼럼 「한국 스포츠계의 대부, 몽양 여운형」"},
{id:"kg2",u:["h22"],p:"김구",t:"1948년 남북 협상 때 평양에 간 김구는 틈틈이 평양냉면을 찾아 드셨대요. 냉면 사랑은 상하이 시절부터 유명했다고 하네요.",s:"비서 선우진의 회고"},
{id:"cdh",u:["h26","h27"],p:"전두환",t:"전두환 전 대통령은 육군 사관 학교 시절 축구부 주장이자 골키퍼였대요. 골문을 지켜 준결승까지 올라간 적도 있다고 하네요.",s:"데일리안(2021) · 당시 언론 보도"},
{id:"ys1",u:["h31","h32"],p:"김영삼",t:"김영삼 대통령은 청와대 점심을 거의 매일 칼국수로 드셨대요. 담당자가 한 달 치 우리 밀을 따로 챙겨 둘 정도였고요.",s:"아이뉴스24 · 김기수 비서실장 회고"},
{id:"ys2",u:["h31"],p:"김영삼·김대중",t:"초기 청와대 칼국수는 맛없기로 소문나서, 수석들이 '점심 명단에서 빼 달라'고 로비할 정도였대요. 칼국수를 먹고 간 김대중 총재는 돌아가는 길에 아구찜으로 한 끼를 더 먹었다고 하네요.",s:"서울신문(1993.6.12) · 아이뉴스24"},
{id:"ys3",u:["h31","h33"],p:"김영삼",t:"김영삼 대통령은 수십 년 동안 새벽 조깅을 거의 거르지 않았대요. 해외 순방 중에도 뛰었다고 하네요.",s:"당시 언론 보도"},
{id:"jjy1",u:["h27","h25"],p:"정주영",t:"1971년 조선소를 지을 돈을 빌리러 영국에 간 정주영은 거절만 당하다가 주머니에서 500원짜리 지폐를 꺼냈대요. 뒷면의 거북선을 보여 주며 '우리는 영국보다 300년 앞서 철갑선을 만들었다'고 설득했고, 결국 추천서를 받아 냈대요. 조선소도 없이 말이죠.",s:"아주경제(2020) · 한경비즈니스"},
{id:"jjy2",u:["h34"],p:"정주영",t:"정주영은 어릴 때 아버지가 소 판 돈 70원을 들고 집을 나왔대요. 그리고 1998년, 소 1001마리를 끌고 판문점을 넘어 고향 북쪽에 보냈어요. 1000마리는 '끝'처럼 보이니 한 마리를 더해 '시작'이라는 뜻을 담았다고 하네요.",s:"경향신문(2018) · 뉴시스(2018)"},
{id:"jjy3",u:["h23"],p:"정주영",t:"6·25 전쟁 중이던 1952년 겨울, 아이젠하워의 유엔군 묘지 방문을 앞두고 미군이 '한겨울에 묘지를 푸르게 해 달라'고 했대요. 정주영은 근처 보리밭의 푸른 보리 싹을 떠다 깔아 해결했다고 하네요.",s:"비즈워치(2019)"},
{id:"rmh",u:["h31","h33"],p:"노무현",t:"노무현 전 대통령은 1994년 명함·일정을 관리하는 프로그램 '한라 1.0'을 직접 만들었대요. 고시생 시절엔 독서대를 개량해 특허까지 냈고요. 원조 개발자 대통령!",s:"전자신문(2009) · 주간경향"},
{id:"pjh",u:["h25"],p:"박정희",t:"박정희 전 대통령은 1966년 골프를 치고 오던 길에 목이 컬컬하다며 길가 주막에 들러 막걸리를 마셨대요. 그 맛이 마음에 들어서 그 양조장 막걸리를 14년 동안 청와대로 배달시켰다고 하네요.",s:"서울신문(2013) · 서울신문(2004)"},
{id:"ysn",pre:1,p:"이순신",t:"『난중일기』에 활쏘기를 기록한 날이 316일이래요. 휘파람 불기, 꿈 해몽, 벼슬 이름이 적힌 판으로 하는 '승경도' 놀이도 즐겼고, 부하들과 친해지는 데 썼다고 하네요.",s:"주동진, 「난중일기의 궁도문화 연구」(2024) · 브라보마이라이프"},
{id:"tj",pre:1,p:"태종",t:"1404년 태종이 노루를 쫓다 말에서 떨어지자 제일 먼저 '사관이 알게 하지 마라'고 했대요. 그런데 그 말까지 그대로 『태종실록』에 적혔어요. 사관 승!",s:"『태종실록』 4년 2월 8일"},
{id:"jj1",pre:1,p:"정조",t:"정조는 1792년 활 50발을 쏴서 49발을 맞혔대요. 신하들이 그걸 기념하는 화첩까지 만들어 올렸다고 하네요.",s:"한국민족문화대백과 「감대청계첩」"},
{id:"jj2",pre:1,p:"정조",t:"정조는 신하 심환지에게 비밀 편지 297통을 보내면서 '읽으면 바로 태워라'고 신신당부했대요. 그런데 심환지는 하나도 안 버리고 받은 날짜까지 적어 뒀어요. 편지엔 한글로 '뒤죽박죽'이라 쓴 대목도 있대요.",s:"국립중앙박물관 「정조 어찰첩」 · 파이낸셜뉴스(2009)"},
{id:"hg",pre:1,p:"허균",t:"홍길동전을 쓴 허균은 귀양지에서 먹을 게 없자, 예전에 먹은 전국 맛집 음식을 줄줄이 적은 책 『도문대작』을 썼대요. 제목 뜻이 '푸줏간 앞에서 고기 씹는 시늉하기'래요.",s:"『도문대작』(1611) · 서울신문(2026)"},
{id:"cs",pre:1,p:"김정희",t:"추사 김정희는 아내에게 한글 편지를 40통 넘게 남겼는데, 두 살 어린 아내에게도 꼬박꼬박 '계시옵니까' 같은 높임말을 썼대요. 서울에서 보낸 간장 맛이 어땠는지도 물었고요.",s:"문화일보 · 『천리 밖에서 나는 죽고 그대는 살아서』"},
{id:"mij",pre:1,p:"문익점",t:"문익점이 붓두껍에 목화씨를 숨겨 왔다는 이야기, 사실 실록에는 '목화씨를 주머니에 넣어 왔다' 정도만 있대요. 붓두껍은 나중에 붙은 이야기래요.",s:"『태조실록』 문익점 졸기"},
{id:"kjh",pre:1,p:"김정호",t:"김정호가 백두산에 일곱 번 오르고 대원군에게 붙잡혀 죽었다는 이야기, 근거가 없대요. 일제가 1934년 교과서에 실은 이야기가 퍼진 거래요. 실제론 여러 지도와 자료를 모아 대조해서 만들었대요.",s:"주간경향(2022) · 아주경제(2021)"},
{id:"gjc",pre:1,p:"고종",t:"고종이 우리나라 처음으로 커피를 마셨다는 건 사실이 아니래요. 1880년대 서울 양반들 사이에선 이미 '식후 커피'가 유행이었다고 하네요. 그래도 고종이 손꼽히는 커피 애호가였던 건 맞대요.",s:"서울신문(2022)"},
{id:"ih",pre:1,p:"이황",t:"퇴계 이황은 매화를 너무 좋아해서 매화 시만 100편 넘게 썼대요. 세상을 떠나기 전 마지막 말도 '매화 화분에 물 주어라'였다고 해요.",s:"『퇴계선생언행록』"},
{id:"ii",pre:1,p:"이이",t:"율곡 이이는 과거 시험에서 아홉 번이나 1등을 해서 '구도장원공'이라 불렸대요. 엄마 신사임당은 5만 원권, 아들은 5천 원권에 있으니 모자가 둘 다 지폐 모델!",s:"『율곡전서』 · 한국은행"},
{id:"emd",pre:1,p:"을지문덕",t:"을지문덕은 수나라 장수 우중문에게 '공이 이미 높으니 이제 그만하라'는 시를 보냈대요. 칭찬처럼 보이지만 사실 놀리는 시였대요.",s:"『삼국사기』"},
{id:"sh",pre:1,p:"서희",t:"서희는 거란의 80만 대군 앞에서 싸우지 않고 말로 담판을 지어 오히려 강동 6주 땅을 얻어 냈대요. 역대급 말빨 협상!",s:"『고려사』 열전"},
{id:"cms",pre:1,p:"최무선",t:"최무선은 화약 만드는 법을 알아내려고 원나라 상인 이원을 집에 데려와 극진히 대접하며 배웠대요.",s:"『태조실록』 최무선 졸기"},
{id:"sdq",pre:1,p:"선덕여왕",t:"당나라가 보낸 모란꽃 그림을 본 선덕여왕은 '벌과 나비가 없으니 향기가 없는 꽃'이라 맞혔대요. 실제로 심어 보니 정말 향기가 없었다고 하네요.",s:"『삼국유사』"},
{id:"jbg",pre:1,p:"장보고",t:"장보고의 원래 이름은 '궁복' 또는 '궁파'였대요. '활 잘 쏘는 사람'이라는 뜻이라는 해석이 있어요.",s:"『삼국사기』"},
{id:"cy",pre:1,p:"최영",t:"최영 장군은 어릴 때 아버지에게 '황금 보기를 돌같이 하라'는 말을 듣고 평생 지켰대요.",s:"『고려사』 열전"},
{id:"gmw",pre:1,p:"공민왕",t:"공민왕은 그림 실력이 뛰어나서 그가 그렸다고 전하는 사냥 그림 「천산대렵도」가 지금도 남아 있대요.",s:"국립중앙박물관"},
{id:"kgc2",pre:1,p:"강감찬",t:"강감찬이 태어난 날 밤 큰 별이 떨어졌다는 이야기가 있어서, 그 집터 이름이 '낙성대'(별이 떨어진 곳)래요. 서울 지하철역 이름이기도 해요.",s:"『고려사』 열전 · 서울시"},
{id:"kmd",pre:1,p:"김만덕",t:"제주 상인 김만덕은 흉년에 자기 재산으로 쌀을 사서 굶는 사람들에게 나눠 줬대요. 정조가 소원을 묻자 '금강산 구경'이라고 해서 정말 보내 줬다고 하네요.",s:"『정조실록』 · 채제공 「만덕전」"},
{id:"hdy",pre:1,p:"홍대용",t:"홍대용은 지구가 돈다고 주장한 과학자이면서 거문고를 아주 잘 켰대요. 집에 천체 관측 기구 혼천의도 직접 만들어 뒀고요.",s:"『담헌서』"},
{id:"jyj",pre:1,p:"정약전",t:"정약용의 형 정약전은 흑산도 귀양 중 섬 사람들에게 물어 가며 물고기 백과사전 『자산어보』를 썼대요.",s:"『자산어보』"},
{id:"hsd",pre:1,p:"흥선 대원군",t:"흥선 대원군은 난초 그림을 정말 잘 그려서 그의 호를 딴 '석파란'이라는 말이 생겼대요.",s:"한국민족문화대백과"},
{id:"kje",pre:1,p:"곽재우",t:"임진왜란 의병장 곽재우는 붉은 옷을 입고 싸워서 '홍의장군'이라 불렸대요. 멀리서도 눈에 띄게 하려던 거래요.",s:"한국민족문화대백과"},
{id:"wg",pre:1,p:"왕건",t:"고려를 세운 왕건의 부인은 무려 29명이었대요. 전국 호족들과 결혼으로 손잡으려던 거래요.",s:"『고려사』 후비전"},
{id:"jsw",pre:1,p:"장수왕",t:"고구려 장수왕은 79년 동안 왕을 했고 98세까지 살아서 이름처럼 '장수'했대요.",s:"『삼국사기』"},
{id:"mrw",pre:1,p:"무령왕릉",t:"1971년 무령왕릉은 몰려든 사람들과 취재진 때문에 하룻밤 만에 급하게 발굴됐대요. 발굴 단장은 두고두고 후회했다고 하네요.",s:"김원룡 회고 · 언론 보도"},
{id:"grd",pre:1,p:"금동 대향로",t:"국보 백제 금동 대향로는 1993년 부여에서 주차장 공사를 하던 땅 진흙 속에서 나왔대요.",s:"국립부여박물관"},
{id:"mjg",pre:1,p:"석가탑",t:"1966년 도둑들이 석가탑을 건드리는 바람에 수리하다가 세계에서 오래된 목판 인쇄물 「무구정광대다라니경」이 나왔대요.",s:"불국사 · 국립중앙박물관"},
{id:"ch",pre:1,p:"천마총",t:"1973년 경주 천마총에서 하늘을 나는 말이 그려진 말다래가 나와서 무덤 이름이 '천마총'이 됐대요.",s:"국립경주박물관"},
{id:"jik",pre:1,p:"직지",t:"현존 가장 오래된 금속 활자본 『직지』(1377)는 프랑스 국립 도서관에 있대요. 거기서 일하던 박병선 박사가 찾아내 알렸어요.",s:"국립중앙박물관"},
{id:"pmd",pre:1,p:"팔만대장경",t:"해인사 팔만대장경판은 8만 1천 장이 넘는대요. 쌓으면 백두산보다 높다는 계산도 있어요.",s:"해인사 · 문화재청"},
{id:"jyy",pre:1,p:"정약용",t:"정약용이 만든 거중기 덕분에 10년 걸릴 거라던 수원 화성 공사가 2년 9개월 만에 끝났대요.",s:"『화성성역의궤』"},
{id:"jyy2",pre:1,p:"정약용",t:"정약용은 18년 귀양살이 동안 책을 500권 가까이 썼대요. 귀양을 집필 합숙처럼 보낸 셈!",s:"『여유당전서』"},
{id:"khd",pre:1,p:"김홍도",t:"씨름·서당 그림으로 유명한 김홍도는 정조의 얼굴(어진)을 그린 화원이기도 했대요.",s:"『정조실록』"},
{id:"nde",pre:1,p:"나대용",t:"이순신의 거북선을 실제로 설계하고 만든 사람은 군관 나대용이었대요.",s:"한국민족문화대백과"},
{id:"psw",pre:1,p:"맹사성",t:"조선 초 재상 맹사성은 소를 타고 다니며 피리를 불었다고 전해져요. 높은 벼슬인데도 소박했대요.",s:"전해 오는 일화"},
{id:"hh",pre:1,p:"황희",t:"황희 정승은 싸운 두 하인에게 '네 말도 옳다, 네 말도 옳다'고 했대요. 옆에서 부인이 '둘 다 옳을 수 있냐'고 하자 '부인 말도 옳소'라고 했다고 전해져요.",s:"전해 오는 일화"},
{id:"jsg",pre:1,p:"김시습",t:"김시습은 다섯 살 때 시를 지을 만큼 신동이라 세종이 비단을 상으로 줬다고 전해져요.",s:"전해 오는 일화"},
{id:"jss",pre:1,p:"정선",t:"겸재 정선은 「인왕제색도」를 76세에 그렸대요. 할아버지가 돼서도 붓질은 현역!",s:"국립중앙박물관"},
{id:"pjw",pre:1,p:"박지원",t:"박지원은 요동 벌판을 처음 보고 '한바탕 울 만한 곳'이라고 감탄했대요. 너무 넓어서 감동했다는 뜻이래요.",s:"『열하일기』"},
{id:"jjt",pre:1,p:"정조",t:"정조는 담배를 좋아해서 신하들에게 담배의 좋은 점을 논하라는 시험 문제를 낸 적도 있대요.",s:"『홍재전서』 「남령초」"},
{id:"yj",pre:1,p:"영조",t:"영조는 조선 왕 가운데 가장 오래 살았고(83세) 가장 오래 왕을 했대요(52년).",s:"『영조실록』"},
{id:"mwt",pre:1,p:"조선 왕",t:"조선 왕의 이동식 변기는 '매화틀'이라고 불렸대요. 내의원이 대변을 보고 건강을 살폈다고 하네요.",s:"국립고궁박물관"},
{id:"sju",pre:1,p:"소주",t:"소주는 고려 말 몽골(원나라)을 통해 들어왔대요. 원나라 군대가 머문 안동·개성에서 특히 유명해졌어요.",s:"한국민족문화대백과"},
{id:"sjn",pre:1,p:"신숙주",t:"녹두나물을 '숙주나물'이라 부르게 된 게 신숙주 이름에서 왔다는 설이 있대요. 확실한 근거는 없는 '설'이에요.",s:"민간 어원설"},
{id:"tpc",pre:1,p:"탕평채",t:"청포묵 무침 '탕평채'는 영조가 탕평책을 논하는 자리에 올린 음식에서 이름이 왔다는 설이 있대요.",s:"『동국세시기』 등"},
{id:"gyh",pre:1,p:"김정희",t:"김정희의 「세한도」는 귀양 간 자신에게 중국 책을 구해다 준 제자 이상적에게 고마워서 그린 그림이래요.",s:"국립중앙박물관"},
{id:"cjm",pre:1,p:"원효",t:"원효는 당나라로 유학 가다가 밤에 마신 물이 해골 물이었다는 걸 알고 '모든 건 마음에 달렸다'며 돌아섰다고 전해져요.",s:"전해 오는 설화"},
{id:"hjc",pre:1,p:"혜초",t:"신라 승려 혜초가 쓴 인도 여행기 『왕오천축국전』은 1908년 중국 둔황 동굴에서 프랑스 학자가 찾아냈대요.",s:"국립중앙박물관"},
{id:"dbt",pre:1,p:"다보탑",t:"10원짜리 동전에 있는 탑이 경주 불국사 다보탑이래요. 매일 들고 다니는 문화재!",s:"한국은행"},
{id:"srg",pre:1,p:"씨름",t:"고구려 무덤 각저총 벽화에 씨름하는 그림이 있대요. 씨름 역사가 1500년이 넘는다는 증거!",s:"각저총 벽화"},
{id:"jhw",pre:1,p:"정조",t:"정조는 1795년 어머니 회갑을 맞아 수원에 가려고 배를 나란히 이어 만든 '배다리'로 한강을 건넜대요.",s:"『원행을묘정리의궤』"},
{id:"bbg",pre:1,p:"서빙고",t:"조선에는 한강 얼음을 저장하는 국가 창고 동빙고·서빙고가 있었대요. 지금 서울 동네 이름으로 남았어요.",s:"서울역사편찬원"},
{id:"gyh2",pre:1,p:"경인선",t:"1899년 처음 달린 경인선 기차를 사람들은 '화륜거'(불 바퀴 수레)라고 불렀대요.",s:"한국철도공사"},
{id:"jcr",pre:1,p:"전차",t:"1899년 서울에 전차가 처음 다닐 때 구경하러 온 사람이 너무 많았대요.",s:"서울역사박물관"},
{id:"sjc2",pre:1,p:"순종",t:"순종이 타던 캐딜락 자동차는 지금 국가등록문화재래요.",s:"국립고궁박물관"},
{id:"hrj",pre:1,p:"훈민정음",t:"훈민정음 해례본은 1940년 경북 안동에서 발견되기 전까지 행방을 아무도 몰랐대요.",s:"간송미술관"},
{id:"mn",pre:1,p:"고려",t:"영어 이름 '코리아'는 고려에서 왔대요. 고려 때 아라비아 상인들이 벽란도까지 와서 장사했거든요.",s:"한국민족문화대백과"},
{id:"jjy4",pre:1,p:"세조",t:"속리산 정이품송은 세조의 가마가 지나갈 때 가지를 스스로 들어 올려 벼슬을 받았다는 전설이 있대요.",s:"문화재청 설명"},
{id:"bmm",pre:1,p:"무학 대사",t:"이성계가 '스님은 돼지처럼 보인다'고 농담하자 무학 대사가 '돼지 눈엔 돼지만, 부처 눈엔 부처만 보인다'고 받아쳤다고 전해져요.",s:"전해 오는 설화"},
{id:"sch",u:["h14"],p:"신채호",t:"신채호는 추운 겨울에도 고개를 숙이지 않고 꼿꼿이 선 채 세수해서 소매가 다 젖었대요. 이유를 묻자 '사방이 일본 세상인데 어느 쪽으로 고개를 숙이냐'고 했대요.",s:"서울신문(1999)"},
{id:"hyw",u:["h16", "h17"],p:"한용운",t:"한용운의 집 심우장은 일부러 해가 덜 드는 북향으로 지었대요. 남쪽을 보면 조선 총독부가 보였거든요.",s:"서울시 미디어허브"},
{id:"jhp",u:["h17", "h16"],p:"전형필",t:"간송 전형필은 1940년 훈민정음 해례본을 사면서, 큰 기와집 한 채 값인 1천 원을 부른 판매 쪽에 1만 원을 주고 심부름한 사람에게도 1천 원을 따로 줬대요.",s:"경향신문(2014)"},
{id:"dic",u:["h17", "h21"],p:"조선어 학회",t:"일제가 증거물로 빼앗아 간 우리말 사전 원고 2만 6천여 장이 광복 직후인 1945년 9월 8일 서울역 창고에서 기적처럼 발견됐대요.",s:"국가기록원 · 문화체육관광부"},
{id:"kmc",u:["h23"],p:"흥남 철수",t:"1950년 흥남 철수 때 메러디스 빅토리호에는 1만 4천 명 넘게 탔는데, 배 안에서 아기 다섯이 태어났대요. 미국 선원들이 '김치 1'~'김치 5'라는 별명을 붙여 줬고요.",s:"뉴시스(2018) · 연합뉴스(2025)"},
{id:"wc54",u:["h24"],p:"1954 월드컵",t:"1954년 첫 월드컵에 나간 대표팀은 공항에 가면 버스처럼 표 사서 바로 비행기를 탈 줄 알았대요. 그래서 비행기 잡느라 고생했다고 하네요.",s:"노컷뉴스 · 박재승 선수 회고"},
{id:"apo",u:["h25"],p:"아폴로 11호",t:"1969년 아폴로 11호가 달에 내렸을 때, 우리나라는 7월 21일을 임시 공휴일로 정했대요. 그해 11월엔 우주인들이 한국에 오기도 했고요.",s:"국가기록원 연표 · 한경비즈니스"},
{id:"sib",u:["h27", "h24"],p:"시발 자동차",t:"1955년 첫 국산 자동차 이름은 '시발'! 처음 시(始), 출발할 발(發)이에요. 미군 지프 부품에 드럼통을 펴서 차체를 만들었대요.",s:"한경비즈니스(2022)"},
{id:"rmn",u:["h27", "h25"],p:"삼양라면",t:"1963년 첫 라면 삼양라면은 한 봉지 10원이었대요. 처음 본 사람들이 옷감이나 실인 줄 알아서 1년 넘게 길에서 시식회를 했다고 하네요.",s:"국가기록원 · 더밸류뉴스"},
{id:"hbs",u:["h25", "h27"],p:"혼분식",t:"1970년대 초엔 선생님이 도시락에 보리 같은 잡곡이 섞였는지 검사했대요. 쌀이 모자라서 밥에 잡곡 30% 이상을 섞자는 운동 때문이었어요.",s:"국가기록원"},
{id:"isg",u:["h26", "h34"],p:"이산가족 찾기",t:"1983년 KBS 「이산가족을 찾습니다」는 원래 95분짜리였는데 138일, 453시간 45분 동안 이어졌대요. 단일 생방송으로 세계에서 가장 길었어요.",s:"국가기록원 · 위키백과"},
{id:"ttk",u:["h34", "h31"],p:"남북 탁구",t:"1991년 일본 지바 세계 탁구 선수권 대회에 남북이 처음 단일팀 '코리아'로 나가서 여자 단체전에서 중국을 꺾고 우승했대요.",s:"국가기록원 · 서울신문(1991)"},
{id:"kg3",u:["h13", "h15"],p:"김구",t:"젊은 김구는 과거에 떨어지고 관상 공부를 했는데, 자기 관상이 최악이라 좌절했대요. 그때 책에서 '얼굴 좋은 것보다 마음 좋은 게 낫다'는 구절을 보고 마음 좋은 사람이 되기로 했대요.",s:"『백범일지』"},
{id:"wjc",u:["h22", "h27"],p:"우장춘",t:"씨 없는 수박을 처음 만든 사람은 사실 우장춘이 아니라 일본의 기하라 히토시래요. 우장춘은 그 바탕 이론을 세웠고, 한국에서 씨 없는 수박을 길러 보이며 육종학을 알렸대요.",s:"서울신문(2018) · 아이뉴스24"},
{id:"pyn",u:["h34"],p:"평양냉면",t:"2018년 남북 정상 회담 때 '평양에서 냉면을 가져왔다'는 말 한마디에 그날 서울 평양냉면집마다 줄이 엄청 길었대요.",s:"뉴시스(2018) · 서울신문(2018)"},
{id:"ebd",u:["h16", "h14"],p:"엄복동·안창남",t:"일제 강점기엔 '떴다 보아라 안창남 비행기, 내려다보니 엄복동 자전거'라는 노래가 유행했대요. 하늘엔 비행사 안창남, 땅엔 자전거 선수 엄복동!",s:"스포츠경향(2019)"},
{id:"acn",u:["h16"],p:"안창남",t:"안창남은 1922년 자기 비행기 '금강호'를 몰고 처음으로 서울 하늘을 날았대요. 비행기에서 직접 쓴 전단도 뿌렸고요.",s:"주간경향(2019)"},
{id:"bjh2",u:["h14", "h16"],p:"방정환",t:"1923년 5월 1일, 방정환과 색동회가 첫 어린이날 행사를 열었대요. 처음엔 5월 5일이 아니었어요!",s:"한국민족문화대백과"},
{id:"jms",u:["h14"],p:"조만식",t:"물산 장려 운동을 이끈 조만식은 늘 무명 한복에 고무신 차림이라 '조선의 간디'로 불렸대요.",s:"한국민족문화대백과"},
{id:"kjj",u:["h15"],p:"김좌진",t:"김좌진은 10대 때 집안 노비 문서를 불태우고 노비들을 풀어 주며 땅까지 나눠 줬대요.",s:"한국민족문화대백과"},
{id:"hbd",u:["h15"],p:"홍범도",t:"홍범도는 원래 산에서 사냥하던 포수 출신이라 총을 정말 잘 쐈대요. 그래서 '날으는 홍범도'라는 노래까지 생겼대요.",s:"한국민족문화대백과"},
{id:"lhy",u:["h13", "h15"],p:"이회영",t:"이회영 6형제는 지금 돈으로 수백억~수천억 원으로 추정되는 전 재산을 팔아 만주로 가서 독립군 학교(신흥 강습소)를 세웠대요.",s:"한국민족문화대백과"},
{id:"skj",u:["h16", "h17"],p:"손기정",t:"1936년 베를린 올림픽 마라톤 금메달 손기정은 시상대에서 부상으로 받은 월계수 화분으로 가슴의 일장기를 가렸대요.",s:"한국민족문화대백과"},
{id:"nwg",u:["h16"],p:"나운규",t:"1926년 영화 「아리랑」을 만든 나운규는 감독·각본·주연을 혼자 다 했대요. 원맨쇼!",s:"한국영상자료원"},
{id:"jodk",u:["h16"],p:"경성 방송국",t:"1927년 경성 방송국이 첫 라디오 방송을 시작했대요. 라디오가 비싸서 처음엔 가진 집이 아주 적었다고 하네요.",s:"한국민족문화대백과"},
{id:"isg2",u:["h16"],p:"이상",t:"시인 이상의 본명은 김해경이래요. 공사장에서 일본인이 '김 씨'(긴상)를 '이상'으로 잘못 불러서 그렇게 지었다는 설이 있어요.",s:"전해 오는 설"},
{id:"isg3",u:["h16"],p:"이상",t:"시인 이상은 다방 '제비'를 직접 운영했대요. 1930년대 경성의 힙한 카페 사장님!",s:"한국민족문화대백과"},
{id:"jsg2",u:["h16", "h13"],p:"주시경",t:"한글 학자 주시경은 책 보따리를 들고 이 학교 저 학교 다니며 강의해서 '주보따리'라는 별명이 있었대요.",s:"한글학회"},
{id:"kgo",u:["h15"],p:"권기옥",t:"권기옥은 우리나라 첫 여성 비행사래요. 중국 군관 학교에서 비행을 배워 독립운동에 뛰어들었어요.",s:"국가보훈부"},
{id:"lys",u:["h16"],p:"이육사",t:"시인 이육사의 '육사'는 감옥에서 받은 수인 번호 264에서 따온 이름이래요.",s:"이육사문학관"},
{id:"lj48",u:["h22"],p:"1948 런던 올림픽",t:"우리나라가 '코리아'라는 이름으로 처음 나간 올림픽은 1948년 런던 대회래요. 역도와 복싱에서 동메달 2개를 땄어요.",s:"대한체육회"},
{id:"mm",u:["h23"],p:"밀면",t:"부산 밀면은 6·25 때 피란 온 사람들이 메밀 대신 구하기 쉬운 밀가루로 냉면을 만든 데서 시작됐다는 설이 있대요.",s:"부산시"},
{id:"bdj",u:["h23", "h27"],p:"부대찌개",t:"부대찌개는 6·25 전쟁 뒤 미군 부대 근처에서 햄·소시지를 김치찌개에 넣으면서 생겼대요. 의정부가 유명해요.",s:"의정부시"},
{id:"ljs",u:["h23"],p:"이중섭",t:"화가 이중섭은 피란 시절 물감 살 돈이 없어서 담뱃갑 은박지에 그림을 그렸대요.",s:"국립현대미술관"},
{id:"tv56",u:["h24"],p:"첫 TV 방송",t:"우리나라 첫 TV 방송은 1956년이었대요. 그때 TV는 전국에 몇백 대뿐이었다고 하네요.",s:"한국민족문화대백과"},
{id:"rad",u:["h24", "h27"],p:"첫 국산 라디오",t:"1959년 금성사(지금 LG)가 첫 국산 라디오 'A-501'을 만들었대요.",s:"LG전자 · 국가등록문화재"},
{id:"kim",u:["h25"],p:"김일",t:"1960년대 프로레슬링 김일의 '박치기'가 나오면 TV 있는 집에 동네 사람들이 다 모였대요.",s:"당시 언론 보도"},
{id:"kbu",u:["h25", "h27"],p:"경부 고속 국도",t:"1970년 개통한 경부 고속 국도는 2년 5개월 만에 지어졌대요. 서울에서 부산까지 하루 생활권이 열렸어요.",s:"한국도로공사"},
{id:"pso",u:["h25", "h27"],p:"포항 제철",t:"1973년 포항 제철에서 첫 쇳물이 나오자 직원들이 다 같이 '만세'를 불렀대요.",s:"포스코"},
{id:"yjm",u:["h25"],p:"양정모",t:"1976년 몬트리올 올림픽 레슬링에서 양정모가 광복 뒤 첫 올림픽 금메달을 땄대요.",s:"대한체육회"},
{id:"gsd",u:["h25", "h33"],p:"고상돈",t:"1977년 고상돈이 우리나라 사람으로 처음 에베레스트에 올라 '여기는 정상이다'라고 무전을 쳤대요.",s:"대한산악연맹"},
{id:"sug",u:["h25", "h27"],p:"새우깡",t:"1971년 나온 새우깡 이름은 창업자 막내딸이 '아리랑'을 '아리깡'이라고 부른 데서 힌트를 얻었다고 전해져요.",s:"농심 사사"},
{id:"rat",u:["h25"],p:"쥐잡기 운동",t:"1970년대엔 곡식을 지키려고 전국에서 '쥐잡기 운동'을 했고, 학생들이 쥐꼬리를 학교에 내기도 했대요.",s:"국가기록원"},
{id:"fam",u:["h25", "h27"],p:"가족계획",t:"1960년대 가족계획 표어는 '덮어놓고 낳다 보면 거지꼴을 못 면한다'였대요. 지금이랑 정반대!",s:"국가기록원"},
{id:"tgm",u:["h26"],p:"야간 통행금지",t:"1982년, 37년 동안 이어진 밤 12시~새벽 4시 야간 통행금지가 풀렸대요.",s:"국가기록원"},
{id:"uni",u:["h26"],p:"교복 자율화",t:"1983년 중고생 교복 자율화로 교복이 잠깐 사라졌대요. 그러다 몇 년 뒤 다시 교복을 입는 학교가 늘었고요.",s:"국가기록원"},
{id:"ctv",u:["h26", "h27"],p:"컬러 TV",t:"우리나라 컬러 TV 방송은 1980년 12월에 시작됐대요. 그 전엔 다 흑백!",s:"국가기록원"},
{id:"icn",u:["h26"],p:"임춘애",t:"1986년 아시안 게임 육상 3관왕 임춘애가 '라면 먹고 뛰었다'는 이야기는 과장이라고 본인이 밝혔대요.",s:"언론 인터뷰"},
{id:"hdl",u:["h31"],p:"호돌이",t:"1988 서울 올림픽 마스코트 호돌이는 상모를 쓴 아기 호랑이래요. 상모 끈이 'S' 모양이에요.",s:"서울올림픽기념국민체육진흥공단"},
{id:"glr",u:["h31"],p:"굴렁쇠 소년",t:"1988 서울 올림픽 개막식에서 넓은 운동장을 혼자 굴렁쇠 굴리며 지나간 7살 소년 장면이 세계적으로 화제였대요.",s:"서울올림픽기념국민체육진흥공단"},
{id:"trv",u:["h31", "h33"],p:"해외여행 자유화",t:"1989년 해외여행이 전면 자유화되기 전엔 아무나 해외여행을 갈 수 없었대요.",s:"국가기록원"},
{id:"hyj",u:["h31", "h33"],p:"황영조",t:"1992년 바르셀로나 올림픽 마라톤에서 황영조가 금메달을 땄대요. 손기정 이후 56년 만이었어요.",s:"대한체육회"},
{id:"psr",u:["h32"],p:"박세리",t:"1998년 외환 위기 때 박세리는 US 여자 오픈에서 양말 벗고 물에 들어가 공을 쳐 우승했대요. '맨발 투혼'으로 큰 힘이 됐어요.",s:"언론 보도"},
{id:"gold",u:["h32"],p:"금 모으기",t:"1998년 외환 위기 때 약 350만 명이 금 모으기에 참여해 금 약 227톤이 모였대요.",s:"국가기록원"},
{id:"kkd",u:["h33"],p:"꿈돌이",t:"1993년 대전 엑스포 마스코트 꿈돌이는 '우주에서 온 아기 요정'이라는 설정이래요.",s:"대전시"},
{id:"wc02",u:["h33", "h35"],p:"2002 월드컵",t:"2002 한일 월드컵은 두 나라가 함께 연 첫 월드컵이래요. 붉은악마가 '꿈은 이루어진다' 카드 섹션을 펼쳤고요.",s:"대한축구협회"},
{id:"lsy",u:["h33"],p:"이소연",t:"2008년 이소연이 우리나라 첫 우주인이 됐대요. 국제 우주 정거장에서 과학 실험을 했어요.",s:"한국항공우주연구원"},
{id:"kya",u:["h33"],p:"김연아",t:"2010년 밴쿠버 올림픽에서 김연아는 당시 세계 최고점(228.56점)으로 금메달을 땄대요.",s:"대한빙상경기연맹"},
{id:"gns",u:["h33"],p:"강남스타일",t:"2012년 싸이 「강남스타일」은 유튜브 역사상 처음으로 조회 수 10억 회를 넘긴 영상이래요.",s:"유튜브 · 언론 보도"},
{id:"alp",u:["h33"],p:"알파고",t:"2016년 이세돌은 알파고와의 대국에서 4국을 이겼어요. 지금까지 인간이 그 알파고를 공식 대국에서 이긴 유일한 판이래요.",s:"언론 보도"},
{id:"pts",u:["h33"],p:"기생충",t:"2020년 영화 「기생충」은 영어가 아닌 영화로는 처음으로 아카데미 작품상을 받았대요.",s:"미국 아카데미"},
{id:"bts",u:["h33"],p:"BTS",t:"2020년 BTS 「Dynamite」가 한국 가수 노래로는 처음 빌보드 핫100 1위에 올랐대요.",s:"빌보드"},
{id:"hgg",u:["h33"],p:"한강",t:"2024년 소설가 한강이 노벨 문학상을 받았대요. 한국인 첫 노벨 문학상이에요.",s:"노벨위원회"},
{id:"nri",u:["h33"],p:"누리호",t:"2022년 누리호가 발사에 성공해서 우리나라는 1톤 넘는 위성을 스스로 쏘아 올린 7번째 나라가 됐대요.",s:"한국항공우주연구원"},
{id:"kgh",u:["h34"],p:"금강산 관광",t:"1998년 11월 금강산 관광 첫 배 '금강호'가 동해항을 출발했대요.",s:"현대아산"},
{id:"kdj",u:["h34", "h33"],p:"김대중",t:"2000년 김대중 대통령이 노벨 평화상을 받았어요. 한국인이 받은 첫 노벨상이래요.",s:"노벨위원회"},
{id:"pcg",u:["h34"],p:"평창 단일팀",t:"2018년 평창 올림픽에서 남북이 여자 아이스하키 단일팀을 만들었대요. 올림픽 사상 처음이었어요.",s:"대한체육회"},
{id:"fb90",u:["h34"],p:"남북 통일 축구",t:"1990년 평양과 서울에서 남북 통일 축구 경기가 열렸대요. 분단 뒤 처음 오간 축구 경기였어요.",s:"대한축구협회"},
{id:"cpi",u:["h34"],p:"개성 공단",t:"개성 공단에서 간식으로 나온 초코파이가 북한 노동자들에게 인기가 너무 많아 돈처럼 거래되기도 했다고 보도됐대요.",s:"언론 보도"},
{id:"jpc",u:["h35"],p:"일본 대중문화",t:"1998년 전까지는 일본 영화·음악을 국내에서 정식으로 볼 수 없었대요. 그 뒤 단계적으로 개방됐어요.",s:"문화체육관광부"},
{id:"dds",u:["h35"],p:"독도",t:"우리나라에서 가장 동쪽에 있는 독도는 해가 가장 일찍 뜨는 곳 중 하나래요.",s:"국립해양조사원"},
{id:"ljm",u:["h22"],p:"이승만",t:"이승만은 1910년 미국 프린스턴 대학교에서 박사 학위를 받았대요. 한국인 첫 미국 박사로 꼽혀요.",s:"프린스턴대학교 기록"},
{id:"kfl",u:["h21"],p:"광복",t:"1945년 8월 광복 직후 태극기가 모자라서 일장기에 파란색을 덧칠해 태극기를 만들어 들었다고 전해져요.",s:"당시 증언"},
{id:"sj1",pre:1,p:"세종",t:"세종대왕은 고기가 없으면 밥을 잘 못 드실 만큼 고기파였대요. 아버지 태종이 '주상은 고기가 아니면 수라를 들지 못하니' 꼭 챙기라고 유언을 남겼을 정도래요.",s:"『세종실록』"},
{id:"sj2",pre:1,p:"세종·태종",t:"태종은 아들 세종에게 '몸이 무거우니 가끔 나와서 사냥하며 몸을 움직이라'고 했대요. 그런데 세종은 사냥보다 책이 더 좋았다고 하네요.",s:"『세종실록』"},
{id:"gg",pre:1,p:"광개토 대왕",t:"광개토 대왕의 이름은 담덕. 18살에 왕이 됐는데 즉위하자마자 군대를 이끌고 백제로 향했대요. 고등학생 나이에 첫 출근이 원정이었던 셈.",s:"『삼국사기』"},
{id:"sjc",pre:1,p:"숙종",t:"숙종은 굶주리던 고양이를 데려와 '금덕'이라는 이름을 붙여 키웠대요. 그 새끼 '금손'도 궁에서 임금 곁을 따라다녔다고 하네요. 조선 최고의 고양이 집사!",s:"이하곤, 『두타초』"},
{id:"kgc",pre:1,p:"강감찬",t:"귀주 대첩의 강감찬은 체구가 작고 외모가 볼품없었다고 전해져요. 그래도 과거 시험은 1등(장원)으로 붙었대요.",s:"『고려사』 열전"}];
if(typeof LKF==="undefined")var LKF={};
/* ===== 내신돌고래 ===== */
var APP_VER="2.18.0";
var IS2SP={};(function(){BANK.forEach(function(x){if(x.fam&&/^sp\d/.test(x.stp||"")){var m=IS2SP[x.u]||(IS2SP[x.u]={});m[x.stp]=1;}});BANK=BANK.filter(function(x){return !x.fam;});})();
function icon(n,cls){return '<img class="ico '+(cls||"")+'" src="img/'+(n.indexOf("/")>0?n:"ic/"+n)+'.png" alt="">';}
BANK.forEach(function(x){x.id=x.fid||(x.ou||x.u)+"|"+x.q+(x.p?"|"+x.p.slice(0,16):"");if(typeof QREN!=="undefined"&&QREN[x.id])x.id=QREN[x.id];});if(typeof CL!=="undefined")CL.forEach(function(l){l.seq.forEach(function(x){if(x.t==="learn")x.id="s30|learn|"+x.w;});});
var SOON={};COURSES.forEach(function(c){if(c.soon)c.units.forEach(function(u){SOON[u.id]=1;});});
BANK=BANK.filter(function(x){return !SOON[x.u];});
var UNIT_OF={};COURSES.forEach(function(c){c.units.forEach(function(u){UNIT_OF[u.id]=c.id;});});
/* ---- 저장 ---- */
var KEY="hsk_v1",S;
function uuid(){return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==="x"?r:(r&3|8)).toString(16);});}
function load(){var raw=null;try{raw=(window.Store&&Store.get())||localStorage.getItem(KEY);}catch(e){}
 try{S=raw?JSON.parse(raw):null;}catch(e){S=null;}
 if(!S)S={xp:0,streak:0,last:"",hearts:5,hts:Date.now(),items:{},daily:{d:"",xp:0}};
 if(!S.course)S.course="hk";for(var ci=0;ci<COURSES.length;ci++)if(COURSES[ci].id===S.course&&COURSES[ci].soon)S.course="hk";if(!S.wk)S.wk={k:"",xp:0};if(S.sound===undefined)S.sound=true;
 if(S.acc===undefined)S.acc=null;if(S.freeze===undefined)S.freeze=0;if(S.streak===undefined)S.streak=0;if(S.xp===undefined)S.xp=0;if(S.gems===undefined)S.gems=0;if(!S.remind)S.remind={on:true,h:21};if(S.font===undefined)S.font="gm";if(!S.fontV2){S.fontV2=1;if(S.font==="c24")S.font="nbg";}/* 2.16.1.t11 기본 글꼴 G마켓 산스(희성 선택): 예전 기본(나눔바른고딕)이던 사람도 한 번 바꿈 */if(!S.fontV3){S.fontV3=1;if(S.font==="nbg")S.font="gm";}
 if(S.gems===undefined){S.gems=100;S.gemGift=1;}
 var cfg=window.LEAGUE_CFG||{};if(cfg.url&&!S.customSrv){S.surl=cfg.url;S.skey=cfg.key;}
 weekRoll();}
function save(){var s=JSON.stringify(S);try{if(window.Store)Store.set(s);else localStorage.setItem(KEY,s);}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function dayNum(s){var p=s.split("-");return Math.floor(new Date(+p[0],p[1]-1,+p[2]).getTime()/864e5);}
function weekKey(off){var d=new Date();if(off)d.setDate(d.getDate()+off);d.setHours(0,0,0,0);d.setDate(d.getDate()+3-((d.getDay()+6)%7));var w1=new Date(d.getFullYear(),0,4);
 var wn=1+Math.round(((d-w1)/864e5-3+((w1.getDay()+6)%7))/7);return d.getFullYear()+"-W"+(wn<10?"0":"")+wn;}
function addCX(n){if(n>0)evAdd("xp",n);if(!S.wk.cx)S.wk.cx={};S.wk.cx[S.course]=(S.wk.cx[S.course]||0)+(n||0);}
function weekRoll(){var k=weekKey();if(S.wk.k!==k){S.wk={k:k,xp:0};}}
function regen(){var per=30*60*1000;if(S.hearts>=5){S.hts=Date.now();return;}var n=Math.floor((Date.now()-S.hts)/per);if(n>0){S.hearts=Math.min(5,S.hearts+n);S.hts+=n*per;if(S.hearts>=5)S.hts=Date.now();}}
var IV=[0,1,3,7,14,30];
function rec(id){return S.items[id]||(S.items[id]={b:0,due:0,w:0,seen:0});}
function dueNow(id){var r=S.items[id];return !r||r.due<=dayNum(today());}
/* ---- 소리 ---- */
var SND={};["correct","wrong","complete","chest","yay"].forEach(function(n){try{SND[n]=new Audio("sounds/"+n+(window.Store?".ogg":".mp3"));SND[n].preload="auto";}catch(e){}});
/* 2.14.2.t14 진동 피드백(정답 짧게, 오답 조금 길게). 설정 S.hapOff */
function hap(ms){if(S.hapOff)return;try{if(window.Store&&Store.vibrate){Store.vibrate(ms);return;}if(navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
function play(n){if(n==="correct")hap(18);else if(n==="wrong")hap(70);if(!S.sound||!SND[n])return;try{SND[n].currentTime=0;var p=SND[n].play();if(p&&p.catch)p.catch(function(){});}catch(e){}}
/* ---- 서버 (Supabase RPC) ---- */
function hasServer(){return !!(S.surl&&S.skey);}
function loggedIn(){return !!(S.acc&&S.acc.token);}
function online(){return hasServer()&&loggedIn();}
function hdrs(){var h={"apikey":S.skey,"Content-Type":"application/json"};if(/^eyJ/.test(S.skey))h["Authorization"]="Bearer "+S.skey;return h;}
function rpc(fn,body){if(!hasServer())return Promise.reject(new Error("서버가 아직 설정되지 않았어"));
 var u=S.surl.replace(/\/+$/,"")+"/rest/v1/rpc/"+fn;
 return fetch(u,{method:"POST",headers:hdrs(),body:JSON.stringify(body)})
 .then(function(r){return r.text().then(function(t){if(!r.ok){var m=t;try{m=JSON.parse(t).message||t;}catch(e){}
   if(/login required/.test(m)){S.acc=null;save();m="로그인이 만료됐어. 다시 로그인해 줘";}throw new Error(m);}
   return t?JSON.parse(t):null;});});}
function snapshot(){return {tbk:S.tbk||{},tbkAt:S.tbkAt||0,cards:S.cards||{},anS:S.anS||{},flowNm:S.flowNm,flowAt:S.flowAt||0,pv:2,rngReset:S.rngReset||0,hintN:S.hintN||0,dropT:S.dropT||0,dropC:S.dropC||0,wq:S.wq,lastN:S.lastN,skipL:S.skipL,dq:S.dq,ev:S.ev,evown:S.evown,fin:S.fin,finSeen:S.finSeen,xtitles:S.xtitles,memo:S.memo,dbl:S.dbl,dblUntil:S.dblUntil,oor:S.oor,oorC:S.oorC,ulv:S.ulv,lvm:S.lvm,lvX:S.lvX,finLv:S.finLv,goal:S.goal,infUntil:S.infUntil,path:S.path,gems:S.gems,xp:S.xp,streak:S.streak,last:S.last,hearts:S.hearts,hts:S.hts,items:S.items,daily:S.daily,wk:S.wk,course:S.course,freeze:S.freeze,badges:S.badges,ms:S.ms,dday:S.dday,st:S.st};}
var syncT=null;
var PULLED=false;
function syncUp(){if(!loggedIn()||!hasServer())return;if(!PULLED){setTimeout(function(){pullCloud(true);},0);return;}clearTimeout(syncT);syncT=setTimeout(function(){saveUp();walletSync();},800);}
/* 2.16.0: 저장 실패를 조용히 넘기지 않음 — 크기 초과 등 서버가 거절하면 한 번 알림(16:40~ 희성 계정 진도 유실 원인) */
var SAVEF=0;function saveUp(){if(!loggedIn()||!hasServer())return;return rpc("save_progress",{p_token:S.acc.token,p_data:snapshot()}).then(function(){SAVEF=0;}).catch(function(e){var m=String(e&&e.message||e);if(/too large|로그인이 만료/.test(m)&&Date.now()-SAVEF>600000){SAVEF=Date.now();toast(/too large/.test(m)?"⚠️ 기록이 너무 커서 서버 저장이 안 됐어. 문의해 줘!":m);}});}
function pushXP(){if(!online())return Promise.resolve(null);weekRoll();return rpc("submit_xp",{p_token:S.acc.token,p_week:S.wk.k,p_xp:S.wk.xp});}
function board(){if(!S.acc.league)return Promise.resolve([]);return rpc("leaderboard",{p_league:S.acc.league,p_week:weekKey()});}
var GK={gems:{ic:"💎",n:"보석"},xp:{ic:"⭐",n:"XP"},hearts:{ic:"❤️",n:"하트"},freeze:{ic:"🧊",n:"스트릭 프리즈"},inf:{ic:"♾️",n:"무한 하트",u:"분"},streak:{ic:"🔥",n:"연속 학습",u:"일"},hint:{ic:"💡",n:"힌트"}};
function applyGrant(g){var a=g.amount|0,k=g.kind;
 if(k==="gems")S.gems=Math.max(0,(S.gems||0)+a);
 else if(k==="xp"){weekRoll();S.xp=Math.max(0,(S.xp||0)+a);S.wk.xp=Math.max(0,(S.wk.xp||0)+a);}
 else if(k==="hearts"){if(S.hearts>=5&&a<0)S.hts=Date.now();S.hearts=Math.max(0,Math.min(5,S.hearts+a));}
 else if(k==="freeze")S.freeze=Math.max(0,Math.min(2,(S.freeze||0)+a));
 else if(k==="inf"){if(a>0)addInf(a*60000);else if(infOn())S.infUntil=Math.max(Date.now(),S.infUntil+a*60000);}
 else if(k==="streak")S.streak=Math.max(0,(S.streak||0)+a);
 else if(k==="hint")S.hintN=Math.max(0,(S.hintN||0)+a);}
function whenFree(fn,n){n=n||0;if((document.querySelector(".sheet")||L)&&n<200){setTimeout(function(){whenFree(fn,n+1);},700);}else fn();}
function grantPopup(list){whenFree(function(){grantPopup0(list);});}
function grantPopup0(list){var neg=list.every(function(g){return g.amount<0;}),pos=list.every(function(g){return g.amount>0;});
 var rows=list.map(function(g){var m=GK[g.kind]||{ic:"🎁",n:g.kind};return '<div class="grow '+(g.amount<0?"neg":"pos")+'"><span class="gic">'+m.ic+'</span><span class="gn">'+m.n+(g.note?'<small>'+esc(g.note)+'</small>':'')+'</span><b>'+(g.amount>0?"+":"")+g.amount+(m.u||"")+'</b></div>';}).join("");
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_'+(neg?"sad":"cheer")+'.png" alt=""><div class="nct" style="color:var(--ink)">'+(neg?"😈 관리자한테 압수당했어…":pos?"🎁 선물 도착!":"📦 지급 도착!")+'</div>'+rows+'<button class="btn" id="cx">'+(neg?"흑흑 알겠어":"고마워!")+'</button></div></div>');
 document.body.appendChild(sh);play(neg?"wrong":"complete");sh.querySelector("#cx").onclick=function(){sh.remove();refresh();};}
function claimGrants(){if(!loggedIn()||!hasServer())return;weekRoll();
 rpc("claim_grants2",{p_token:S.acc.token,p_week:S.wk.k}).then(function(r){if(!r||!r.length)return;r.forEach(applyGrant);r.forEach(function(g,k){var m=GK[g.kind]||{n:g.kind};nfAdd("e","gr"+(g.id||Date.now()+"_"+k),(g.amount<0?"😈 압수: ":"🎁 지급: ")+m.n+" "+(g.amount>0?"+":"")+g.amount+(m.u||""),g.note||"");});save();syncUp();if(r.some(function(g){return g.kind==="xp";}))pushXP().catch(function(){});grantPopup(r);})
 .catch(function(){rpc("claim_grants",{p_token:S.acc.token}).then(function(r){if(r&&r.gems>0){S.gems=(S.gems||0)+r.gems;save();syncUp();grantPopup([{kind:"gems",amount:r.gems,note:r.note}]);}}).catch(function(){});});}
function afterLogin(res){var cloud=res.progress;
 S.acc={token:res.token,id:res.id,username:res.username,name:res.name,league:res.league||""};
 S.pushAt=0;S.wb=null;S.wbu=null;S.wq=null;PULLED=true;if(cloud){mergeCloud(cloud);weekRoll();if((cloud.xp||0)>0)toast("서버에 저장된 기록을 합쳐서 불러왔어");}
 else toast("로그인 완료! 반가워 "+res.name);
 S.skipAuth=true;save();syncUp();setTimeout(claimGrants,800);setTimeout(emailNag,2500);setTimeout(notifNag,4000);nativeSync();if(S.wk.xp)pushXP().catch(function(){});}
/* ---- 로그인 화면 ---- */
function authScreen(mode){mode=mode||"login";L=null;
 var srv=hasServer();
 var h='<div class="auth"><img class="logo-img" src="img/icon.png" alt=""><h1>내신돌고래</h1><div class="small">버전 '+APP_VER+'</div>'+finny('안녕! 나는 피니야 🐬<br>같이 내신 정복하러 가자','wave')+
 '<button class="btn blue" id="askip">로그인 없이 바로 시작하기</button><div class="small" style="margin:-4px 0 14px;word-break:keep-all">기록은 이 기기·브라우저에만 저장돼. 나중에 가입하면 그대로 옮겨져.</div><div class="small" style="font-weight:800;margin-bottom:6px">계정이 있거나 친구와 리그를 하고 싶다면</div>'+
 '<div class="seg"><button data-m="login" class="'+(mode==="login"?"on":"")+'">로그인</button><button data-m="signup" class="'+(mode==="signup"?"on":"")+'">회원가입</button></div>'+
 '<input class="inp" id="au" placeholder="아이디 (영문·숫자·_ 3~16자)" autocapitalize="off" autocomplete="username">'+
 '<input class="inp" id="ap" type="password" placeholder="비밀번호 (6자 이상)" autocomplete="'+(mode==="login"?"current-password":"new-password")+'">'+
 (mode==="signup"?'<input class="inp" id="ap2" type="password" placeholder="비밀번호 확인"><input class="inp" id="an" maxlength="12" placeholder="닉네임 (리그에 보일 이름)"><input class="inp" id="aref" autocapitalize="off" maxlength="16" placeholder="추천인 아이디 (선택 · 넣으면 가입 선물 2배)" value="'+esc(window.REF_PREFILL||"")+'"><div class="small refhint">🎁 친구한테 초대받았다면 친구 아이디를 넣어 줘</div>':'')+
 '<button class="btn" id="ago"'+(srv?'':' disabled')+'>'+(mode==="login"?"로그인":"가입하고 시작")+'</button>'+(mode==="login"&&srv?'<button class="linkbtn" id="afg">비밀번호를 잊었어?</button>':'')+
 (srv?'':'<div class="goal small" style="text-align:left">🛠️ 서버 준비 중이야. 지금은 <b>로그인 없이 바로 시작하기</b>로 들어가면 돼. 서버가 생기면 그때 로그인하면 기록이 그대로 올라가.</div>')+
 
 (srv?'':'<button class="linkbtn" id="asrv">서버 설정</button>')+'</div>';
 app.innerHTML="";var el=$(h);app.appendChild(el);
 el.querySelectorAll(".seg button").forEach(function(b){b.onclick=function(){authScreen(b.getAttribute("data-m"));};});
 el.querySelector("#askip").onclick=function(){S.skipAuth=true;save();home();};
 var asv=el.querySelector("#asrv");if(asv)asv.onclick=function(){serverSheet(function(){authScreen(mode);});};var fg=el.querySelector("#afg");if(fg)fg.onclick=function(){forgotSheet(el.querySelector("#au").value.trim());};
 el.querySelector("#ago").onclick=function(){var u=el.querySelector("#au").value.trim(),p=el.querySelector("#ap").value;
  if(mode==="signup"){var p2=el.querySelector("#ap2").value,n=el.querySelector("#an").value.trim();
   if(p!==p2){toast("비밀번호 확인이 달라");return;}if(!n){toast("닉네임을 넣어줘");return;}
   var rf=el.querySelector("#aref").value.trim(),sb={p_username:u,p_password:p,p_name:n};if(rf){if(rf.toLowerCase()===u.toLowerCase()){toast("추천인에 내 아이디는 못 넣어");return;}sb.p_ref=rf;}
   rpc("signup",sb).then(function(r){afterLogin(r);home();if(r&&r.ref)setTimeout(function(){toast("🤝 추천인 "+r.ref+"님이랑 친구가 됐어!");},900);}).catch(function(e){toast(/p_ref|function|schema cache/.test(e.message)?"추천인 기능은 곧 열려! 지금은 추천인 칸을 비우고 가입해 줘":e.message);});}
  else rpc("login",{p_username:u,p_password:p}).then(function(r){afterLogin(r);home();}).catch(function(e){toast(e.message);});};}
function serverSheet(done){var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">서버 설정</div><div class="small">Supabase의 Project URL과 anon public 키. 보통은 앱에 미리 들어 있어서 건드릴 필요 없어.</div>'+
 '<input class="inp" id="su" placeholder="https://xxxx.supabase.co" value="'+esc(S.surl||"")+'"><input class="inp" id="sk" placeholder="anon public key (eyJ…)" value="'+esc(S.skey||"")+'">'+
 '<button class="btn" id="ss">저장</button><button class="shx" id="sc" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);
 sh.querySelector("#ss").onclick=function(){S.customSrv=true;S.surl=sh.querySelector("#su").value.trim();S.skey=sh.querySelector("#sk").value.trim();save();sh.remove();toast("저장했어");if(done)done();};
 sh.querySelector("#sc").onclick=function(){sh.remove();};}
/* ---- 피니 (마스코트) ---- */
function pick(arr){return arr[Math.floor(Math.random()*arr.length)];}
function finny(text,mood){return '<div class="finny"><img src="img/finny_'+(mood||"happy")+'.png" alt="피니"><div class="bubble">'+text+'</div></div>';}
var FIN={
 hello:["오늘도 한 레슨만 해 볼까? 🐬","왔구나! 피니가 기다렸어","짧게 10문제, 바로 가자 🌊","5분이면 충분해. 가볍게 시작하자!","어제 배운 거 기억나? 살짝 확인해 볼까?","오늘의 목표, 같이 채워 보자 💪","피니는 준비 끝! 너만 오면 돼","틀려도 괜찮아. 틀린 게 제일 오래 남아","작은 한 걸음이 시험 날 큰 차이야","오늘은 어떤 단원 정복할래?","공부 시작 버튼만 누르면 반은 한 거야","같이 하면 덜 지루하지? 🐬"],
 tap:["앗 간지러워! 😆","나 불렀어? 🐬","헤헤, 오늘 컨디션 좋아 보여!","피니 변신! ✨","지느러미 하이파이브 🖐️","다음 레슨도 같이 가자!","쉿, 사실 나 시험 범위 다 외웠어","물 한 잔 마시고 하자 💧","한 문제만 더 풀면 기분 좋아질걸?","오늘도 와 줘서 고마워!"],
 streak:["벌써 {n}일 연속이야! 불꽃 꺼뜨리지 말자 🔥","{n}일 연속! 피니 지느러미가 떨려…"],
 perfect:["올킬?! 피니 감동받았어 🥹","완벽해! 오늘은 네가 바다의 왕이야 👑"],
 done:["수고했어! 틀린 건 내가 기억해 둘게","좋아, 한 레슨 끝! 내일도 같이 하자 🐬"],
 fail:["하트가 바닥났어… 오답 복습으로 충전하자!","괜찮아, 틀린 문제가 제일 많이 남는 거야"],
 league:["이번 주 1등 노려 보자 🏆","친구들보다 한 레슨만 더!"]};
/* ---- 유틸 ---- */
function $(h){var d=document.createElement("div");d.innerHTML=h;return d.firstElementChild;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function norm(s){return String(s||"").replace(/[\s·ㆍ・.,\-()'"“”‘’~!?]/g,"").toLowerCase();}
function toast(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("on");setTimeout(function(){t.classList.remove("on");},1800);}
var app=document.getElementById("app"),TAB="home",L=null;
window.onBack=function(){if(L){quit();return true;}if(TAB!=="home"){TAB="home";home();return true;}return false;};
function course(){for(var i=0;i<COURSES.length;i++)if(COURSES[i].id===S.course)return COURSES[i];return COURSES[0];}
/* ---- 공통 틀 ---- */
function topbar(){var on=S.last===today();
 return '<div class="top'+(infOn()?' busy':'')+'"><button class="cchip" id="cc"><span class="cci">'+course().ic+'</span><span class="ccn">'+esc(String(course().name).replace(/\s*(기말|중간)(고사)?(\s*범위)?$/,""))+'</span><span class="ccv">▾</span></button><span class="st"><button class="stb pill'+(on?" lit":"")+'" id="stk">'+icon("flame","ti"+(on?"":" off"))+'<b>'+S.streak+'</b>'+(S.freeze?'<span class="fzb">'+icon("freeze","ti")+(S.freeze>1?'<i>2</i>':'')+'</span>':'')+'</button>'+'<button class="stb pill" data-shop="1">'+icon("gem","ti")+rollB("g",S.gems)+'</button><button class="stb pill hp" data-shop="1">'+icon(infOn()?"infinity":"heart","ti")+(infOn()?"":'<b>'+S.hearts+'</b>')+'</button>'+homeBar()+'</span></div>';}
function nav(){var T=[["home","home","홈"],["learn","em/books","학습"],["social","em/people","소셜"],["event","em/b_ex90","퀘스트"],["me","me","프로필"],["set","gear","설정"]];if(evState()!=="none")T[3][1]="em/snow";
 return '<div class="nav">'+T.map(function(t){var ic=t[0]==="me"&&loggedIn()&&S.acc.avatar?'<img class="ico ni navav" src="'+esc(S.acc.avatar)+'">':icon(t[1],"ni");return '<button data-t="'+t[0]+'" class="'+(TAB===t[0]||(t[0]==="social"&&(TAB==="league"||TAB==="friends"))?"on":"")+'">'+ic+'<span>'+t[2]+'</span></button>';}).join("")+'</div>';}
function mount(h){L=null;app.innerHTML="";setTimeout(function(){tabTut(TAB);},0);var el=$('<div class="page">'+h+nav()+'</div>');setTimeout(function(){var k=el.querySelector("#stk");if(k)k.onclick=streakSheet;},0);app.appendChild(el);
 el.querySelectorAll(".nav button").forEach(function(b){b.onclick=function(){var t=b.getAttribute("data-t");if(t==="shop"){shop();return;}if(t==="event")EVSUB="hub";TAB=t;if(TAB==="social")TAB=SOC;var go=({home:home,learn:learn,league:league,friends:friendsTab,event:eventTab,set:settings,me:myProfile})[TAB];tabGo(function(){go();tabRefresh();});};});
 var nfb=el.querySelector("#nfb");if(nfb)nfb.onclick=function(){nfSheet();};var rfb=el.querySelector("#rfb");if(rfb)rfb.onclick=function(){manualRefresh(rfb);};var cc=el.querySelector("#cc");if(cc)cc.onclick=pickCourse;el.querySelectorAll("[data-shop]").forEach(function(b){b.onclick=function(){shop();};});return el;}
/* ---- 학습 경로 (단계별) ---- */
function hsh(t){var h=2166136261;t=String(t);for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
var UITM={};function unitItems(uid){var c=UITM[uid];if(c&&c.n===BANK.length)return c.v.slice();var v=unitItems0(uid);UITM[uid]={n:BANK.length,v:v};return v.slice();}
function unitItems0(uid){if((unitOf(uid)||{}).is2)scFill(uid);return BANK.filter(function(x){return x.u===uid&&!x.big;}).sort(function(a,b){return (a.sec||0)-(b.sec||0)||hsh(a.id)-hsh(b.id);});} /* sec = 통합사회 소단원 순서(bank.js SECR) — 레슨이 교과서 흐름대로, 같은 소단원 안은 섞어서 */
/* 최근에 본 문제는 덜, 적게 본 문제·약한 문제는 더 */
function noteSeen(id){if(!S.recent)S.recent=[];var i=S.recent.indexOf(id);if(i>=0)S.recent.splice(i,1);S.recent.push(id);if(S.recent.length>60)S.recent.shift();}
/* 2.10 개념 커버리지: 문제 풀이 커져도 모든 개념(그 과목 이름 쓰기 정답)이 한 번씩은 나오게.
   qcOf(x) = 문제가 '묻는' 개념(문제·정답·짝·순서·보기 문장, 오답 보기·해설 제외), cvCovered() = 이미 본 문제로 다뤄진 개념.
   pickFresh는 기존 점수(덜 본 것·최근 안 본 것·틀린 것 우선)에 '아직 안 나온 개념 수'만큼 가산해 하나씩 고름(고를 때마다 갱신). */
var CVC=null,CVV=0;
function qcOf(x){if(x._qc)return x._qc;var cid=UNIT_OF[x.u];if(!cid||typeof cxQT!=="function"||!CXK||!CXK[cid]){x._qc=[];return x._qc;}
 /* 2.15.1.t9 문제가 다루는 개념 = 핵심 태그 + 짝·순서·분류·보기 문장 항목(오답 보기·오답 카드 제외) */
 var T=cxQT(x),g=cxReg(cid),s={};T.core.forEach(function(k){s[k]=1;});Object.keys(T.items).forEach(function(f){if(f==="o"||f==="so"||f==="more")return;T.items[f].forEach(function(ks){ks.forEach(function(k){s[k]=1;});});});
 x._qc=Object.keys(s).filter(function(k){return g.R[k];}).map(function(k){return cid+"|"+g.R[k].n;});return x._qc;}
function cvCovered(){var v=CVV+":"+Object.keys(S.items||{}).length;if(CVC&&CVC.v===v)return CVC.m;var m={};BANK.forEach(function(x){var r=S.items[x.id];if(r&&r.seen>0)qcOf(x).forEach(function(k){m[k]=1;});});CVC={v:v,m:m};return m;}
function cvLeft(cid){var m=cvCovered(),E=cxEset(cxAct(cid));return cxList(cid).filter(function(c){return !c.own&&!m[cid+"|"+c.n]&&!E[c.k];}).length;}
function pickFresh(pool,n,exclude){exclude=exclude||{};var rc=S.recent||[],L2=rc.length;
 var sc=pool.filter(function(x){return !exclude[x.id];}).map(function(x){var r=S.items[x.id]||{seen:0,b:0,w:0},ri=rc.indexOf(x.id);
  var v=(r.seen?2:0)+Math.min(r.seen||0,6)*0.6+(ri>=0?3+3*(ri/Math.max(1,L2)):0)+Math.random()*1.6-((r.w>0&&r.b<2)?1.2:0)-(dueNow(x.id)&&r.seen?0.8:0);return {x:x,s:v};});
 var cov=Object.assign({},cvCovered()),out=[];
 function nw(x){var c=0;qcOf(x).forEach(function(k){if(!cov[k]){var j=k.indexOf("|");if(!cxOn(k.slice(0,j),k.slice(j+1)))c++;}});return c;}
 while(out.length<n&&sc.length){var bi=0,bv=1e9;for(var i=0;i<sc.length;i++){var v=sc[i].s-Math.min(nw(sc[i].x),3)*1.5;if(v<bv){bv=v;bi=i;}}
  var o=sc.splice(bi,1)[0];out.push(o.x);qcOf(o.x).forEach(function(k){cov[k]=1;});}
 return out;}
function advMapIdx(key,i){var p=buildPath(key),k=p.filter(function(n){return n.t==="lesson";}).length;if(!k)return i;var mid=k>=2?Math.ceil(k/2):-1;if(i>=k)return i+(mid>=0?2:1);return i+(mid>=0&&i>=mid?1:0);}
function migPath(path){if(!path)return path;Object.keys(path).forEach(function(key){if(!isAdv(key)||isCg(key))return;var c=+path[key]||0;if(c>0)path[key]=advMapIdx(key,c-1)+1;});return path;}

/* 2.10.1 섹션 재구성 이전: 예전 06~15 단원 진도를 옮겨 간 문제 비율대로 새 파트(p1~p5)에 반영 (여러 번 돌려도 최댓값만) */
var SECW=null;function secW(){if(SECW)return SECW;SECW={};if(typeof REU==="undefined")return SECW;Object.keys(REU).forEach(function(k){var o=k.slice(0,k.indexOf("|")),p=REU[k];if(!/^p/.test(p))return;if(!SECW[p])SECW[p]={};SECW[p][o]=(SECW[p][o]||0)+1;});return SECW;}
function oldLen(key){var f=LKF[key];if(!f)return 0;var k=f[0];if(isCg(key))return k;if(isAdv(key))return k+(k>=2?1:0)+2;return k+Math.floor((k-1)/2)+2;}
function migSec(){if(!S.path)return;var W=secW(),ch=false;Object.keys(W).forEach(function(p){["","+","!","c:"].forEach(function(sf){var nk=sf==="c:"?"c:"+p:p+sf,tot=0,acc=0;
  Object.keys(W[p]).forEach(function(o){var ok=sf==="c:"?"c:"+o:o+sf,L0=oldLen(ok),w=W[p][o];tot+=w;if(L0&&S.path[ok])acc+=w*Math.min(1,S.path[ok]/L0);});
  if(!tot||!acc)return;var nl=buildPath(nk).length,nd=Math.floor(acc/tot*nl+1e-9);if(nd>(S.path[nk]||0)){S.path[nk]=nd;ch=true;}});
  if(!S.secv&&S.oor&&Object.keys(W[p]).every(function(o){return S.oor[o];})){S.oor[p]=1;ch=true;}});
 if(!S.secv){S.secv=1;ch=true;}if(ch)save();}
/* 2.17.2.t3 섹션 1 새 과정: 예전 17(만주 무장 투쟁)·18(관내·광복군)·19(건국 준비) 진도 → 새 파트 h15·h17 (최댓값만, 피니 도감은 그대로) */
var HKMW={h15:{"17":2,"18":1},h17:{"18":1,"19":2},h21:{"01":1,"02":1,"02b":1,"03":1},h22:{"03":1,"04":2},h23:{"05":1},h24:{p1:1},h25:{p2:1,p3:1},h26:{p4:1},h27:{p2:1,p3:1},h31:{p5:1},h34:{p5:1}};
function hkMig(){if(!S.path||!unitOf("h15"))return;var ch=false;Object.keys(HKMW).forEach(function(p){["","+","!","c:"].forEach(function(sf){var nk=sf==="c:"?"c:"+p:p+sf,tot=0,acc=0;
  Object.keys(HKMW[p]).forEach(function(o){var ok=sf==="c:"?"c:"+o:o+sf,L0=oldLen(ok),w=HKMW[p][o];tot+=w;if(L0&&S.path[ok])acc+=w*Math.min(1,S.path[ok]/L0);});
  if(!tot||!acc)return;var nl=buildPath(nk).length,nd=Math.floor(acc/tot*nl+1e-9);if(nd>(S.path[nk]||0)){S.path[nk]=nd;ch=true;}});});
 if(!S.hkm1){S.hkm1=1;["17","18","19"].forEach(function(o){if(S.oor&&S.oor[o]){S.oor[o==="17"?"h15":"h17"]=1;}});ch=true;}
 if(!S.hkm2){S.hkm2=1;var OM={"01":"h21","02":"h21","02b":"h21","03":"h22","04":"h22","05":"h23",p1:"h24",p2:"h25",p3:"h25",p4:"h26"};Object.keys(OM).forEach(function(o){if(S.oor&&S.oor[o])S.oor[OM[o]]=1;});ch=true;}
 if(!S.hkm3){S.hkm3=1;if(S.oor&&S.oor.p5){["h31","h32","h33","h34","h35"].forEach(function(u){S.oor[u]=1;});}ch=true;}if(ch)save();}
function migPV(){if(S.pv===2)return;try{migPath(S.path);if(S.lastN&&isAdv(S.lastN.key)&&!isCg(S.lastN.key))S.lastN.i=advMapIdx(S.lastN.key,S.lastN.i);if(S.skipL){var n={};Object.keys(S.skipL).forEach(function(k){var j=k.lastIndexOf("#"),key=k.slice(0,j),i=+k.slice(j+1);n[isAdv(key)&&!isCg(key)?key+"#"+advMapIdx(key,i):k]=S.skipL[k];});S.skipL=n;}}catch(e){}S.pv=2;save();}
function isAdv(key){var c=String(key).slice(-1);return c==="+"||c==="!";}
function isX(key){return String(key).slice(-1)==="!";}
function baseId(key){key=String(key);if(key.indexOf("c:")===0||key.indexOf("b:")===0)key=key.slice(2);return isAdv(key)?key.slice(0,-1):key;}
/* ===== 2.9 단원별 개념학습(맨 앞): 이름 쓰기 문제의 뜻→용어를 '보고 고르기'부터 익히게 자동 생성 ===== */
function inRange(uid){return !(S.oor&&S.oor[uid]);}
function setRange(uid,on){if(!S.oor)S.oor={};if(on)delete S.oor[uid];else S.oor[uid]=1;save();syncUp();}
/* ===== 2.10 개념 단위 범위 제외: 문제 풀다 '범위 밖 개념'을 고르면 그 개념이 들어간 문제는 어디서도 안 나옴 =====
   S.oorC["과목|개념"] = 시각*2+(1=제외,0=복구) → 기기 간 병합은 최댓값(마지막 조작이 이김) */
function cxNorm(s){return String(s||"").toLowerCase().replace(/[\s·ㆍ.\-'"‘’“”()\[\]「」『』,]/g,"");}
var CXC={},CXV=0;
/* 인물: PPL(bank.js) + '인물은?·누구·대통령은?' 고르기 문제의 보기 이름(전부 사람 이름 모양일 때). [이름, 찾을 말들, 처음 나온 단원] */
var CXP={};function cxPeople(cid){if(CXP[cid])return CXP[cid];var m={},L=[],man=(typeof PPL!=="undefined"&&PPL[cid])||[];
 man.forEach(function(p){m[p[0]]=1;L.push([p[0],p[1]||[p[0]]]);});
 var nm=/^([가-힣]{2,4}|[가-힣]{1,5}( [가-힣]{1,5}){1,2})$/,pq=/인물은\?|인물로|사람은\?|누구|사상가는\?|학자는\?|대통령은\?|대통령으로|지도자는\?|총리는\?/;
 BANK.forEach(function(x){if(UNIT_OF[x.u]!==cid||isIntro(x.u)||x.t!=="mcq"||!x.o||!pq.test(x.q))return;if(!x.o.every(function(o){return nm.test(String(o).trim());}))return;
  x.o.forEach(function(o){o=String(o).trim();if(/(장관|의장|대통령|총리|위원장|위원|시장|의원|청장|부|청|처)$/.test(o)||man.some(function(p){return o!==p[0]&&(o.slice(-p[0].length-1)===" "+p[0]);}))return;if(!m[o]){m[o]=1;L.push([o,o.length<=2&&!/ /.test(o)?["="+o,o+"은",o+"는",o+"이",o+"가",o+"의",o+"을",o+"를",o+"와",o+"과"]:[o]]);}});});
 L.forEach(function(p){var ks=p[1].map(function(k){return k[0]==="="?"":cxNorm(k);}).filter(function(k){return k.length>=2;});var hit=null;for(var i=0;i<BANK.length&&!hit;i++){var x=BANK[i];if(UNIT_OF[x.u]!==cid||isIntro(x.u))continue;var t=cxTxt([x.q,x.o||"",x.a]);if(ks.some(function(k){return t.indexOf(k)>=0;})||(x.o||[]).some(function(o){return String(o).trim()===p[0];}))hit=x.u;}p[2]=hit||"";});
 CXP[cid]=L;return L;}
function cxOwnN(cid){var o=S.oorC||{},n=0;for(var k in o)if(k.indexOf(cid+"|")===0)n++;return n;}
/* 2.15.1 문제가 묻는 말 뽑기 */
var CXSUF=/(?:법|조약|선언|회의|운동|사건|정책|제도|협정|협약|헌법|개헌|위원회|기구|전투|항쟁|계획|체제|조치|협의회|연맹|동맹|공동체|보고서|원칙|성명|합의서|주의|혁명|정부|정당|군|단|청|공단|지구|지수|효과|비용)$/;
function cxStrip(w){return String(w||"").replace(/[.,!?。…」』)"']+$/,"").replace(/(이었다|였다|이다|이고|이며|이라|이란|라고|에서|으로|에게|까지|부터|와|과|은|는|이|가|을|를|의|에|로|도|만)$/,"");}
function cxWc(w){if(!w||w!==cxStrip(w)&&!/^[가-힣A-Za-z0-9·]+$/.test(cxStrip(w)))return false;if(w!==cxStrip(w))return false;if(/(하는|한다|하여|해야|하게|하고|되는|된다|되어|했던|하던|에|의|을|를|는|은)$/.test(w))return false;if(/한$/.test(w)&&!/(제한|권한|대한|무한|기한|극한|유한)$/.test(w))return false;if(/된$/.test(w))return false;return !/^(것|수|등|및|더|또|매우|가장|모든|여러|각|이|그|저|새|한|두|세)$/.test(w);}
function cxShort(o){o=String(o==null?"":o).trim();if(!(o.length>=2&&o.length<=16&&!/[다요까]\.?$|\?|[,;:]|→/.test(o)))return false;var ws=o.split(/\s+/);return ws.length<=4&&ws.every(function(w){return cxWc(w.replace(/[()]/g,""))||/^\(.*\)$/.test(w);});}
function cxFill(q,a){if(typeof q!=="string"||typeof a!=="string"||q.indexOf("___")<0)return a;var i=q.indexOf("___"),pre=q.slice(0,i),post=q.slice(i+3),lc=pre.slice(-1),rc=post.charAt(0);
 var w=a+(/[가-힣A-Za-z0-9]/.test(rc)?(post.match(/^[가-힣A-Za-z0-9·]+/)||[""])[0]:"");var glued=/[가-힣A-Za-z0-9]/.test(lc)||/[가-힣A-Za-z0-9]/.test(rc);
 if(/[가-힣A-Za-z0-9]/.test(lc))w=(pre.match(/[가-힣A-Za-z0-9·]+$/)||[""])[0]+w;w=cxStrip(w);
 if(glued&&a.length<=3){var pw=(pre.replace(/[가-힣A-Za-z0-9·]+$/,"").match(/([가-힣A-Za-z0-9·]+)\s+$/)||[])[1];if(pw&&pw.length<=4)w=pw+" "+w;}return w;}
function cxNames(t){var r=[];String(t||"").replace(/\([^)]*\)/g," ").split(/[,\/]|\s(?:및|또는)\s|(?:과|와)\s/).forEach(function(seg){var raw=seg.trim().split(/\s+/);for(var i=0;i<raw.length;i++){var last=cxStrip(raw[i]);if(!CXSUF.test(last)||last.length<2)continue;var j=i;while(j>0&&i-j<2&&cxWc(raw[j-1]))j--;var n=raw.slice(j,i).concat([last]).join(" ");if(n.length>=3&&n.length<=18)r.push(n);if(j<i&&last.length>=3)r.push(last);}});return r;}
function cxAsk(x){var r=[],t=x.t,add=function(v){v=String(v==null?"":v).replace(/\s*\([^)]*\)\s*$/,"").trim();if(cxShort(v))r.push(v);r.push.apply(r,cxNames(v));};
 if((t==="fill"||t==="type"||t==="cloze")&&typeof x.a==="string"){var f=cxFill(x.q,x.a);add(f);if(f!==x.a&&x.a.length>3)add(x.a);(t!=="cloze"?(x.alt||[]):[]).forEach(function(a){if(a.length>3&&a.length<=16)r.push(a);});}
 else if(t==="mcq"&&x.o&&typeof x.a==="number"&&!/않은|아닌|틀린|옳지|거리가|관계없|해당하지/.test(x.q))add(x.o[x.a]);
 else if(t==="match"&&x.pairs)x.pairs.forEach(function(p){add(p[0]);if(cxShort(p[1]))add(p[1]);});
 else if(t==="spot"&&x.fix)add(cxStrip(x.fix));
 else if(t==="tl"&&x.tg)add(x.tg);
 else if(t==="slot"){var sx=[];(function walk(v){if(typeof v==="string")sx.push(v);else if(v&&typeof v==="object")Object.keys(v).forEach(function(k){walk(v[k]);});})([x.n,x.r,x.s,x.q]);sx.join("\n").replace(/\[\[([^\]\[]+)\]\]/g,function(_,a){add(a);return _;});}
 return r.map(function(v){return v.replace(/^[\s\-−→"'“‘]+|[\s\-−→"'”’]+$/g,"");}).filter(function(v,i,a){return a.indexOf(v)===i&&v.length>=2&&!/\([가-라]\)|→|\[\[|"|(^|\s)[A-E](국|\s|$)|^[갑을병정]국|^(이|그|저)\s/.test(v)&&(!/^\d/.test(v)||/^\d+[·.]\d+\s?[가-힣]|^\d+차\s?[가-힣]/.test(v));});}
/* ===== 2.15.1.t9 범위 밖 개념 다시 만들기(희성: 같은 말이 여러 꼴로 흩어져 안 빠지거나 엉뚱하게 빠짐 → 문제마다 개념 태그) =====
   개념 사전 cxReg(cid): 대표 이름 + 다른 표기. 출처 = cxk.js(CXK: 직접 정리한 묶음 c·합치지 말 표기 xa·버릴 말 x·질문에서 뽑은 이름 ask)
     + 이름 쓰기·직접 쓰기 답(빈칸이 이름 한가운데 있는 조각 문제는 제외, 답 허용 alt = 다른 표기) + 카드 개념 + 인물 + 직접 추가한 낱말.
     다른 표기가 다른 개념의 대표 이름과 같으면 한 개념으로 합침(xa에 적은 건 안 합침).
   태그 cxTag(cid, 글): 어절로 나눠 '표기(+조사)'로 끝나는 이름만, 겹치면 가장 긴 이름만 → '국회'를 빼도 '국회의원'·'제헌 국회'는 안 걸리고, '반민특위'·'건준'처럼 다른 표기로 써도 걸림.
   문제 태그 cxQT(x): 핵심(문제·정답·사료·자료) / 항목(오답 보기·짝·순서·분류 항목·보기 문장·표 행·지도 노드·오답 카드). CXK[cid].qk[id]로 문제별 보정.
   판정 cxFix: 핵심에 뺀 개념 → 문제 제외(2) / 항목에만 → 그 항목만 바꾸거나 빼기(1) / 없음(0). */
function ckClean(s){return String(s==null?"":s).replace(/\([^)]*\)/g,"").replace(/^[\s\-–−→"'“‘「『]+|[\s\-–−→"'”’」』.,]+$/g,"").replace(/\s+/g," ").trim();}
function ckGood(n,per){var k=cxNorm(n);if(k.length<(per?1:2)||/^[\d년월일~%·]+$/.test(k))return false;if(!/^\d/.test(n))return true;return /^\d+[·.]\d+\s?[가-힣]/.test(n)||/^\d+[가-힣]+\s[가-힣]/.test(n)||/^\d+(차|선)\s?[가-힣]/.test(n);}
var CKPART=/(으로서의|으로써의|에서부터|에게서|으로부터|로부터|에서는|에서도|에서의|으로서|으로써|으로는|으로도|으로의|에게는|에게도|이라는|이라고|이라며|이었다|이었고|이었던|이라|이란|이며|이고|이나|이다|이자|이요|였다|였고|였던|라는|라고|라며|에는|에도|에의|와의|과의|와는|과는|와도|과도|까지|부터|처럼|보다|마저|조차|에서|에게|한테|으로|로서|로써|로는|로도|로의|은|는|이|가|을|를|의|에|와|과|도|만|로|나|란|들|인|임|께|요)$/;
function ckIsPart(w){var s=w,g=0;while(s&&g++<4){var m=s.match(CKPART);if(!m)return false;s=s.slice(0,s.length-m[0].length);}return !s;}
function ckLast(w){var r=[w],s=w,g=0;while(g++<3){var m=s.match(CKPART);if(!m||m[0].length>=s.length)break;s=s.slice(0,s.length-m[0].length);r.push(s);}return r;}
function ckSplit(t){return String(t||"").replace(/___/g," ___ ").split(/[\s,;:!?()\[\]{}"'“”‘’「」『』<>《》〈〉→←↔~…\/|=+*#·ㆍ]+|(?:[\-–—](?=\D))/).map(function(w){return w.replace(/^[.\-–—]+|[.\-–—]+$/g,"");}).filter(function(w){return w;});}
/* 빈칸이 이름 한가운데 있나('___ 회담', '환경 ___법', '국가 보위 ___ 위원회') → 답은 이름 조각이라 개념으로 안 씀 */
var CKNOTN=/^(등|및|때문|이후|이전|당시|직후|직전|뒤|후|전|중|때|사이|시기|무렵|아래|위|하|결과|대신|같은|모두|각각|함께|이|그|저|것|수|또는|그리고|등등|만|뿐)$/;
function ckFrag(q,a){var i=q.indexOf("___"),pre=q.slice(0,i),post=q.slice(i+3);
 var gw=(post.match(/^[가-힣A-Za-z0-9·]+/)||[""])[0];if(gw&&!ckIsPart(gw))return true;
 if(/[가-힣A-Za-z0-9]$/.test(pre))return true;
 if(!gw){var nw=(post.match(/^\s+([가-힣A-Za-z0-9·]+)/)||[])[1];if(nw){var s=ckLast(nw).pop();if(s&&cxWc(s)&&!CKNOTN.test(s)&&!/\d/.test(s))return true;}}
 var pw=(pre.match(/([가-힣A-Za-z0-9·]+)\s+$/)||[])[1];if(pw&&cxWc(pw)&&!CKPART.test(pw)&&!/\d/.test(pw)&&!CKNOTN.test(pw))return true;
 return false;}
function ckPerOK(n,K){return !/(성|원칙|권|주의|론|설|제|법|세|금|정의|사회)$/.test(n)&&(K.np||[]).indexOf(n)<0;}
var CXR={};
function cxReg(cid){var on=cxOwnN(cid);if(CXR[cid]&&CXR[cid].on===on)return CXR[cid];
 var K=(typeof CXK!=="undefined"&&CXK[cid])||{},XA={},JX={},C={};
 Object.keys(K.xa||{}).forEach(function(n){XA[cxNorm(n)]=(K.xa[n]||[]).map(cxNorm);});(K.x||[]).forEach(function(n){JX[cxNorm(n)]=1;});
 function add(n,als,tag,m){n=ckClean(n);m=m||{};if(!ckGood(n,m.per))return null;var k=cxNorm(n);if(JX[k])return null;
  var c=C[k];if(!c)c=C[k]={n:n,q:"",u:"",per:0,card:0,ask:0,own:0,cur:0,al:{},w:0};c.w++;if(m.per)c.per=1;if(m.card)c.card=1;if(m.ask)c.ask=1;if(m.own)c.own=1;if(m.cur)c.cur=1;if(!c.q&&m.q)c.q=m.q;if(!c.u&&m.u)c.u=m.u;
  var nws=n.split(" ");(als||[]).forEach(function(a){a=ckClean(String(a).replace(/^=/,""));var z=cxNorm(a);
   if(z.length<(m.per?1:2)||z===k||/^[\d년월일~%·]+$/.test(z)||JX[z]||(XA[k]||[]).indexOf(z)>=0)return;
   if(!m.cur&&nws.length>1&&a.split(" ").length===1&&nws.indexOf(a)>0)return; /* '여성 할당제'의 '할당제' 같은 끝말만(직접 정리한 묶음 c는 그대로) */
   if(z.indexOf(k)===0&&ckIsPart(z.slice(k.length)))return; /* '김구는' 같은 이름+조사 */
   c.al[z]=a;});return c;}
 (K.c||[]).forEach(function(r){add(r[0],r.slice(1),"c",{cur:1});});
 /* 2.16.0 문제별 키워드(qkw.js)로 새로 생긴 개념 */
 if(typeof QKWC!=="undefined"&&QKWC[cid])QKWC[cid].forEach(function(r){add(r[0],r.slice(3),"c",{cur:1,q:r[1]||"",u:r[2]||""});});
 BANK.forEach(function(x){if(UNIT_OF[x.u]!==cid||isIntro(x.u)||x.fam)return;if((x.t==="fill"||x.t==="type")&&typeof x.a==="string"){if(typeof x.q==="string"&&x.q.indexOf("___")>=0&&ckFrag(x.q,x.a))return;add(x.a,x.alt||[],x.t,{q:x.q,u:x.u});}});
 if(cid==="hk"||cid==="ss"){var GN=cid==="ss"?((typeof CKS!=="undefined"&&CKS.gen)||{}):CGGEN;COURSES.forEach(function(co){if(co.id!==cid)return;co.units.forEach(function(u){if(u.ov||isIntro(u.id))return;cgTerms(u.id).forEach(function(t){var n=cgBase(t.a);if(!GN[n])add(n,[],"card",{q:t.q,u:u.id,card:1});});});});}
 if((cid==="sc"&&typeof SC2!=="undefined")||(cid==="hk"&&typeof HK2!=="undefined")){var EG=cid==="sc"?SC2:HK2,PU={};COURSES.forEach(function(co){if(co.id===cid)co.units.forEach(function(u){if(u.is2)PU[scPart(u.id)]=PU[scPart(u.id)]||u.id;});});Object.keys(EG.CI).forEach(function(id){var c=EG.CI[id];add(c.n,c.al||[],"card",{q:c.d,u:PU[c.p]||"",card:1,cur:1});});}
 cxPeople(cid).forEach(function(p){var ok=ckPerOK(p[0],K);add(p[0],p[1],"per",{q:ok?"인물":"",u:p[2],per:ok?1:0});});
 (K.ask||[]).forEach(function(r){add(r[0],[],"ask",{q:r[1]||"",u:r[2]||"",ask:1});});
 /* 직접 추가한 낱말·예전 목록에서 고른 조각('보전법' 같은): 어떤 개념 이름의 앞이나 뒤 조각이고 그런 개념이 하나뿐이면 그 개념의 표기로, 아니면 따로 개념 */
 Object.keys(S.oorC||{}).forEach(function(k){if(k.indexOf(cid+"|")!==0)return;var n=k.slice(cid.length+1);if(n.charAt(0)==="#")return;var z=cxNorm(n);if(z.length<2||C[z])return;for(var r in C)if(C[r].al[z])return;
  var host=Object.keys(C).filter(function(r){var c=C[r];return [r].concat(Object.keys(c.al)).some(function(s){return s!==z&&s.length>z.length&&(s.slice(-z.length)===z||s.indexOf(z)===0);});});
  if(host.length===1){C[host[0]].al[z]=n;return;}add(n,[],"own",{q:"직접 추가한 낱말",own:1});});
 /* 합치기 */
 var P={};function f(k){while(P[k]!==k)k=P[k];return k;}Object.keys(C).forEach(function(k){P[k]=k;});
 Object.keys(C).forEach(function(k){Object.keys(C[k].al).forEach(function(z){if(C[z]&&(XA[z]||[]).indexOf(k)<0){var a=f(k),b=f(z);if(a!==b)P[b]=a;}});});
 var G={};Object.keys(C).forEach(function(k){var r=f(k);(G[r]=G[r]||[]).push(k);});
 var R={},SF={},L=[];Object.keys(G).forEach(function(r){var ks=G[r].sort(function(a,b){var A=C[a],B=C[b];return (B.cur-A.cur)||(B.card-A.card)||(B.per-A.per)||(B.w-A.w)||(B.n.length-A.n.length)||(a<b?-1:1);});
  var m=C[ks[0]],e={n:m.n,a:m.n,q:m.q,u:m.u,per:0,card:0,ask:1,own:0,sf:{}};
  ks.forEach(function(k){var c=C[k];e.sf[k]=c.n;Object.keys(c.al).forEach(function(z){e.sf[z]=c.al[z];});if(c.per)e.per=1;if(c.card)e.card=1;if(!c.ask)e.ask=0;if(c.own)e.own=1;if(!e.q)e.q=c.q;if(!e.u)e.u=c.u;});
  e.k=cxNorm(e.n);e.ks=Object.keys(e.sf);R[e.k]=e;L.push(e);});
 L.forEach(function(e){e.ks.forEach(function(z){(SF[z]=SF[z]||[]).indexOf(e.k)<0&&SF[z].push(e.k);});});
 /* 2.16.0 관련어(qkw.js QKWREL): 이 말이 나오면 그 개념 태그(표기 목록엔 안 보임) */
 if(typeof QKWREL!=="undefined"&&QKWREL[cid])Object.keys(QKWREL[cid]).forEach(function(n){var k=cxNorm(ckClean(n)),ks=R[k]?[k]:(SF[k]||[]);if(!ks.length)return;QKWREL[cid][n].forEach(function(w){var z=cxNorm(w);if(z.length<2)return;var l=SF[z]=SF[z]||[];ks.forEach(function(kk){if(l.indexOf(kk)<0)l.push(kk);});});});
 L.sort(function(a,b){return a.n<b.n?-1:1;});
 CXR[cid]={on:on,R:R,SF:SF,L:L,TC:{},CNT:null,v:(CXR[cid]?CXR[cid].v:0)+1};return CXR[cid];}
function cxList(cid){return cxReg(cid).L;}
/* 카드 빈칸(OX→문장 완성) 낱말 후보: 2.15.1.t8까지의 개념 목록 그대로(빈칸 모양이 바뀌지 않게) — 범위 밖 판정에는 안 씀 */
function clzList(cid){if(CXC[cid])return CXC[cid];var m={};
 BANK.forEach(function(x){if(UNIT_OF[x.u]!==cid||isIntro(x.u)||x.t!=="fill"||typeof x.a!=="string")return;var n=x.a.trim(),k0=cxNorm(n);if(k0.length<2||/^[\d년월일~%]+$/.test(k0))return;
  if(!m[n])m[n]={n:n,k:{},q:x.q,u:x.u};m[n].k[k0]=1;(x.alt||[]).forEach(function(a){var k=cxNorm(a);if(k.length>=3||/^[a-z]{2,}$/.test(k))m[n].k[k]=1;});});
 cxPeople(cid).forEach(function(p){var n=p[0];if(!m[n])m[n]={n:n,k:{},q:"인물",u:p[2],per:1};else m[n].per=1;(p[1]||[n]).forEach(function(k){var z=k[0]==="="?"="+cxNorm(k.slice(1)):cxNorm(k);if(z.replace("=","").length>=1)m[n].k[z]=1;});});
 /* 2.14.2.t12 카드 있는 개념 전부(희성): 한국사·통합사회 개념학습 개념을 목록에 — 일반어(CGGEN·CKS.gen)·두 글자 미만 빼고 */
 if(cid==="hk"||cid==="ss"){var GN=cid==="ss"?((typeof CKS!=="undefined"&&CKS.gen)||{}):CGGEN;COURSES.forEach(function(c){if(c.id!==cid)return;c.units.forEach(function(u){if(u.ov||isIntro(u.id))return;cgTerms(u.id).forEach(function(t){var n=cgBase(t.a),k0=cxNorm(n);if(k0.length<2||GN[n]||/^[\d년월일~%·]+$/.test(k0))return;if(!m[n])m[n]={n:n,k:{},q:t.q,u:u.id,card:1};else m[n].card=1;m[n].k[k0]=1;});});});}
 /* 2.15.1 문제에서 묻는 말 전부(희성: 환경 보전법처럼 목록에 없던 것) — 빈칸·직접 쓰기 답(빈칸에 넣어 앞말까지 이어 붙임), 고르기 정답, 짝·틀린 곳·자리 찾기·문장 완성 답 + 답 문장 속 '…법·…조약' 같은 이름 */
 var NI={};Object.keys(m).forEach(function(n){Object.keys(m[n].k).forEach(function(k){if(k[0]!=="=")NI[k]=n;});});
 BANK.forEach(function(x){if(UNIT_OF[x.u]!==cid||isIntro(x.u)||x.fam)return;cxAsk(x).forEach(function(n){var k0=cxNorm(n);if(k0.length<2||/^[\d년월일~%·]+$/.test(k0)||NI[k0])return;NI[k0]=n;m[n]={n:n,k:{},q:x.q,u:x.u,ask:1};m[n].k[k0]=1;});});
 CXC[cid]=Object.keys(m).map(function(n){return {n:n,a:n,q:m[n].q,u:m[n].u,ks:Object.keys(m[n].k),per:m[n].per||0,own:m[n].own||0,card:m[n].card||0,ask:m[n].ask||0};}).sort(function(a,b){return a.n<b.n?-1:1;});return CXC[cid];}
/* 2.16.0: 이름 뒤에 붙은 말(발췌 개헌안·제헌 국회의원·좌익 측)도 그 이름으로 */
var CKCOMP=/(안|의원|측|계열|세력|정권|파)$/;function ckComp(cs){var r=cs.slice();cs.forEach(function(c){var m=c.match(CKCOMP);if(m&&c.length-m[0].length>=2){var b=c.slice(0,c.length-m[0].length);if(r.indexOf(b)<0)r.push(b);}});return r;}
/* 글 → 개념 키 목록(가장 긴 이름만) */
function cxTag(cid,t){var g=cxReg(cid);t=String(t==null?"":t);if(!t)return [];var c=g.TC[t];if(c)return c;var SF=g.SF,ws=ckSplit(t),hits=[];
 for(var i=0;i<ws.length;i++){var acc="";for(var j=i;j<ws.length&&j<i+7;j++){var cs=ckComp(ckLast(ws[j]));for(var q=0;q<cs.length;q++){var k=acc+cxNorm(cs[q]);if(k&&SF[k]){hits.push({i:i,j:j,len:k.length,ks:SF[k]});break;}}acc+=cxNorm(ws[j]);if(acc.length>40)break;}}
 hits.sort(function(a,b){return (b.j-b.i)-(a.j-a.i)||b.len-a.len;});var keep=[],out={};
 hits.forEach(function(h){if(keep.some(function(z){return z.i<=h.i&&h.j<=z.j&&(z.j-z.i>h.j-h.i||z.len>h.len);}))return;keep.push(h);h.ks.forEach(function(k){out[k]=1;});});
 return g.TC[t]=Object.keys(out);}
/* 문제 → 핵심 글·항목 */
var CKSKIP={e:1,id:1,_i:1,_cxv:1,_cxr:1,_cxq:1,hn:1,u:1,t:1,lv:1,sec:1,ou:1,ls:1,fid:1,fam:1,stp:1,spn:1,spnote:1,nw:1,big:1,g:1,flw:1,ovc:1,flq:1,sq:1,svg:1,mp:1,mq:1,map:1,tol:1,un:1,w:1,pos:1,c:1,rv:1,oh:1,gen:1,_qc:1,xa:1,alt:1,kind:1,sn:1,sl:1,d:1,lk:1,lh:1,dt:1,cg:1,lrn:1,pick:1,duel:1};
function ckStr(v){var r=[];(function walk(z){if(z==null||typeof z==="boolean")return;if(typeof z==="string"||typeof z==="number")r.push(String(z));else if(Array.isArray(z))z.forEach(walk);else if(typeof z==="object")Object.keys(z).forEach(function(k){walk(z[k]);});})(v);return r.join(" \n ");}
function ckRoles(x){var t=x.t,core=[],it={},base=ckStr([x.q,x.p,x.tb,x.src]),fq=typeof x.q==="string"&&x.q.indexOf("___")>=0&&(typeof x.a==="string"||typeof x.a==="number")?x.q.replace("___",String(x.a)):"";
 if(x.ck&&x.ck.length)core.push(x.ck.map(function(z){return cgBase(z);}).join(" , "));
 if((t==="mcq"||t==="cloze")&&x.o){var ai=t==="mcq"?x.a:x.o.indexOf(x.a);core.push(base,ai>=0?String(x.o[ai]):"",fq);it.o=x.o.map(function(o,k){return k===ai?null:String(o);});return {core:core,it:it,ai:ai};}
 if(t==="fill"||t==="type"||t==="calc"||t==="build"){core.push(base,ckStr(x.a),fq);return {core:core,it:it};}
 if(t==="ox"){core.push(base);return {core:core,it:it};}
 if(t==="spot"){core.push(base,ckStr(x.tk),ckStr(x.fix));return {core:core,it:it};}
 if(t==="tl"){core.push(base,ckStr(x.tg),ckStr(x.ev));return {core:core,it:it};}
 if(t==="bogi"&&x.st){core.push(base);it.st=x.st.map(String);if(x.more)it.more=x.more.map(function(m){return String(m[0]);});return {core:core,it:it};}
 if(t==="match"&&x.pairs){core.push(base);it.pairs=x.pairs.map(ckStr);return {core:core,it:it};}
 if(t==="order"&&x.it){core.push(base);it.it=x.it.map(ckStr);return {core:core,it:it};}
 if((t==="drag"||t==="sort")&&x.it){core.push(base,ckStr(x.cat));it.it=x.it.map(ckStr);return {core:core,it:it};}
 if(t==="slot"){if(x.kind==="tbl"&&x.r){core.push(base,ckStr(x.h));it.r=x.r.map(ckStr);}else if(x.kind==="map"&&x.n){core.push(base);it.n=x.n.map(function(n){return String(n[1]);});}else core.push(base,ckStr(x.s),ckStr(x.n),ckStr(x.r));
  if(x.o&&x.kind!=="sent")it.so=x.o.map(String);return {core:core,it:it};}
 var o={};Object.keys(x).forEach(function(k){if(!CKSKIP[k])o[k]=x[k];});core.push(ckStr(o));return {core:core,it:it};}
/* 문제 태그(캐시: 사전 버전·문제 글이 같으면 다시 안 셈) */
/* 사료·자료 글이 카드 사료 원문(CK.s·CKS.s)과 12자 이상 겹치면 그 개념을 핵심으로('이 법에 따라…'처럼 이름을 숨긴 사료 문제) */
var CXSRC=null;function cxSrcIdx(){if(CXSRC)return CXSRC;CXSRC={};[["hk",typeof CK!=="undefined"&&CK.s],["ss",typeof CKS!=="undefined"&&CKS.s]].forEach(function(p){var m=CXSRC[p[0]]={};if(!p[1])return;Object.keys(p[1]).forEach(function(k){var n=k.indexOf("|")>=0?k.split("|")[1]:k,t=cxNorm(String(p[1][k][0]||"").replace(/…/g,"")).replace(/[^가-힣a-z0-9]/g,"");for(var i=0;i+12<=t.length;i+=4)m[t.substr(i,12)]=n;});});return CXSRC;}
function cxSrcOf(cid,p){var m=cxSrcIdx()[cid];if(!m||!p)return [];var t=cxNorm(String(p)).replace(/[^가-힣a-z0-9]/g,""),out={};for(var i=0;i+12<=t.length;i++){var n=m[t.substr(i,12)];if(n)out[n]=1;}return Object.keys(out);}
function cxQT(x){var cid=UNIT_OF[x.u],g=cxReg(cid),c=x._cxq;if(c&&c.v===g.v&&c.cid===cid&&c.q===x.q&&c.o===x.o&&c.it===x.it&&c.st===x.st&&c.pairs===x.pairs&&c.n===x.n&&c.r===x.r)return c;
 var r=ckRoles(x),core={};r.core.forEach(function(s){cxTag(cid,s).forEach(function(k){core[k]=1;});});
 cxSrcOf(cid,[x.p,typeof x.src==="string"?x.src:"",typeof x.q==="string"&&x.q.length>40?x.q:""].join(" ")).forEach(function(n){var k=cxKeyOf(cid,n);if(k)core[k]=1;});
 /* 2.16.0: 문제별 키워드(qkw.js)가 있으면 그게 핵심 태그의 기준(자동 태그는 버림) — "*" = 핵심 없음(항목별로만 뺌) */
 var qw=(typeof QKW!=="undefined"&&QKW[cid])?QKW[cid][qkwId(x)]:null;if(qw!=null){core={};if(qw!=="*")String(qw).split(/\s*\|\s*/).forEach(function(n){var k=cxKeyOf(cid,n);if(k)core[k]=1;});
  /* 정답(고르기·빈칸 카드의 정답 보기, 쓰기 답)에 나오는 개념은 늘 핵심 — 반복 출제 변형으로 정답 문장이 바뀌어도 */
  var aa=(x.t==="mcq"&&x.o)?x.o[x.a]:((x.t==="cloze"||x.t==="fill"||x.t==="type")?x.a:null);if(typeof aa==="string")cxTag(cid,aa).forEach(function(k){core[k]=1;});
  /* 변형으로 문제 글이 바뀌었으면(OX 틀린 문장 등) 새로 들어온 개념도 핵심 */
  var b0=qkwBase(x);if(b0&&b0!==x&&typeof x.q==="string"&&x.q!==b0.q){var bt={};cxTag(cid,ckStr([b0.q,b0.o,b0.a,b0.p])).forEach(function(k){bt[k]=1;});cxTag(cid,x.q).forEach(function(k){if(!bt[k])core[k]=1;});}}
 var qk=qw!=null?null:((typeof CXK!=="undefined"&&CXK[cid]&&CXK[cid].qk)||{})[x.id];if(qk){(qk["+"]||[]).forEach(function(n){var k=cxKeyOf(cid,n);if(k)core[k]=1;});(qk["-"]||[]).forEach(function(n){delete core[cxKeyOf(cid,n)||cxNorm(n)];});}
 var it={};Object.keys(r.it).forEach(function(f){it[f]=r.it[f].map(function(s){return s==null?[]:cxTag(cid,s);});});
 /* 2.16.1.t24 통합과학2 생성 문제: 생성기가 단 핵심(kc)·보기별 개념(okw) 그대로 */
 if(x.sf&&x.kc){core={};x.kc.forEach(function(n){var k=cxKeyOf(cid,n);if(k)core[k]=1;});if(x.okw&&it.o)it.o=x.okw.map(function(l,i){var m={};(it.o[i]||[]).forEach(function(k){m[k]=1;});l.forEach(function(n){var k=cxKeyOf(cid,n);if(k)m[k]=1;});return Object.keys(m);});}
 c={v:g.v,cid:cid,q:x.q,o:x.o,it:x.it,st:x.st,pairs:x.pairs,n:x.n,r:x.r,core:Object.keys(core),items:it,ai:r.ai};try{Object.defineProperty(x,"_cxq",{value:c,writable:true,configurable:true,enumerable:false});}catch(e){}return c;}
/* 키워드 파일의 문제 열쇠: 문제 id('단원|문제 글')의 짧은 해시(파일 크기를 줄이려고). tools/qkw_build.py가 충돌을 검사 */
function qkwH(id){var h=2166136261;id=String(id);for(var i=0;i<id.length;i++){h^=id.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
var QKWB=null;function qkwBase(x){if(!QKWB){QKWB={};BANK.forEach(function(z){if(!QKWB[z.id])QKWB[z.id]=z;});}return QKWB[x.id]||null;}
function qkwId(x){return x._qh||(x._qh=qkwH(x.id));}
/* 이름 → 개념 키(대표 이름이나 다른 표기). 없으면 "" */
function cxKeyOf(cid,n){var g=cxReg(cid),z=cxNorm(ckClean(n)||n);if(g.R[z])return z;var s=g.SF[z];return s&&s.length?s[0]:"";}
function cxOn(cid,n){var v=(S.oorC||{})[cid+"|"+n];return !!v&&v%2===1;}
function cxSet(cid,n,on){if(!S.oorC)S.oorC={};S.oorC[cid+"|"+n]=Date.now()*2+(on?1:0);CXV++;SKIDC=null;save();syncUp();}
/* 켜진 범위 밖 개념: 저장된 이름(n, 되돌리기용) + 개념 키(k) + 대표 이름(cn) */
var CXAM={};function cxAct(cid){var o0=S.oorC||{},sg=CXV+"|"+Object.keys(o0).map(function(k){return o0[k]%2?k:"";}).join("\u0001"),m=CXAM[cid];if(m&&m.s===sg)return m.v;var v=cxAct0(cid);CXAM[cid]={s:sg,v:v};return v;}
function cxAct0(cid){var o=S.oorC||{},out=[],g=cxReg(cid);Object.keys(o).forEach(function(key){if(key.indexOf(cid+"|")!==0||o[key]%2!==1)return;var n=key.slice(cid.length+1);if(n.charAt(0)==="#")return;var k=cxKeyOf(cid,n);if(!k)return;var e=g.R[k];out.push({n:n,k:k,cn:e.n,a:e.n,q:e.q,u:e.u,per:e.per,card:e.card,own:e.own,ks:e.ks});});return out.sort(function(a,b){return a.n<b.n?-1:1;});}
function cxEset(act){var E={};act.forEach(function(c){E[c.k]=1;});return E;}
function cxCount(cid){var o=S.oorC;if(!o)return 0;var any=false;for(var k in o)if(o[k]%2===1&&k.indexOf(cid+"|")===0&&k.charAt(cid.length+1)!=="#"){any=true;break;}return any?cxAct(cid).length:0;}/* 2.14.2.t10: 뺀 개념이 없으면 목록을 만들지 않음 */
function cxTxt(v){return cxNorm(typeof v==="string"?v:"|"+JSON.stringify(v||"").replace(/","|":"|",|,"|\["|"\]|\{"|"\}|\[|\]/g,"|")+"|");}
/* 개념 말 k가 글 t에 있나(낱말 개수 셀 때·오답 카드 고를 때만): "=말"은 따로 떨어진 항목 전체가 그 말일 때만 */
function cxKm(t,k){if(k[0]!=="=")return t.indexOf(k)>=0;k=k.slice(1);return t===k||t.indexOf("|"+k+"|")>=0;}
function ckHit(ks,E){for(var i=0;i<ks.length;i++)if(E[ks[i]])return true;return false;}
function cxConcept(cid,o){var k=cxKeyOf(cid,o);if(!k)return null;var e=cxReg(cid).R[k];return e&&cxNorm(ckClean(o))===cxNorm(ckClean(o))&&e.ks.indexOf(cxNorm(ckClean(o)))>=0?e:null;}
/* 오답 보기 교체: 같은 종류(cgCat)·인물은 인물끼리, 가까운 단원 먼저, 문제에 나온 개념·뺀 개념 제외 */
function cxRepl(x,c,used,E){var cid=UNIT_OF[x.u],near={},T=cxQT(x),inq={},cat=cgCat(c);T.core.forEach(function(k){inq[k]=1;});Object.keys(T.items).forEach(function(f){T.items[f].forEach(function(ks){ks.forEach(function(k){inq[k]=1;});});});
 (typeof nearUnits==="function"?nearUnits(x.u,2):[x.u]).forEach(function(u){near[u]=1;});
 var pool=cxList(cid).filter(function(z){return z!==c&&!E[z.k]&&!inq[z.k]&&!used[cxNorm(z.n)]&&!z.own&&!ckHit(cxTag(cid,z.n),E)&&cgCat(z)===cat&&!z.per===!c.per;});
 var a=pool.filter(function(z){return near[z.u];});a=a.length?a:pool;return a.length?a[Math.floor(Math.random()*a.length)].n:null;}
var CXNEG=/않은|아닌|틀린|옳지|거리가|관계없|해당하지|없는/;
function cxFix(x,dry){var cid=UNIT_OF[x.u];if(!cid)return {r:0};var act=cxAct(cid);if(!act.length)return {r:0};var E=cxEset(act),T=cxQT(x),t=x.t,I=T.items;
 if(ckHit(T.core,E))return {r:2};
 var bad={},any=false;Object.keys(I).forEach(function(f){bad[f]=I[f].map(function(ks){var h=ckHit(ks,E);if(h)any=true;return h;});});if(!any)return {r:0};
 function keep(f,arr){return arr.filter(function(v,k){return !bad[f][k];});}
 if((t==="mcq"||t==="cloze")&&x.o){var ai=T.ai;if(ai<0)return {r:2};
  if(CXNEG.test(String(x.q))){var ko=x.o.map(function(o,k){return k;}).filter(function(k){return k===ai||!bad.o[k];});if(ko.length<2)return {r:2};if(dry)return {r:1};var yn=Object.assign({},x,{o:ko.map(function(k){return x.o[k];})});if(t==="mcq")yn.a=ko.indexOf(ai);return {r:1,y:yn};}
  var used={},out=[],na=-1;x.o.forEach(function(o){used[cxNorm(o)]=1;});
  if(dry){var nr=x.o.filter(function(o,k){return bad.o[k]&&!cxConcept(cid,o);}).length;return x.o.length-nr>=2?{r:1}:{r:2};}
  x.o.forEach(function(o,k){if(!bad.o[k]){if(k===ai)na=out.length;out.push(o);return;}var c=cxConcept(cid,o),r=c?cxRepl(x,c,used,E):null;if(r){used[cxNorm(r)]=1;out.push(r);}});
  if(out.length<2||na<0)return {r:2};var y=Object.assign({},x,{o:out});if(t==="mcq")y.a=na;return {r:1,y:y};}
 if(t==="match"&&x.pairs){var ps=keep("pairs",x.pairs);return ps.length>=2?{r:1,y:Object.assign({},x,{pairs:ps})}:{r:2};}
 if(t==="order"&&x.it){var it=keep("it",x.it);if(it.length<3)return {r:2};var e2=x.e;if(x.yq&&x.e&&/^📅 /.test(x.e))e2="📅 "+x.e.slice(3).split(" → ").filter(function(v){return !ckHit(cxTag(cid,v),E);}).join(" → ");return {r:1,y:Object.assign({},x,{it:it,e:e2})};}
 if((t==="drag"||t==="sort")&&x.it&&x.c){var it2=[],c2=[];x.it.forEach(function(v,k){if(!bad.it[k]){it2.push(v);c2.push(x.c[k]);}});return it2.length>=3?{r:1,y:Object.assign({},x,{it:it2,c:c2})}:{r:2};}
 if(t==="bogi"&&x.st){var pool=x.st.map(function(v,k){return [v,x.a.indexOf(k)>=0,!bad.st[k]];}).concat((x.more||[]).map(function(m,k){return [m[0],m[1],!(bad.more&&bad.more[k])];})).filter(function(z){return z[2];});
  if(pool.length<3)return {r:2};if(dry)return {r:1};/* 2.16.0: 보기 고르기는 옳은 것 0~전부 다 가능(옳은 것 없음 버튼) → 남은 문장에서 그냥 뽑음(dry 판정과 같게) */var pk=shuf(pool).slice(0,Math.min(4,pool.length));
  return {r:1,y:Object.assign({},x,{st:pk.map(function(z){return z[0];}),a:pk.map(function(z,k){return z[1]?k:-1;}).filter(function(k){return k>=0;}),more:null})};}
 if(t==="slot"){var y2=Object.assign({},x);if(bad.so)y2.o=keep("so",x.o||[]);
  if(x.kind==="tbl"&&bad.r&&bad.r.some(Boolean)){var rs=keep("r",x.r);if(rs.length<2||!/\[\[/.test(JSON.stringify(rs)))return {r:2};y2.r=rs;}
  if(x.kind==="map"&&bad.n&&bad.n.some(Boolean)){var bd={};x.n.forEach(function(n,k){if(bad.n[k])bd[n[0]]=1;});var ch=true;while(ch){ch=false;x.n.forEach(function(n){if(!bd[n[0]]&&bd[n[2]]){bd[n[0]]=1;ch=true;}});}var ns=x.n.filter(function(n){return !bd[n[0]];});if(ns.length<3||!/\[\[/.test(JSON.stringify(ns)))return {r:2};y2.n=ns;}
  return {r:1,y:y2};}
 return {r:2};}
/* 테두리 있는 일치로 낱말 하나 세기(목록에 없는 낱말을 직접 넣기 전 개수 미리보기) */
function ckTagWith(SF,t){var ws=ckSplit(t);for(var i=0;i<ws.length;i++){var acc="";for(var j=i;j<ws.length&&j<i+7;j++){var cs=ckComp(ckLast(ws[j]));for(var q=0;q<cs.length;q++)if(SF[acc+cxNorm(cs[q])])return true;acc+=cxNorm(ws[j]);if(acc.length>40)break;}}return false;}
function cxCourseQ(cid){return BANK.filter(function(x){return UNIT_OF[x.u]===cid&&!isIntro(x.u);});}
/* 개념마다 관련 문제 수(핵심+항목) — 한 번 세어 둠 */
function cxCnt(cid){var g=cxReg(cid);if(g.CNT)return g.CNT;var m={};cxCourseQ(cid).forEach(function(x){var T=cxQT(x),s={};T.core.forEach(function(k){s[k]=1;});Object.keys(T.items).forEach(function(f){T.items[f].forEach(function(ks){ks.forEach(function(k){s[k]=1;});});});Object.keys(s).forEach(function(k){m[k]=(m[k]||0)+1;});});return g.CNT=m;}
function cxAffect(cid,n){var k=cxKeyOf(cid,n);if(k)return cxCnt(cid)[k]||0;var z=cxNorm(n);if(z.length<2)return 0;var SF={};SF[z]=1;
 return cxCourseQ(cid).filter(function(x){var r=ckRoles(x);return r.core.some(function(s){return ckTagWith(SF,s);})||Object.keys(r.it).some(function(f){return r.it[f].some(function(s){return s!=null&&ckTagWith(SF,s);});});}).length;}
/* 문제에 나온 개념(핵심 먼저) */
function cxFound(x){var cid=UNIT_OF[x.u],g=cxReg(cid),T=cxQT(x),seen={},out=[];function add(k){if(seen[k]||!g.R[k])return;seen[k]=1;out.push(g.R[k]);}
 T.core.forEach(add);Object.keys(T.items).forEach(function(f){T.items[f].forEach(function(ks){ks.forEach(add);});});return out;}
function cxIsOn(cid,c){return cxAct(cid).some(function(a){return a.k===c.k;});}
/* 2.14.2.t13 현대사 주제로 통째로 빼기(희성): 경제사·사회·문화사·남북 관계사. 섹션 3 문제는 원래 주제 단원(x.ou)으로 가름: 11·14 경제, 12 사회·문화, 15 남북, 주제 파트 t2(경제/사회·문화를 낱말로)·t3 남북.
   켜고 끄기는 S.oorC["hk|#th:eco"]처럼 범위 밖 개념과 같은 곳에 저장(동기화 같이). 개념학습 문제는 그 개념이 그 주제 이름 쓰기 문제의 답일 때 같이 빠짐 */
var THM={eco:["💰","경제사","경제 성장·석유 파동·외환 위기·시장 개방"],soc:["🎭","사회·문화사","산업화의 그늘·노동·대중문화·교육"],ns:["🤝","남북 관계사","남북 대화·공동 선언·정상 회담·교류"]},THECO=/경제|수출|석유|외환|IMF|금융|산업|공업|차관|성장|무역|FTA|자유 무역|농업|새마을|고속 국도|중화학|기업|시장 개방|금 모으기|우루과이|OECD|세계 무역/;
function thOf(x){if(!x||UNIT_OF[x.u]!=="hk")return null;var o=x.ou||x.u;if(o==="11"||o==="14")return "eco";if(o==="12")return "soc";if(o==="15"||x.u==="t3")return "ns";if(x.u==="t2")return THECO.test(String(x.q)+" "+(x.o||[]).join(" "))?"eco":"soc";return null;}
var THCN=null;function thCg(x){if(!x||!x.cg||!x.ck||!x.ck[0])return null;if(!THCN){THCN={};BANK.forEach(function(y){if(y.t!=="fill"||typeof y.a!=="string")return;var t=thOf(y),n=cgBase(y.a);if(!t)return;THCN[n]=THCN[n]===undefined||THCN[n]===t?t:"";});}return THCN[cgBase(x.ck[0])]||null;}
function thOn(k){return cxOn("hk","#th:"+k);}
function thCount(k){return BANK.filter(function(x){return thOf(x)===k;}).length;}
function cxCheck(x){if(!x||!x.u||!S.oorC)return 0;if(x._cxv===CXV)return x._cxr;if(UNIT_OF[x.u]==="hk"){var th=thOf(x)||thCg(x);if(th&&thOn(th)){cxMemo(x,2);return 2;}}var r=cxFix(x,true).r;cxMemo(x,r);return r;}
/* 2.16.0: 판정 기억은 숨은 속성으로(복사본·변형이 원래 문제의 판정을 물려받지 않게) */
function cxMemo(x,r){try{Object.defineProperty(x,"_cxv",{value:CXV,writable:true,configurable:true,enumerable:false});Object.defineProperty(x,"_cxr",{value:r,writable:true,configurable:true,enumerable:false});}catch(e){x._cxv=CXV;x._cxr=r;}}
function cxTrim(x){var f=cxFix(x,false),y=f.r===1&&f.y?f.y:Object.assign({},x);cxMemo(y,0);return y;}
function cxIds(){var m={};if(!S.oorC)return m;BANK.forEach(function(x){if(cxCheck(x)===2)m[x.id]=1;});return m;}
function cxSheet(x,after){var cid=x?UNIT_OF[x.u]:S.course,found=x?cxFound(x):[],core={},pick={};if(x)cxQT(x).core.forEach(function(k){core[k]=1;});
 var h='<div class="sheet"><div class="sh-in"><div class="qt">📌 범위 밖 개념 빼기</div><div class="small" style="margin-bottom:8px">시험 범위가 아닌 개념·인물을 고르면 그게 중요하게 나오는 문제는 레슨·복습·실전·오답노트 어디서도 안 나와. (오답 보기나 짝·순서 항목으로만 나오면 문제는 그대로 두고 그 보기만 다른 개념으로 바꾸거나 빼) 📌 시험 범위 설정에서 언제든 되돌릴 수 있어.</div>'+
  (x?'<div class="cxh">이 문제에 나온 개념</div><div id="cxf">'+(found.length?'':'<div class="small">이 문제에서 찾은 개념이 없어. 아래에서 검색해 봐.</div>')+'</div>':'')+
  '<input class="inp" id="cxq" placeholder="🔍 개념·인물 검색 (예: 남북 협상)" autocomplete="off"><div id="cxr"></div><div class="cxbtns"><button class="shx" id="cxc" aria-label="취소">✕</button><button class="btn" id="cxok" disabled>범위 밖으로 빼기</button></div></div></div>',sh=$(h);document.body.appendChild(sh);
 function row(c,qk){var on=c.k?cxIsOn(cid,c):cxOn(cid,c.n),al=qk&&c.sf&&cxNorm(c.n).indexOf(qk)<0?c.ks.filter(function(z){return z.indexOf(qk)>=0;}).map(function(z){return c.sf[z];})[0]:"";return '<button class="unit rgopt cxo'+(pick[c.n]?" on":"")+'" data-cx="'+esc(c.n)+'"'+(on?' disabled':'')+'><span class="tx"><div class="t1">'+esc(c.n)+'</div><div class="t2">'+(x&&c.k&&found.indexOf(c)>=0?(core[c.k]?'<b>문제 핵심</b> · ':'보기·항목 · '):'')+(c.per?'인물 · ':c.card?'🗂️ 카드 · ':'')+(al?'\''+esc(al)+'\'(으)로도 써 · ':'')+(on?'이미 범위 밖':'관련 문제 약 '+cxAffect(cid,c.n)+'개')+'</div></span><span class="rgck">'+(pick[c.n]?"✓":"")+'</span></button>';}
 function bind(el){el.querySelectorAll("[data-cx]").forEach(function(b){b.onclick=function(){var n=b.getAttribute("data-cx");if(pick[n])delete pick[n];else pick[n]=1;sh.querySelectorAll('[data-cx]').forEach(function(z){if(z.getAttribute("data-cx")===n){z.classList.toggle("on",!!pick[n]);z.querySelector(".rgck").textContent=pick[n]?"✓":"";}});sh.querySelector("#cxok").disabled=!Object.keys(pick).length;};});}
 var cf=sh.querySelector("#cxf");if(cf&&found.length){cf.innerHTML=found.map(row).join("");bind(cf);}
 var q=sh.querySelector("#cxq"),rr=sh.querySelector("#cxr");q.oninput=function(){var k=cxNorm(q.value);if(!k){rr.innerHTML="";return;}var hit=cxList(cid).filter(function(c){return !c.own&&c.ks.some(function(z){return z.indexOf(k)>=0;});}).sort(function(a,b){function sc(c){return c.ks.indexOf(k)>=0?0:c.ks.some(function(z){return z.indexOf(k)===0;})?1:2;}return sc(a)-sc(b)||a.n.length-b.n.length;}).slice(0,8),raw=q.value.trim().replace(/\s+/g," "),ex=!!cxKeyOf(cid,q.value),na=k.length>=2&&!ex?cxAffect(cid,raw):0;
  rr.innerHTML=hit.map(function(c){return row(c,k);}).join("")+(na?'<button class="unit rgopt cxo'+(pick[raw]?" on":"")+'" data-cx="'+esc(raw)+'"><span class="tx"><div class="t1">✏️ \''+esc(raw)+'\' 들어간 문제 빼기</div><div class="t2">목록에 없는 낱말 · 관련 문제 약 '+na+'개</div></span><span class="rgck">'+(pick[raw]?"✓":"")+'</span></button>':'')+(!hit.length&&!na?'<div class="small">찾는 개념이 없어</div>':'');bind(rr);};
 sh.querySelector("#cxc").onclick=function(){sh.remove();};
 sh.querySelector("#cxok").onclick=function(){var ns=Object.keys(pick);ns.forEach(function(n){cxSet(cid,n,true);});sh.remove();toast("범위 밖으로 뺐어: "+ns.join(", "));if(after)after();};}
function cxManage(cid,box){var act=cxAct(cid),lf=cvLeft(cid);box.innerHTML=(TBKS[cid]?'<div class="tbkrow">📚 내 교과서 · <b>'+esc(tbkName(cid))+'</b> <button class="mini-btn" id="tbkch">바꾸기</button></div>':'')+(cid==="sc"||(cid==="hk"&&typeof HK2!=="undefined"&&HK2.KB.PGB&&HK2.KB.PGB.vs)?pgRangeHTML():'')+(cid==="hk"?'<div class="cxh">🧩 현대사 주제로 통째로 빼기</div><div class="throw">'+Object.keys(THM).map(function(k){var on=thOn(k);return '<button class="thb'+(on?" on":"")+'" data-th="'+k+'"><b>'+THM[k][0]+' '+THM[k][1]+(on?' · 뺌':'')+'</b><small>'+THM[k][2]+' · '+thCount(k)+'문제</small></button>';}).join("")+'</div>':'')+'<div class="small" style="margin:4px 0 2px">아직 한 번도 안 물어본 개념 <b>'+lf+'개</b> · 레슨·복습에서 먼저 나와</div><div class="cxh">범위 밖 개념 '+(act.length?act.length+'개':'')+'</div>'+(act.length?act.map(function(c){return '<div class="cxrow"><span>'+esc(c.n)+(c.cn&&cxNorm(c.cn)!==cxNorm(c.n)?' <small>→ '+esc(c.cn)+'</small>':'')+'</span><button class="cxun" data-un="'+esc(c.n)+'">되돌리기</button></div>';}).join(""):'<div class="small">문제를 풀다가 📌 버튼으로 범위 밖 개념을 뺄 수 있어.</div>')+'<button class="btn ghost" id="cxadd">＋ 개념 검색해서 빼기</button>';
 box.querySelectorAll("[data-un]").forEach(function(b){b.onclick=function(){cxSet(cid,b.getAttribute("data-un"),false);toast("다시 범위에 넣었어");cxManage(cid,box);};});
 if(cid==="sc"||cid==="hk")pgRangeBind(box,function(){cxManage(cid,box);});
 box.querySelector("#cxadd").onclick=function(){cxSheet(null,function(){cxManage(cid,box);});};
 box.querySelectorAll("[data-th]").forEach(function(b){b.onclick=function(){var k=b.dataset.th,on=!thOn(k);cxSet("hk","#th:"+k,on);toast(on?THM[k][1]+"를 범위에서 뺐어":THM[k][1]+"를 다시 넣었어");cxManage(cid,box);};});}
/* 레슨 중: 지금 문제가 빠진 개념이면 건너뛰기 */
function cxDropCur(){if(!L)return false;var guard=0;while(L.q[L.i]&&guard++<200){var x=L.q[L.i];if(x.gen)break;if(cxCheck(x)!==2)break;L.q.splice(L.i,1);L.total=Math.max(L.done,L.total-1);}
 if(L.q[L.i])return false;if(L.exam){examFinish();return true;}if(L.done>0){finish();return true;}toast("범위 밖 개념만 남아서 레슨을 끝냈어");L=null;home();return true;}
function rangeSheet(after){var us=course().units,secs=course().secs||[];
 function ck(on){return '<span class="rgbox'+(on?" on":"")+'">'+(on?"✓":"")+'</span>';}
 var groups=[],cur=null;us.forEach(function(u){var sc=u.sec||0;if(!cur||cur.sec!==sc){cur={sec:sc,us:[]};groups.push(cur);}cur.us.push(u);});
 var h='<div class="sheet"><div class="sh-in rgsh"><div class="qt">📌 시험 범위</div><div class="rgtop"><span class="small">체크한 단원만 학습·복습·실전에 나와</span><button class="linkbtn" id="rgall">전체 선택</button></div>'+
  groups.map(function(g){var nm=g.sec?'섹션 '+g.sec+' · '+esc((secs[g.sec-1]||{}).name||""):'단원';
   return '<div class="rgsec" data-sec="'+g.sec+'"><button class="rghd" data-sh="'+g.sec+'"><span class="rgn">'+nm+'</span>'+ck(g.us.every(function(u){return inRange(u.id);}))+'</button>'+g.us.map(function(u){return '<button class="rgrow" data-rg="'+u.id+'"><span>'+esc(u.name)+'</span>'+ck(inRange(u.id))+'</button>';}).join("")+'</div>';}).join("")+
  '<div id="cxm" class="cxm"></div><button class="btn" id="cx">완료</button></div></div>',sh=$(h);document.body.appendChild(sh);cxManage(S.course,sh.querySelector("#cxm"));
 function paint(){sh.querySelectorAll("[data-rg]").forEach(function(b){var on=inRange(b.getAttribute("data-rg"));b.querySelector(".rgbox").className="rgbox"+(on?" on":"");b.querySelector(".rgbox").textContent=on?"✓":"";});
  sh.querySelectorAll("[data-sh]").forEach(function(b){var g=groups.filter(function(z){return String(z.sec)===b.getAttribute("data-sh");})[0],on=g.us.every(function(u){return inRange(u.id);});b.querySelector(".rgbox").className="rgbox"+(on?" on":"");b.querySelector(".rgbox").textContent=on?"✓":"";});
  var all=us.every(function(u){return inRange(u.id);});sh.querySelector("#rgall").textContent=all?"전체 해제":"전체 선택";}
 function cnt(){return us.filter(function(u){return inRange(u.id);}).length;}
 sh.querySelectorAll("[data-rg]").forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-rg"),on=!inRange(id);if(!on&&cnt()<=1){toast("단원 하나는 남겨 둬야 해");return;}setRange(id,on);paint();};});
 sh.querySelectorAll("[data-sh]").forEach(function(b){b.onclick=function(){var g=groups.filter(function(z){return String(z.sec)===b.getAttribute("data-sh");})[0],on=!g.us.every(function(u){return inRange(u.id);});
  if(!on&&cnt()<=g.us.filter(function(u){return inRange(u.id);}).length){toast("단원 하나는 남겨 둬야 해");return;}g.us.forEach(function(u){setRange(u.id,on);});paint();};});
 sh.querySelector("#rgall").onclick=function(){var all=us.every(function(u){return inRange(u.id);});if(all){us.forEach(function(u,k){setRange(u.id,k===0);});}else us.forEach(function(u){setRange(u.id,true);});paint();};
 paint();sh.querySelector("#cx").onclick=function(){sh.remove();if(typeof after==="function")after();else learn();};}
/* 같은 개념 문제가 연달아 나오지 않게 간격 두기 (새 개념 소개는 항상 먼저) */
function ckOf(x){if(x.ck)return x.ck;var main=[x.t==="mcq"?(x.o||[])[x.a]:x.t==="ox"?x.q:String(x.a),(x.pairs||[]).map(function(p){return p[0];}).join(" "),x.t==="build"?x.q:"",x.t==="type"?String(x.a):""].join(" "),out={};if(x.nw)out[x.nw]=1;
 if(typeof GLOSS!=="undefined")Object.keys(GLOSS).forEach(function(k){if(main.indexOf(k)>=0)out[k]=1;});x.ck=Object.keys(out);return x.ck;}
function spreadSeq(seq,drop){var rest=seq.slice(),out=[],intro={},has={};seq.forEach(function(x){if(x.nw)has[x.nw]=1;});
 function ok(x,prev,prev2){var c=ckOf(x);for(var i=0;i<c.length;i++){if(has[c[i]]&&!intro[c[i]]&&x.nw!==c[i])return 0;}
  if(!prev)return 2;var p=ckOf(prev),p2=prev2?ckOf(prev2):[];var hit=c.some(function(k){return p.indexOf(k)>=0;}),hit2=c.some(function(k){return p2.indexOf(k)>=0;});return hit?0:hit2?1:2;}
 while(rest.length){var prev=out[out.length-1],prev2=out[out.length-2],best=-1,bs=-1;
  for(var i=0;i<rest.length;i++){var sc=ok(rest[i],prev,prev2);if(sc>bs){bs=sc;best=i;}if(sc===2)break;}
  if(bs<=0&&drop&&prev&&rest.every(function(z){return !z.nw;})){var keep=rest.filter(function(z){return ok(z,prev,prev2)>0;});if(!keep.length)break;rest=keep;continue;}
  if(bs<=0){best=-1;for(var j=0;j<rest.length;j++){var c=ckOf(rest[j]),blocked=c.some(function(k){return has[k]&&!intro[k]&&rest[j].nw!==k;});if(!blocked){best=j;break;}}if(best<0)best=0;}
  var x=rest.splice(best,1)[0];if(x.nw)intro[x.nw]=1;out.push(x);}
 return out;}
function markLast(key,i){S.lastN={key:key,i:i,c:S.course,t:Date.now()};save();}
function lastNext(el){var ln=S.lastN,f=el.querySelector(".node.n-cur"),c;
 function vis(e){return e&&e.offsetParent!==null;}
 function unitCur(uid,from){var ks=["b:"+uid,"c:"+uid,uid,uid+"+",uid+"!"],ki=Math.max(0,ks.indexOf(from));if(from===undefined&&pathDone(uid)>0)ki=2;for(var q=ki;q<ks.length;q++){var e=el.querySelector('.node.n-cur[data-k="'+ks[q]+'"]');if(vis(e))return e;}return null;}
 if(!ln||ln.c!==S.course){var rc=S.recent||[],lu=null;for(var r=rc.length-1;r>=0&&!lu;r--){var x=BANK.filter(function(z){return z.id===rc[r];})[0];if(x&&UNIT_OF[x.u]===S.course)lu=x.u;}
  if(lu){c=unitCur(lu);if(c)return c;}return vis(f)?f:el.querySelector(".cgwrap:not(.fold) .node.n-cur,.node.n-cur");}
 var key=String(ln.key),uid=baseId(key);
 var nx=el.querySelector('.node[data-k="'+key+'"][data-i="'+(ln.i+1)+'"]');if(vis(nx)&&!nx.classList.contains("n-lock"))return nx;
 c=unitCur(uid,key);if(c)return c;
 var us=course().units,k0=-1;us.forEach(function(u,k){if(u.id===uid)k0=k;});
 for(var k=k0+1;k>0&&k<us.length;k++){if(!inRange(us[k].id))continue;c=unitCur(us[k].id);if(c)return c;}
 return f;}
function isFold(uid){return !!(S.fold&&S.fold[uid]);}
function setFold(uid,on){if(!S.fold)S.fold={};if(on)S.fold[uid]=1;else delete S.fold[uid];save();}
function isSkip(key,i){return !!(S.skipL&&S.skipL[key+"#"+i]);}
function advSkip(key){var nodes=buildPath(key),d=pathDone(key);while(d<nodes.length&&nodes[d].t==="lesson"&&isSkip(key,d))d++;if(d!==pathDone(key)){if(!S.path)S.path={};S.path[key]=d;}}
var SKIDC=null;function skipIds(){if(SKIDC)return SKIDC;var m=cxIds();Object.keys(S.repd||{}).forEach(function(id){if(S.repd[id]===APP_VER)m[id]=1;});Object.keys(S.skipL||{}).forEach(function(k){var j=k.lastIndexOf("#"),key=k.slice(0,j),i=+k.slice(j+1),nd=buildPath(key)[i];if(nd&&nd.items)nd.items.forEach(function(x){m[x.id]=1;});});SKIDC=m;return m;}
function setSkip(key,i,on){if(!S.skipL)S.skipL={};if(on)S.skipL[key+"#"+i]=1;else delete S.skipL[key+"#"+i];SKIDC=null;if(on)advSkip(key);save();syncUp();}
function noSkip(a){var m=skipIds();return a.filter(function(x){return !m[x.id];});}
/* 같은 문제가 반복돼도 똑같지 않게: 선지·틀린 위치 새로 뽑기, 다시 볼 땐 형태 바꾸기 */
/* 2.11.1 OX 대신 '카드 골라 문장 완성'(cloze): 희성 — OX보다 이름·개념·숫자 카드 골라 문장 채우기.
   oxCloze(x): ① OXP(옳은 문장·틀린 변형)가 있으면 바뀐 부분을 빈칸, 틀린 변형의 그 부분을 오답 카드로 ② 없고 옳은 문장이면 문장 속 개념·인물 이름(한 번만 나오는 것)을 빈칸, 같은 종류 개념을 오답 카드로. 못 만들면 null(그대로 OX) */
var CLZP=/^(으로|이나|에서|에게|처럼|까지|부터|이라|라고|[은는이가을를의와과에로도만]|[^가-힣A-Za-z0-9]|$)/;
function clzSpan(T,F){var a=T.split(" "),b=F.split(" "),p=0;while(p<a.length&&p<b.length&&a[p]===b[p])p++;var q=0;while(q<a.length-p&&q<b.length-p&&a[a.length-1-q]===b[b.length-1-q])q++;
 var ta=a.slice(p,a.length-q),fb=b.slice(p,b.length-q);if(!ta.length||!fb.length||ta.length>3||fb.length>3||p+q<Math.max(2,Math.ceil(a.length*0.45))||ta.join(" ").length>16||fb.join(" ").length>16)return null;return {p:p,q:q,t:ta.join(" "),f:fb.join(" ")};}
/* 2.12.1: 빈칸 오답 카드가 사실은 또 다른 정답이 되는 것 막기 (예: '제헌 국회는 ___을 만들었다' → 제헌 국회가 만든 다른 법은 오답 카드로 안 씀). 문장 주어 + 후보가 함께 나오는 옳은 문장이 은행 안에 있으면 제외 */
var TRUEHAY=null;function trueHay(){if(TRUEHAY)return TRUEHAY;TRUEHAY=[];BANK.forEach(function(x){var t=[];if(x.e)t.push(x.e);if(x.t==="ox"&&x.a===true)t.push(x.q);if(x.t==="mcq"&&x.o&&!/않은|아닌|틀린/.test(x.q))t.push(x.q+" "+x.o[x.a]);if(x.t==="fill")t.push(x.q+" "+x.a);if(x.pairs)x.pairs.forEach(function(p){t.push(p.join(" "));});TRUEHAY.push(t.join(" ").replace(/\s/g,""));});return TRUEHAY;}
/* 렌더 최적화(2.14.1): 같은 말이 들어 있는 옳은 문장 목록을 한 번만 찾아 기억 */
var HAYW={};function hayWith(k){if(HAYW[k])return HAYW[k];return HAYW[k]=trueHay().filter(function(h){return h.indexOf(k)>=0;});}
var CLZX={"제헌국회":["반민족행위처벌법","농지개혁법","귀속재산처리법","국가보안법","정부조직법","제헌헌법","대한민국헌법"]};
function alsoTrueP(post,d){var p=String(post).replace(/\s/g,"").replace(/^(은|는|이|가|을|를)/,"").replace(/[.?!]+$/,""),dd=String(d).replace(/\s/g,"");if(p.length<4||dd.length<2)return false;for(var k in CLZX){if((p.indexOf(k+"가만들")===0||p.indexOf(k+"에서만들")===0||p.indexOf(k+"가제정")===0)&&CLZX[k].indexOf(dd)>=0)return true;}return hayWith(p).some(function(h){return h.indexOf(dd)>=0;});}
function alsoTrue(pre,d){var m=String(pre).trim().match(/([가-힣A-Za-z0-9·]+(?:\s[가-힣A-Za-z0-9·]+)?)(은|는|이|가)$/);if(!m)return false;var sub=m[1].replace(/\s/g,""),dd=String(d).replace(/\s/g,"");if(sub.length<2||dd.length<2)return false;if(CLZX[sub]&&CLZX[sub].indexOf(dd)>=0)return true;return hayWith(sub).some(function(h){return h.indexOf(dd)>=0;});}
function clzConcept(x,q){var cid=UNIT_OF[x.u];if(!cid||typeof cxList!=="function")return null;var E0=cxEset(cxAct(cid)),L=clzList(cid).filter(function(c){return c.n.length>=2&&!ckHit(cxTag(cid,c.n),E0);}).sort(function(a,b){return b.n.length-a.n.length;});
 for(var i=0;i<L.length;i++){var c=L[i],k=q.indexOf(c.n);if(k<0||q.indexOf(c.n,k+1)>=0)continue;var pre=q.slice(0,k),post=q.slice(k+c.n.length);if(/[가-힣A-Za-z0-9]$/.test(pre)||!CLZP.test(post))continue;
  /* 2.16.0: 오답 카드는 생성 엔진(gPick)으로 — 같은 종류·대단원·시기, 이 문장에 넣어도 맞는 말은 제외 */
  var ds=gDistractNames(cid,x.u,c.n,pre+" ___ "+post,[c.n],3,pre,post);
  if(ds.length<2)continue;return {q:pre+"___"+post,a:c.n,o:[c.n].concat(ds)};}
 return null;}
function oxCloze(x){if(!x||x.t!=="ox")return null;var op=typeof OXP!=="undefined"?OXP[(x.ou||x.u)+"|"+x.q]:null;
 if(op){var T=x.a?x.q:op[0],F=(x.a?[]:[x.q]).concat(op[1]||[]),g={};F.forEach(function(f){var d=clzSpan(T,f);if(!d)return;var k=d.p+"|"+d.q;(g[k]=g[k]||{d:d,f:[]}).f.push(d.f);});
  var best=null;Object.keys(g).forEach(function(k){if(!best||g[k].f.length>best.f.length)best=g[k];});
  if(best){var tk=T.split(" "),fs=best.f.filter(function(f,j,a){return a.indexOf(f)===j&&f!==best.d.t;}).slice(0,3);
   if(fs.length){var q0=tk.slice(0,best.d.p).join(" "),q1=tk.slice(tk.length-best.d.q).join(" "),an=best.d.t,ga=fs.slice();
    /* 2.16.0: 보기가 모두 같은 끝말('…년이다.')로 끝나면 그 끝말은 문장 쪽으로, 카드가 2장뿐이고 정답이 개념 이름이면 생성 엔진으로 오답을 채움(2장 = 반반 찍기라 너무 쉬움) */
    var all=[an].concat(fs),sf=(String(an).match(/(이다|였다|이었다|다)?[.!?]$/)||[""])[0];if(sf&&all.every(function(z){return String(z).slice(-sf.length)===sf;})&&all.every(function(z){return String(z).length>sf.length;})){all=all.map(function(z){return String(z).slice(0,-sf.length);});an=all[0];fs=all.slice(1);ga=fs.slice();q1=(sf+(q1?" "+q1:"")).trim();var att=1;}
    var cid0=UNIT_OF[x.u];if(fs.length<2&&gNameish(an)&&gEnt(cid0,an)){var more=gDistractNames(cid0,x.u,an,(q0+" ___ "+q1),[an].concat(fs),3-fs.length,q0,q1);fs=fs.concat(more);}
    if(fs.length>=2){var qq=(q0?q0+" ":"")+"___"+(q1?((att||/^[.!?]/.test(q1))?"":" ")+q1:"");return Object.assign({},x,{t:"cloze",q:qq,a:an,o:[an].concat(fs),_ga:ga,e:"옳은 문장: "+T+(x.e?"\n"+x.e:"")});}}}
  if(!x.a&&!T)return null;var c0=clzConcept(x,String(T));if(c0)return Object.assign({},x,{t:"cloze",q:c0.q,a:c0.a,o:c0.o,e:"옳은 문장: "+T+(x.e?"\n"+x.e:"")});return null;}
 if(!x.a)return null;var c=clzConcept(x,String(x.q));if(!c)return null;return Object.assign({},x,{t:"cloze",q:c.q,a:c.a,o:c.o,e:"옳은 문장: "+x.q+(x.e?"\n"+x.e:"")});}
function mcqBlank(q,o){var st=mcqStmt(q,o);if(!st)return null;var m=String(q).match(/^(.{4,80}?)(은|는)\?$/);return m?m[1]+m[2]+" ___이다.":null;}
function ovPick(pool,n){var o=pickFresh(pool,pool.length),gs={},out=[];o.forEach(function(x){if(out.length>=n)return;if(x.g){if(gs[x.g])return;gs[x.g]=1;}out.push(x);});return out;}
var OVQ=["이 때문에 어떻게 됐을까?","그 결과 어떤 일이 이어졌을까?","그래서 다음에 나타난 일로 알맞은 것은?","이어서 일어난 일은?"];
function ovVar(x){S.gf=S.gf||{};var last=S.gf[x.g],sib=BANK.filter(function(z){return z.g===x.g&&z.u===x.u;});if(sib.length<2)return null;var fm=function(z){return z.t+(z.kind||"")+(/않은|아닌/.test(z.q)?"-":"");};
 var c=sib.filter(function(z){return fm(z)!==last;});c=c.length?c:sib;var r0=(S.items||{}),c2=c.slice().sort(function(a,b){return ((r0[a.id]||{}).seen||0)-((r0[b.id]||{}).seen||0)+Math.random()-0.5;});var z=c2[0];S.gf[x.g]=fm(z);return z===x?null:Object.assign({},z,{_i:1});}
/* 신고 65: 개념학습을 안 했거나(진도가 있어 잠기지 않은 경우·건너뜀) 개념학습에 없는 개념을 처음 만나면 '이름 쓰기' 대신 ✨ 새 개념 고르기로 (그 개념을 다룬 문제를 본 적이 없을 때만) */
var CGT={};function cgTaught(uid){if(CGT[uid])return CGT[uid];var m={};try{cgPath(uid).forEach(function(g){(Array.isArray(g)?g:(g&&g.items)||[g]).forEach(function(z){if(!z)return;(z.ck||[]).forEach(function(k){m[k]=1;});if(z.nw)m[z.nw]=1;});});}catch(e){}if(!Object.keys(m).length)m={__all:1};return CGT[uid]=m;}
function firstMeet(x){if(UNIT_OF[x.u]!=="hk")return false;var t=cgTaught(x.u);if(t.__all)return false;var cgDone=false;try{cgDone=realDone("c:"+x.u)>=cgPath(x.u).length;}catch(e){}if(cgDone&&t[x.a])return false;var q=qcOf(x),cv=cvCovered();return q.length>0&&!q.some(function(k){return cv[k];});}
/* 지도 점 고르기: 정답 위치 + 후보 풀(x.mp)에서 오답 위치를 새로 뽑고 (가)~(라)를 무작위로 붙임. 너무 가까운 곳·이름 표시(dot) 근처는 빼서 겹치지 않게 */
function mapPoolQ(x){var LB=["(가)","(나)","(다)","(라)"],n=x.o.length,pts=x.map.pts.filter(function(p){return p[3]!=="dot";}),dots=x.map.pts.filter(function(p){return p[3]==="dot";}),ans=pts.filter(function(p){return p[2]===LB[x.a];})[0];if(!ans||n<2)return null;
 var thr=x.map.map==="mc"?0.7:0.5;function far(a,b){return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])*0.8>=thr;}
 var pick=[ans];shuf(x.mp).forEach(function(c){if(pick.length>=n)return;if(pick.every(function(p){return far(p,c);})&&dots.every(function(d){return Math.abs(d[0]-c[0])+Math.abs(d[1]-c[1])*0.8>=thr*0.7;}))pick.push(c);});if(pick.length<n)return null;
 var lab=shuf(LB.slice(0,n)),m2=Object.assign({},x.map,{pts:pick.map(function(p,k){return [p[0],p[1],lab[k]];}).concat(dots)});
 return Object.assign({},x,{map:m2,a:LB.indexOf(lab[0]),_i:1});}
/* 2.16.0 생성 엔진 v2(qgen.js): 반복 출제 변형은 모두 루브릭 거름망(gGate)을 거침 — 통과 못 하면 고쳐 보고, 안 되면 원래 문제 */
function instQ(x){var y=instQ0(x);if(x&&x._kt&&y&&y.t!==x.t)y=x;if(x&&x.fam&&y&&y.t==="cloze"&&y.o&&typeof gJosaFix==="function"&&y.q!==gJosaFix(y.q,y.o))y=Object.assign({},y,{q:gJosaFix(y.q,y.o)});if(!x||x._i||x.gen||x.fam||typeof gGate!=="function")return y;return gGate(y,x);}
function instQ0(x){if(x&&x.scg&&!x._i){var zr=scRev(x);if(zr)return zr;}if(!x||x._i||x.gen)return x;if(x.flq)return flInst(x);
 if(x.t==="mcq"&&x.xa&&x.xa.length){var a0=x.o[x.a],pl=[a0].concat(x.xa).filter(function(z){return x.o.indexOf(z)<0||z===a0;}),lst=(S.xal||{})[x.id],c0=pl.filter(function(z){return z!==lst;});var pk=c0[Math.floor(Math.random()*c0.length)]||a0;if(!S.xal)S.xal={};S.xal[x.id]=pk;
  if(pk!==a0){var o2=x.o.slice();o2[x.a]=pk;var e0=String(x.e||""),key=a0.replace(/\s/g,"").slice(0,4);var aw=String(a0).split(/[^가-힣A-Za-z0-9]+/).map(function(w){return w.replace(/(으로|에서|이다|했다|되었다|은|는|이|가|을|를|의|에|와|과|로)$/,"");}).filter(function(w){return w.length>=2&&!/^(정부|한국|사건|운동)$/.test(w);}),old=e0&&(e0.replace(/\s/g,"").indexOf(key)>=0||aw.some(function(w){return e0.indexOf(w)>=0;}));var xe=typeof XE!=="undefined"&&XE[pk];
  x=Object.assign({},x,{o:o2,e:"'"+pk+"'은(는) 사실과 달라."+(xe?" "+xe:"")+(e0&&!old?"\n"+e0:"")});}}
 if(x.mq===1&&x.map&&x.mp&&x.mp.length){var y1=mapPoolQ(x);if(y1)return y1;}
 if(x.t==="mcq"&&x.ot&&x.of&&x.ot.length&&x.of.length>=2){var nO=Math.min(x.o.length,x.of.length+1),tO=x.ot[Math.floor(Math.random()*x.ot.length)],fO=shuf(x.of).slice(0,nO-1),oO=shuf([tO].concat(fO));return Object.assign({},x,{o:oO,a:oO.indexOf(tO),_i:1});}
 if(x.t==="order"&&x.sl&&x.sl.length){var ks=x.sl.map(function(_,k){return k;}),nS=Math.min(x.sn||ks.length,ks.length);ks=shuf(ks).slice(0,nS).sort(function(a,b){return a-b;});var ch=ks.map(function(k){var s=x.sl[k];return s[Math.floor(Math.random()*s.length)];});return Object.assign({},x,{it:ch.map(function(c){return c[0];}),e:ch.map(function(c){return c[0]+"("+c[1]+")";}).join(" → "),_i:1});}
 if(x.mq&&x.map&&x.mq<3){var MLB=["(가)","(나)","(다)","(라)"],nn=x.o.length,pm=shuf(x.o.map(function(_,k){return k;})),m2=JSON.parse(JSON.stringify(x.map));(x.mq===1?m2.pts:m2.lines).forEach(function(z){var key=x.mq===1?2:"t",i=MLB.indexOf(z[key]);if(i>=0&&i<nn)z[key]=MLB[pm[i]];});return Object.assign({},x,{map:m2,a:pm[x.a],_i:1});}
 if(x.fam){var r0=S.items[x.id],n0=r0?r0.seen||0:0,y0=IS2conv(x.fam,n0,x.u);y0.id=x.id;y0.lv=x.lv;y0.stp=x.stp;y0._i=1;return y0;}
 if(x.g&&(unitOf(x.u)||{}).ov){var gv=ovVar(Object.assign({},x));if(gv)x=gv;else x=Object.assign({},x);if(x.t==="mcq"&&/때문에 어떻게 됐을까\?$/.test(x.q))x.q=x.q.replace(/이 때문에 어떻게 됐을까\?$/,OVQ[Math.floor(Math.random()*OVQ.length)]);if(x.t==="mcq"&&!x.tb){var ord=shuf(x.o.map(function(o,k){return k;}));x.o=ord.map(function(k){return x.o[k];});x.a=ord.indexOf(x.a);}x._i=1;return x;}
 if(x.nmr&&Math.random()<0.5){var dd=[x.nmr.d].concat(x.nmr.od);if(dd.length>=3)return Object.assign({},x,{_i:1,q:"'"+x.nmr.n+"'에 해당하는 흐름은?",o:dd,a:0,e:"✅ "+x.nmr.n+"\n= "+x.nmr.d});}
 var y=null,r=(S.items||{})[x.id]||{},rep=(r.seen||0)>0;
 if(x.t==="bogi"&&x.more&&x.more.length){var pool=x.st.map(function(t,k){return [t,x.a.indexOf(k)>=0];}).concat(x.more),pk;var pT=shuf(pool.filter(function(z){return z[1];})),pF=shuf(pool.filter(function(z){return !z[1];})),tg=[0,1,1,2,2,3,3,4][Math.floor(Math.random()*8)];tg=Math.max(4-pF.length,Math.min(tg,pT.length));pk=shuf(pT.slice(0,tg).concat(pF.slice(0,4-tg)));
  var oF=x.st.filter(function(t,k){return x.a.indexOf(k)<0;}),shF=pk.map(function(z,k){return z[1]?"":BG[k]+". "+z[0];}).filter(Boolean),keepE=x.e&&pk.some(function(z){return oF.indexOf(z[0])>=0;});
  y=Object.assign({},x,{st:pk.map(function(z){return z[0];}),a:pk.map(function(z,k){return z[1]?k:-1;}).filter(function(k){return k>=0;}),e:(keepE?x.e+"\n":"")+(shF.length?"틀린 문장: "+shF.join(" / "):"보기 네 개가 모두 옳은 문장이야.")});}
 else if(x.t==="spot"&&x.vs&&x.vs.length){var ct=x.tk.slice();ct[x.w]=x.fix;var vs=[[x.w,x.tk[x.w],x.e]].concat(x.vs),v=vs[Math.floor(Math.random()*vs.length)],tk=ct.slice();tk[v[0]]=v[1];
  y=Object.assign({},x,{tk:tk,w:v[0],fix:ct[v[0]],q:tk.join(" "),e:v[2]||("옳은 표현: "+ct[v[0]])});}
 else if(!rep&&x.t==="fill"&&!x.cg&&firstMeet(x)){var dn=gDistractNames(UNIT_OF[x.u],x.u,x.a,x.q,[x.a].concat(x.alt||[]),3);if(dn.length>=2)y=Object.assign({},x,{t:"mcq",nw:x.a,q:x.q+"\n→ 이 설명에 해당하는 것은?",o:shuf([x.a].concat(dn)),e:"✨ 새 개념: "+x.a+"\n= "+x.q+(x.e?"\n("+x.e+")":"")});if(y)y.a=y.o.indexOf(x.a);}
 else if(rep&&x.t==="fill"&&Math.random()<0.5){var ds=gDistractNames(UNIT_OF[x.u],x.u,x.a,x.q,[x.a].concat(x.alt||[]),3);if(ds.length>=2){var o3=shuf([x.a].concat(ds));y=Object.assign({},x,{t:"mcq",q:x.q+"\n→ 이것은?",o:o3,a:o3.indexOf(x.a)});}}
 else if(rep&&x.t==="mcq"&&!x.tb&&!x.p&&x.o&&x.o.length>=3&&!x.src&&x.o.every(function(o){return mcqStmt(x.q,o);})&&Math.random()<0.4){
  y=Object.assign({},x,{t:"cloze",q:mcqBlank(x.q,x.o[x.a]),a:x.o[x.a],o:x.o.slice(),e:"옳은 문장: "+mcqStmt(x.q,x.o[x.a])+"\n"+(x.e||"")});}
 var xc=x.t==="ox"&&!x.cg?oxCloze(x):null;if(xc)y=xc;
 else if(x.t==="ox"&&!x.cg&&typeof OXP!=="undefined"&&OXP[(x.ou||x.u)+"|"+x.q]){var op=OXP[(x.ou||x.u)+"|"+x.q],T=x.a?x.q:op[0],F=(x.a?[]:[x.q]).concat(op[1]||[]);
  if(T&&F.length){if(Math.random()<0.5)y=Object.assign({},x,{q:T,a:true,e:(x.a?"":"맞아! ")+(x.e||"")});else{var fq=F[Math.floor(Math.random()*F.length)];y=Object.assign({},x,{q:fq,a:false,e:"옳은 문장: "+T+(x.e?"\n"+x.e:"")});}}}
 else if(rep&&x.t==="spot"&&Math.random()<0.35&&!(typeof SPALT!=="undefined"&&SPALT[(x.ou||x.u)+"|"+x.fix])&&(function(){var ws=[x.tk[x.w]].concat((x.vs||[]).filter(function(v){return v[0]===x.w;}).map(function(v){return v[1];})).filter(function(w,j,a){return w!==x.fix&&a.indexOf(w)===j;});return ws.length>=1;})()){var ct2=x.tk.slice();ct2[x.w]="___";var ws2=[x.tk[x.w]].concat((x.vs||[]).filter(function(v){return v[0]===x.w;}).map(function(v){return v[1];})).filter(function(w,j,a){return w!==x.fix&&a.indexOf(w)===j;}).slice(0,3);
  y=Object.assign({},x,{t:"cloze",q:ct2.join(" "),a:x.fix,o:[x.fix].concat(ws2),e:"옳은 문장: "+x.tk.map(function(t,k){return k===x.w?x.fix:t;}).join(" ")+(x.e?"\n"+x.e:"")});}
 else if(false){var ct0=x.tk.slice();ct0[x.w]=x.fix;var vv=[[x.w,x.tk[x.w]]].concat((x.vs||[]).map(function(v){return [v[0],v[1]];}));
  if(Math.random()<0.5)y=Object.assign({},x,{t:"ox",q:ct0.join(" "),a:true,e:x.e||""});else{var v1=vv[Math.floor(Math.random()*vv.length)],tk1=ct0.slice();tk1[v1[0]]=v1[1];var al1=v1[0]===x.w&&typeof SPALT!=="undefined"?((SPALT[(x.ou||x.u)+"|"+x.fix]||{})[x.w]||[]):[];y=Object.assign({},x,{t:"ox",q:tk1.join(" "),a:false,e:"'"+v1[1]+"' → '"+ct0[v1[0]]+"'\n옳은 문장: "+ct0.join(" ")+al1.map(function(a){return "\n또는 '"+tk1[a[0]]+"' → '"+a[1]+"'로 고쳐도 맞아.";}).join("")});}}
 if((y||x).t==="spot"&&typeof SPALT!=="undefined"){var sa=(SPALT[(x.ou||x.u)+"|"+x.fix]||{})[(y||x).w];if(sa){var z0=y||x;y=Object.assign({},z0,{alt:sa,e0:/^옳은 표현:/.test(z0.e||"")?"":(z0.e||""),e:(z0.e||"")+"\n(복수 정답: "+sa.map(function(a){return "'"+z0.tk[a[0]]+"' → '"+a[1]+"'";}).join(", ")+"로 고쳐도 맞아.)"});}}
 if(!y&&x.cg&&Math.random()<0.6)y=cgVar(x);
 if(!y&&x.t==="mcq"&&Math.random()<0.6)y=mcqVar(x);
 if(rep&&x.t==="mcq"&&/(옳은|알맞은) 것은\?$/.test((y||x).q)&&Math.random()<0.6){var sw=["옳은 것은?","알맞은 것은?","바르게 말한 것은?","맞게 설명한 것은?"];y=Object.assign({},y||x,{q:(y||x).q.replace(/(옳은|알맞은) 것은\?$/,sw[Math.floor(Math.random()*sw.length)])});}
 if(!y&&x.t==="match"&&Math.random()<0.6)y=matchVar(x);
 if(!y&&x.t==="drag"&&x.it&&x.it.length>6){var byc={};x.it.forEach(function(t,k){(byc[x.c[k]]=byc[x.c[k]]||[]).push(k);});var nc=Object.keys(byc).length,per=Math.max(2,Math.floor(6/nc)),pk=[];Object.keys(byc).forEach(function(c){pk=pk.concat(shuf(byc[c]).slice(0,per));});pk=shuf(pk);y=Object.assign({},x,{it:pk.map(function(k){return x.it[k];}),c:pk.map(function(k){return x.c[k];})});}
 if(!y)return x;y._i=1;return y;}
/* 같은 문제도 보기·짝 바꿔 내기: 같은 단원 ±2 단원(동시대) 개념 중 같은 종류만 */
function nearUnits(uid,r){var cid=UNIT_OF[uid],out=[],me=unitOf(uid);if(me&&me.sec){COURSES.forEach(function(c){if(c.id===cid)c.units.forEach(function(u){if(u.sec===me.sec)out.push(u.id);});});return out;}COURSES.forEach(function(c){if(c.id!==cid)return;var us=c.units.filter(function(u){return !isIntro(u.id);}),k=-1;us.forEach(function(u,j){if(u.id===uid)k=j;});us.forEach(function(u,j){if(k>=0&&Math.abs(j-k)<=r)out.push(u.id);});});return out;}
var VPOOL={};function varPool(uid){if(VPOOL[uid])return VPOOL[uid];var seen={},out=[];nearUnits(uid,2).forEach(function(u){cgTerms(u).forEach(function(t){if(seen[t.a])return;seen[t.a]=1;out.push({a:t.a,q:t.q,u:u});});});return VPOOL[uid]=out;}
var SUFC=[["mil",/(군|군대|연군|의용대|독립군)$/],["bat",/(전투|대첩)$/],["war",/(사변|사건|전쟁|참변|학살)$/],["mov",/(운동|혁명|항쟁|봉기|의거|투쟁)$/],["gov",/(정부|내각|정권)$/],["pty",/(당)$/],["dip",/(선언|협정|회담|결정|조약|협약|성명)$/],["law",/(법|헌법|법령|령)$/],["sys",/(체제|제도|제)$/],["soc",/(사회)$/],["org",/(기구|기금|은행|기관|원|청)$/],["body",/(위원회|위원단|협의회|회의|연합회|연맹|동맹|단|회)$/],["per",/^[가-힣]{2,4}$/]];
function tCat(a){a=String(a).trim();for(var i=0;i<SUFC.length-1;i++)if(SUFC[i][1].test(a))return SUFC[i][0];var w=a.split(/\s+/);return w.length>1?"x:"+w[w.length-1]:"etc";}
var VSTOP=/^(단체|조직|사건|정부|운동|결성|이후|당시|중심|주도|한국|조선|일본|중국|일제|미국|소련|세력|전쟁|활동|무장|독립|민족|국내|국외|정책|만든|만들|대한|다음|설명|해당|인물|무엇|누구|어디|지역|부대|전투)$/;
function qToks(t){return String(t).split(/[^0-9A-Za-z가-힣]+/).map(function(w){return w.replace(/(에서|으로|에게|까지|부터|은|는|이|가|을|를|의|에|와|과|로|도|만|이다|했다|한)$/,"");}).filter(function(w){return w.length>=3&&!VSTOP.test(w);});}
function safeCand(c,x,used){var txt=String(x.q)+" "+String(x.e||""),tk=qToks(txt);if(txt.indexOf(c.a)>=0)return false;var ca=String(c.a).replace(/\s/g,"");if(used.some(function(o){o=String(o).replace(/\s/g,"");return o===ca||(o.length>=2&&ca.length>=2&&(o.indexOf(ca)>=0||ca.indexOf(o)>=0));}))return false;/* 2.15.1.t9 띄어쓰기만 다른 보기(한국광복군/한국 광복군) 중복 방지 */
 return !tk.some(function(w){return String(c.q).indexOf(w)>=0;});}
function mcqStmt(q,o){q=String(q);o=String(o);if(/\n|옳은|옳지|않은|아닌|틀린|모두|보기|〈|\(가\)|순서|무엇|누구|어디|언제|몇|어느|알맞은|가장|것은\?$/.test(q))return null;if(/^(이|위|아래|밑줄|그) /.test(q)||o.length>14||/[→,()]|[다함음]$/.test(o))return null;var m=q.match(/^(.{4,80}?)(은|는)\?$/);if(!m)return null;var c=o.charCodeAt(o.length-1),bt=c>=0xAC00&&c<=0xD7A3?((c-0xAC00)%28>0):true;return m[1]+m[2]+" "+o+(bt?"이다.":"다.");}
function mcqVar(x){if(x.cg||x.tb||x.p||!x.o||x.o.length<3)return null;var ans=String(x.o[x.a]),cid=UNIT_OF[x.u];if(cid!=="hk"&&cid!=="ss")return null;if(/옳은|옳지|않은|아닌|틀린|모두|보기|〈|순서|해당하지|관계없|거리가/.test(x.q))return null;
 if(!x.o.every(gNameish))return null;var ea=gEnt(cid,ans);if(!ea)return null;
 /* 2.16.0: 오답 1~2개를 생성 엔진으로 교체 — 해설에 나온 보기(함정 설명이 걸린 것)는 그대로 */
 var ex0=String(x.e||""),ds=x.o.map(function(_,k){return k;}).filter(function(k){var ob=String(x.o[k]).replace(/\s*(전투|사건|운동|군|당)$/,"");return k!==x.a&&ex0.indexOf(ob)<0&&ex0.indexOf(String(x.o[k]))<0&&gEnt(cid,x.o[k]);});if(!ds.length)return null;
 var n=Math.random()<0.35&&ds.length>=2?2:1,pk=gPick(ea,{n:n,stem:x.q,ex:x.o});if(!pk.length)return null;var o=x.o.slice();shuf(ds).slice(0,pk.length).forEach(function(k,j){o[k]=pk[j].a;});
 return Object.assign({},x,{o:o});}
function cgVar(x){var id=String(x.id||"");if(!x.ck||x.nw)return null;var term=x.ck[0],me=null;cgTerms(x.u).forEach(function(t){if(t.a===term)me=t;});if(!me)return null;var c0=cgCat(me);if(c0==="etc")return null;
 function nr(z){var t=null;cgTerms(z.u).forEach(function(w){if(w.a===z.a)t=w;});return cgLinked(me,z)||(t&&cgYr(me,t));}
 var pool=shuf(varPool(x.u).filter(function(z){var t=null;cgTerms(z.u).forEach(function(w){if(w.a===z.a)t=w;});return t&&!nr(z)&&cgCat(t)===c0&&z.q!==me.q;}));
 if(x.t==="mcq"&&id.indexOf("|rv|")>0&&x.a===0&&pool.length>=2){var ps=pool.slice(0,2);return Object.assign({},x,{o:[me.q,ps[0].q,ps[1].q],e:"✅ "+me.a+"\n= "+me.q+(me.e?"\n("+me.e+")":"")+"\n\n헷갈리지 말기"+ps.map(function(z){return "\n· "+z.a+": "+z.q;}).join("")});}
 if(x.t==="ox"&&x.a===false&&id.indexOf("|ox|")>0&&pool.length){var tw=pool[0];return Object.assign({},x,{q:"'"+me.a+"' = "+tw.q,ck:[me.a,tw.a],e:"방금 문장의 설명('"+tw.q+"')은 '"+tw.a+"'에 해당해.\n\n✅ "+me.a+"\n= "+me.q+"\n\n헷갈리지 말기\n· "+tw.a+": "+tw.q});}
 return null;}
function matchVar(x){if(x.cg||!x.pairs||x.pairs.length<3)return null;if(x.pairs.length>=5&&Math.random()<0.5)return Object.assign({},x,{pairs:shuf(x.pairs).slice(0,4)});var ps=x.pairs,TD={};cgTerms(x.u).forEach(function(t){TD[t.a]=t.q;});if(ps.filter(function(p){return TD[p[0]]===p[1];}).length<2)return null;if(ps.some(function(p){return /^[0-9.~·\s년월]+$/.test(String(p[1]));}))return null;
 var c0=tCat(ps[0][0]);if(c0==="etc"||!ps.every(function(p){return tCat(p[0])===c0;}))return null;
 var lens=ps.map(function(p){return String(p[1]).length;}),mx0=Math.max.apply(null,lens)+6;
 var used=ps.map(function(p){return p[0];}),pool=shuf(cgTerms(x.u).filter(function(c){return tCat(c.a)===c0&&String(c.q).length<=mx0&&!used.some(function(o){return o===c.a||o.indexOf(c.a)>=0||c.a.indexOf(o)>=0;})&&!ps.some(function(p){return p[1]===c.q||String(p[1]).indexOf(c.a)>=0||String(c.q).indexOf(p[0])>=0;});}));if(!pool.length)return null;
 var np=ps.slice(),n=ps.length>=5&&pool.length>=2?2:1,ix=shuf(ps.map(function(_,k){return k;})).slice(0,n);ix.forEach(function(k,j){np[k]=[pool[j].a,pool[j].q];});
 return Object.assign({},x,{pairs:np,e:(x.e?x.e+"\n":"")+ix.map(function(k,j){return "· "+pool[j].a+": "+pool[j].q;}).join("\n")});}
function isCg(key){key=String(key);return key.indexOf("c:")===0||key.indexOf("b:")===0;}
function isBig(key){return String(key).indexOf("b:")===0;}
/* 중단원 '큰 그림' 레슨(b:uid): 큰 질문 사례 판단·비교표·개념 지도(bank.js BG) 한 레슨 */
function bigPath(uid){var it=BANK.filter(function(x){return x.u===uid&&x.big;});if(!it.length)return [];var o={mcq:0,slot:1};it=it.slice().sort(function(a,b){return (a.kind==="map"?2:o[a.t]||0)-(b.kind==="map"?2:o[b.t]||0);});return [{t:"lesson",items:it}];}
var CGP={};
/* 2.14.1.t6 과목별 카드 데이터(cards.js): 한국사 CK · 통합사회 CKS. 개념학습 카드·도미노·보기 기준은 두 과목 공통 */
function ckData(uid){var c=UNIT_OF[uid];return c==="hk"?(typeof CK!=="undefined"?CK:null):c==="ss"?(typeof CKS!=="undefined"?CKS:null):null;}
function cdC(uid){var c=UNIT_OF[uid];return c==="hk"||c==="ss";}
/* 대단원(섹션): 한국사 u.sec, 통합사회는 단원 이름 앞 로마 숫자(Ⅰ~Ⅴ) */
function secOf(uid){var u=unitOf(uid);if(!u)return null;if(u.sec)return u.sec;if(UNIT_OF[uid]==="ss"){var m=String(u.name||"").match(/^([ⅠⅡⅢⅣⅤ])/);return m?m[1]:null;}return null;}
var CGTM={};function cgTerms(uid){if(CGTM[uid])return CGTM[uid];return CGTM[uid]=cgTerms0(uid);}
function cgTerms0(uid){var r=cgTerms1(uid),sb={};return r.filter(function(t){t._u=uid;var k=cgBase(t.a).replace(/\s/g,"");if(sb[k])return false;sb[k]=1;return true;});}
function cgTerms1(uid){var seen={},out=[];var uu=unitOf(uid);if(uu&&uu.rv)return out;function add(a,q,e){a=String(a||"").trim();q=String(q||"").trim();if(!a||!q||seen[a]||a.length>16||q.length>80||q.length<6||/^[0-9.]+(년|명|월)?$/.test(a)||(UNIT_OF[uid]==="hk"&&/^(만 )?[0-9]/.test(a)&&!/^[0-9]{1,2}·[0-9]{1,2}(·[0-9]{1,2})? ?[가-힣]/.test(a)&&!/^[0-9]{1,2}(선|월|차) [가-힣]{2,}/.test(a))||q.indexOf(a)>=0)return;seen[a]=1;out.push({a:a,q:q,e:e||""});}
 var its=unitItems(uid);its.forEach(function(x){if(x.t==="fill"&&!(x.lv>=2))add(x.a,x.q,x.e);});
 function tok(n){n=String(n||"").trim();return n&&!/[❌⭕✅→=]/.test(n)&&!/^(결과|원인|배경|목적|공통점|차이점?|특징|의의|한계|영향|내용|과정|예시|기준|장점|단점|찬성|반대|참여|불참|이전|이후|남|북|성인|미성년자|예시)$/.test(n);}
 (typeof TRAPS!=="undefined"?TRAPS:[]).forEach(function(t){if(t.u!==uid)return;function its(d){return String(d||"").split(/\s*[·,]\s*/).map(function(w){return w.trim();}).filter(function(w){return w.length>=2;});}function amb(p,o){if(!p)return true;var d=String(p[1]||"");if(/[=+↑↓]/.test(d))return true;if(!o)return false;var A=its(d),B=its(o[1]);return A.some(function(w){return B.indexOf(w)>=0||B.some(function(z){return z.indexOf(w)>=0||w.indexOf(z)>=0;});});}
  if(t.a&&tok(t.a[0])&&!amb(t.a,t.b))add(t.a[0],t.a[1],t.k);if(t.b&&tok(t.b[0])&&!amb(t.b,t.a))add(t.b[0],t.b[1],t.k);});
 var CKU=ckData(uid);if(CKU)CKU.add.forEach(function(r){if(r[0]===uid)add(r[1],r[2],r[3]);});
 if(UNIT_OF[uid]==="hk")its.forEach(function(x){if(x.t!=="mcq"||x.lv>=2||x.p||x.tb||x.src||x.map)return;var m=String(x.q).match(/^(.{6,70}?)(?:은|는|이|가)\?$/);if(!m||/다음|옳은|옳지|않은|틀린|아닌|없는|모두|〈|보기|\(가\)|무엇|누구|어디|언제|몇|순서|어느|알맞은|가장|짝지은|묶은|정리한|바르게|공통점|관계/.test(x.q)||/하는$|한$/.test(m[1]))return;add(x.o[x.a],m[1],x.e);});
 if(CKU){out=out.filter(function(t){return !CKU.drop[uid+"|"+t.a]&&!CKU.drop[t.a];});out.forEach(function(t){var q=CKU.q[uid+"|"+t.a]||CKU.q[t.a];if(q)t.q=q;var e=CKU.e&&(CKU.e[uid+"|"+t.a]||CKU.e[t.a]);if(e!==undefined&&e!==null)t.e=e;});}
 return out;}
function cgBase(a){return String(a).replace(/\([^)]*\)/g,"").replace(/\s+/g," ").trim();}
function cgWords(a){return cgBase(a).split(/[\s·,]+/).map(function(w){return w.replace(/(을|를|은|는|이|가|의|에|와|과|로|으로|한|통한)$/,"");}).filter(function(w){return w.length>=2;});}
var CGLINK=[["국민 직선 5년 단임","대통령 직선제"],["국민 직선 5년 단임","대통령 직선제 개헌"],["국회 간선","국회에서 간접 선출"],["2·4 정치 파동","2·4 파동"],["좌우 합작 7원칙","좌우 합작 위원회"],["부통령 당선","장면 정부"],["남한 농지 개혁","농지 개혁법"]].concat((typeof CKS!=="undefined"&&CKS.link)||[]);
/* 렌더 최적화(2.14.1): 개념마다 정규화 문자열·낱말·2글자 조각을 한 번만 계산하고, 짝 결과도 기억 (판정 결과는 예전과 같음) */
var CGLINKN=CGLINK.map(function(p){return [p[0].replace(/\s/g,""),p[1].replace(/\s/g,"")];}),CGLKID=0,CGLKM={};
function cgLk(t){if(t._lk)return t._lk;return t._lk={id:++CGLKID,A:cgBase(t.a).replace(/\s/g,""),q:String(t.q).replace(/\s/g,""),q0:String(t.q),w:cgWords(t.a),bg:null,bn:0};}
function cgBgr(L){if(!L.bg){var o={},n=0;for(var i=0;i<L.q.length-1;i++){var k=L.q.substr(i,2);if(!o[k]){o[k]=1;n++;}}L.bg=o;L.bn=n;}return L.bg;}
function cgLinked(t,z){if(!t||!z||t===z)return true;var X=cgLk(t),Z=cgLk(z),key=X.id+"|"+Z.id;if(key in CGLKM)return CGLKM[key];return CGLKM[key]=cgLinked0(X,Z);}
function cgLinked0(X,Z){var A=X.A,B=Z.A,tq=X.q,zq=Z.q;if(A===B||(A.length>=2&&B.length>=2&&(A.indexOf(B)>=0||B.indexOf(A)>=0)))return true;
 if(CGLINKN.some(function(p){return (A===p[0]&&B===p[1])||(A===p[1]&&B===p[0]);}))return true;
 if(A.slice(0,2)===B.slice(0,2)){var bq=cgBgr(X),bz=cgBgr(Z),n2=0;for(var k in bq)if(bz[k])n2++;if(n2/Math.max(1,X.bn+Z.bn-n2)>=0.3)return true;}
 if(A.length>=2&&zq.indexOf(A)>=0)return true;if(B.length>=2&&tq.indexOf(B)>=0)return true;
 function hit(ws,txt){var c=0;for(var i=0;i<ws.length;i++)if(txt.indexOf(ws[i])>=0)c++;return c;}
 var wa=X.w,wb=Z.w;if(wb.length&&hit(wb,X.q0)>=Math.min(2,wb.length))return true;if(wa.length&&hit(wa,Z.q0)>=Math.min(2,wa.length))return true;return false;}
function cgYr(t,z){var Y=/1[89][0-9]{2}|20[0-9]{2}/g,a=(String(t.a).match(Y)||[]),b=(String(z.q).match(Y)||[]),c=(String(z.a).match(Y)||[]),d=(String(t.q).match(Y)||[]);function clash(x,y){return x.length&&y.length&&!x.some(function(v){return y.indexOf(v)>=0;});}return clash(a,b)||clash(c,d);}
/* 개념 종류: 설명 끝말(무엇을 묻는지) + 개념 이름 끝말을 같이 봄. 오답 짝·보기는 둘 다 같은 것끼리만 */
var CGC=[["flow",/(흐름|줄기)$/],["stat",/(지수|지표|비율|부양비|연령|나이|성장률|증가율|비중|계수|인구 비|률|율)$/],["tech",/(기법|분석법|예측법|시나리오|델파이|기술 영향 평가)$/],["why",/(이유|원인|배경|계기|결과|영향|목적|까닭)$/],["slo",/(구호|표어)$/],["how",/(방식|방법|형태|구조|모습|성격|특징|내용|정책 방향)$/],["time",/(때|시기|해|날짜|연도)$/],
 ["per",/(지휘관|인물|사람|대통령|부통령|지도자|총리|장군|의사|열사|선생|총재|후보|위원장|의장|수상|주석|부주석|총사령관|사령관|총대장|학생|재단사|언론인|기업인|노동자|단원|대표|대장|정치인|운동가|독립운동가|사상가|학자)$/],
 ["pl",/(지역|곳|땅|섬|도시|지방|고개|강|산|항구|공원)$/],["na",/(국가|나라|정권)$/],["bat",/(전투|대첩)$/],["mtg",/(회의|회담|총회|소총회)$/],
 ["ev",/(전쟁|사건|사변|운동|혁명|항쟁|참변|학살|봉기|의거|시위|파업|정변|변|사태|파동|투쟁|암살|작전|후퇴|철수)$/],
 ["tr",/(조약|협정|각서|합의|합의서|조치)$/],["dec",/(선언|성명|독트린|강령|원칙|공약|담화|발언|선포)$/],["law",/(법|법령|헌법|령|조례)$/],
 ["pol",/(정책|제도|개혁|계획|체제|사업|통치|정치)$/],["army",/(군|군대|연군|의용대|의용군|광복군|독립군|부대|유격대|대)$/],["pty",/(정당|당)$/],
 ["gov",/(정부|내각|공화국|군정|군정청)$/],["org",/(단체|조직|기구|세력|위원회|위원단|협의회|기관|회|단|연맹|동맹|결사|회의소|은행)$/]];
function cgKind(str){str=String(str||"").replace(/\([^)]*\)/g,"").replace(/[.\s]+$/,"").trim();for(var i=0;i<CGC.length;i++)if(CGC[i][1].test(str))return CGC[i][0];return "";}
function catOK(t,z){var a=cgCat(t),b=cgCat(z);if(a===b)return a!=="etc";if(a==="etc"||b==="etc")return false;var A=a.split("/"),B=b.split("/");return (A[1]===B[1]&&A[1]!=="?"&&(A[0]==="?"||B[0]==="?"))||(A[0]===B[0]&&A[0]!=="?"&&(A[1]==="?"||B[1]==="?"));}
function cgCat(t){if(t._c)return t._c;var q=String(t.q||"");if(/ · /.test(q))q="";var a=String(t.a||t.n||""),dc=cgKind(q),nc=cgKind(a);
 if(!dc&&/^[가-힣]{2,4}(·[가-힣]{2,4})*$/.test(a)&&/(대통령|부통령|인물|지도자|총리|주석|위원장|후보|의장|단원|장군|열사|사람)(은|는|이|가|을|를|이다|이야)?[.?]?$/.test(q.replace(/\([^)]*\)/g,"").trim()))dc="per";
 if(dc==="per")nc="";if(nc==="why")nc="";var c=(dc||nc)?(dc||"?")+"/"+(nc||"?"):"etc";return t._c=c;}

/* 개관(탑다운) 개념학습: ① "이 때문에 어떻게 됐을까?"로 흐름을 하나씩 이어 간 뒤 순서 배열 ② 흐름 이름 고르기·짝 → 순서 배열. OX 없음 */
function ovItems(uid){return BANK.filter(function(x){return x.u===uid;});}
/* 2.14.1 개관 개념학습(희성): ① 흐름을 원인→결과로 따라가며 흐름마다 이름 붙이기(5개 중 고름, 채점 안 함) ② 내가 붙인 이름으로 흐름 틀 잡기(설명·시기·순서) */
function ovCg(uid){var F=(typeof OVF!=="undefined"&&OVF[uid])||[],it=ovItems(uid);function cp(x,k){return Object.assign({},x,{cg:1,id:"cg|"+uid+"|"+k+"|"+x.id});}
 /* 희성: 글로 알려 주고 이름 붙이기는 수동적 → "그다음 어떻게 됐을까?"로 다음 흐름을 예상해 고르게 한 뒤, 고른 흐름에 이름 붙이기 */
 var OVI={v1:"1910년 일제가 우리나라를 강제로 차지했어.",v2:"1945년 8월 일제가 연합국에 항복했어.",v3:"1953년 정전 협정으로 6·25 전쟁의 총성이 멎었어."};
 var s1=[],s2=[];F.forEach(function(f,fi){var ch=it.filter(function(x){return x.ovc&&x.flw===f.id;});
  var lead=fi===0?(OVI[uid]||""):"지난 흐름: 「"+F[fi-1].s+"」",ds=shuf(F.filter(function(g){return g!==f&&g!==F[fi-1];})).slice(0,3).map(function(g){return g.s;}),op=shuf([f.s].concat(ds));
  /* 2.17.1.t15 섹션 첫 흐름은 아는 게 없어 예상이 찍기 → 카드 먼저(예상 문제 없음). 이름 후보에 나오는 용어는 카드에 미리 보여 줌 */
  if(fi>0)s1.push({u:uid,t:"mcq",cg:1,ftl:{u:uid,i:fi,q:1},g:f.id+"x",q:"그다음엔 어떤 흐름으로 이어졌을까? (위 띠의 ❓ 자리)",o:op,a:op.indexOf(f.s),e:"["+f.per+"] "+f.s+"\n다음 화면에서 자세히 볼게.",ck:[f.s],id:"cg|"+uid+"|px|"+f.id});
  var fct=f.ch.map(function(c){return c[1];}),ctx=(f.d+" "+fct.join(" ")+" "+f.s).replace(/\s/g,""),tms=[];f.nm.forEach(function(n){n.split(/(?:와|과|및)\s+|\s*·\s*(?![0-9])/).forEach(function(t){t=t.trim();if(t.length<3||/년대|이후|직전|앞둔|시작|준비$|^광복$|대립$|논쟁$|갈등$|동원$|분화$/.test(t)||/^[0-9]+$/.test(t))return;if(ctx.indexOf(t.replace(/\s/g,""))<0&&tms.indexOf(t)<0)tms.push(t);});});
  var chn=f.ch.map(function(c){var q0=String(c[0]),cz=q0.replace(/\s*(그래서|그러자|그러면|그럼)?[^.?!]*\?\s*$/,"").trim();return [cz||q0,c[1]];});
  s1.push({u:uid,t:"learn",cg:1,dt:1,ftl:{u:uid,i:fi},flw0:f.id,chn:chn,bd:OVB[f.id]||null,lh:"🧭 흐름 자세히 보기",w:f.per+"의 흐름",d:f.d,facts:fct,tms:tms.slice(0,5),ex:f.s,id:"cg|"+uid+"|fc|"+f.id});
  var bd=OVB[f.id];if(bd){var oth=F.filter(function(g){return g!==f&&OVB[g.id];}).map(function(g){return OVB[g.id][0];});var bo=shuf([bd[0]].concat(shuf(oth).slice(0,3)));var bl=function(b){return b[1]+" ("+b[0]+")";};
   s2.push({u:uid,t:"mcq",cg:1,g:f.id+"b",q:"이 흐름("+f.per+")의 문을 연 사건은?\n\n「"+f.s+"」",o:bo.map(bl),a:bo.indexOf(bd[0]),e:"🚩 "+bl(bd[0])+" → 이 사건을 계기로 "+f.per+"의 흐름이 시작됐어."+(bd.length>1?"\n이 흐름 안의 큰 사건: "+bd.slice(1).map(bl).join(", "):""),ck:[bd[0][1]],id:"cg|"+uid+"|bd|"+f.id});}
  s1.push({u:uid,t:"mcq",cg:1,pick:1,ftl:{u:uid,i:fi,nm:1},flw:f.id,q:(fi?"방금 찾은":"방금 본")+" 흐름에 이름을 붙여 봐!\n\n["+f.per+"] "+f.s,o:f.nm.concat([PICK_ETC]),a:0,e:"",id:"cg|"+uid+"|nm|"+f.id});
  ch.forEach(function(x){s2.push(cp(x,"ch2"));});});
 var dyn=it.filter(function(x){return x.flq;});F.forEach(function(f){dyn.filter(function(x){return x.flq==="nd"&&x.flw===f.id;}).forEach(function(x){s2.push(cp(x,"fl"));});});
 shuf(dyn.filter(function(x){return x.flq==="np";})).slice(0,2).forEach(function(x){s2.push(cp(x,"fl"));});
 var no=dyn.filter(function(x){return x.flq==="no";})[0];s2=shuf(s2);if(no)s2.push(cp(no,"fl"));
 return [{t:"lesson",intro:1,cg:1,n:1,of:2,name:"흐름 따라가며 이름 붙이기",items:s1},{t:"lesson",intro:1,cg:1,n:2,of:2,name:"내가 붙인 이름으로 틀 잡기",items:s2}];}
var PICK_ETC="직접 입력";
/* 이름 붙이기 5번째 = 직접 입력칸(항상 보임). 입력칸을 누르거나 쓰면 그 칸이 선택됨 */
function pickEtc(x,qa,chk){var k0=x.o.indexOf(PICK_ETC);if(k0<0)return;var ob=null;qa.querySelectorAll(".opt").forEach(function(b){if(b.textContent.trim().replace(/^\d+/,"").trim()===PICK_ETC)ob=b;});if(!ob)return;ob.parentNode.appendChild(ob);qa.querySelectorAll(".opt .onum").forEach(function(n,j){n.textContent=j+1;});
 var w=$('<div class="opt pkopt"><input class="inp pkin" id="pkin" maxlength="30" placeholder="직접 입력 (30자까지)" autocomplete="off"></div>');ob.parentNode.replaceChild(w,ob);qa.appendChild(w);var inp=w.querySelector("input");
 function sel(){if(L.state!=="ask")return;qa.querySelectorAll(".opt").forEach(function(z){z.classList.remove("sel");});w.classList.add("sel");L.sel=k0;chk.disabled=!inp.value.trim();}
 inp.addEventListener("focus",sel);inp.addEventListener("input",sel);w.addEventListener("click",function(){sel();try{inp.focus();}catch(e){}});
 qa.querySelectorAll(".opt").forEach(function(b){if(b!==w)b.addEventListener("click",function(){w.classList.remove("sel");});});L.pkin=inp;}
/* 흐름 이름 바꾸기(희성): 학습 탭 버튼 → 흐름마다 후보 칩 + 직접 입력(30자). 바꾸면 바로 저장·동기화 */
function flowSheet(){var vs=course().units.filter(function(u){return OVF[u.id];}),h='<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct">🧭 흐름 이름 바꾸기</div><div class="small" style="margin:4px 0 10px">개관에서 붙인 흐름 이름을 바꿀 수 있어. 바꾼 이름은 문제에 바로 나와.</div><div class="flrs">';
 vs.forEach(function(u){h+='<div class="flsec">'+esc(u.title)+'</div>';OVF[u.id].forEach(function(f){var cur=flName(f);h+='<div class="flrow" data-f="'+f.id+'"><div class="flper">['+esc(f.per)+'] '+esc(f.s)+'</div><div class="chips">'+f.nm.map(function(n){return '<button class="cchip2 flc'+(n===cur?' sel':'')+'" data-n="'+esc(n)+'">'+esc(n)+'</button>';}).join("")+'</div><input class="inp flin" maxlength="30" placeholder="직접 입력 (30자까지)" value="'+(f.nm.indexOf(cur)<0?esc(cur):'')+'"></div>';});});
 h+='</div><button class="btn" id="fldone" style="margin-top:12px">완료</button></div></div>';var sh=$(h);document.body.appendChild(sh);
 function setN(fid,n){n=String(n||"").trim().slice(0,30);if(!n)return;S.flowNm=S.flowNm||{};S.flowNm[fid]=n;S.flowAt=Date.now();save();try{syncUp();}catch(e){}}
 sh.querySelectorAll(".flrow").forEach(function(r){var fid=r.getAttribute("data-f"),inp=r.querySelector(".flin");r.querySelectorAll(".flc").forEach(function(c){c.onclick=function(){r.querySelectorAll(".flc").forEach(function(z){z.classList.remove("sel");});c.classList.add("sel");inp.value="";setN(fid,c.getAttribute("data-n"));};});
  inp.addEventListener("input",function(){if(inp.value.trim())r.querySelectorAll(".flc").forEach(function(z){z.classList.remove("sel");});});
  inp.addEventListener("change",function(){if(inp.value.trim()){r.querySelectorAll(".flc").forEach(function(z){z.classList.remove("sel");});setN(fid,inp.value);}});});
 function close(){sh.querySelectorAll(".flin").forEach(function(i){i.dispatchEvent(new Event("change"));});sh.remove();if(TAB==="learn")learn();}
 sh.querySelector(".shx").onclick=close;sh.querySelector("#fldone").onclick=close;sh.onclick=function(e){if(e.target===sh)close();};}
function flowById(id){var r=null;if(typeof OVF==="undefined")return r;Object.keys(OVF).forEach(function(v){OVF[v].forEach(function(f){if(f.id===id)r=f;});});return r;}
function flName(f){return (S.flowNm||{})[f.id]||f.nm[0];}
/* 흐름 이름 문제를 화면에 낼 때 만듦(내가 고른 이름 넣기) */
function perRng(p,v){p=String(p);var ys=(p.match(/[0-9]{4}/g)||[]).map(Number),end=v==="v1"?1945:v==="v2"?1953:2030;if(!ys.length)return null;var a=ys[0],b=ys.length>1?ys[ys.length-1]:ys[0];
 if(/^[0-9]{4}년대/.test(p)&&ys.length===1){b=a+9;if(/전반/.test(p))b=a+5;if(/후반/.test(p))a+=5;}if(/이후/.test(p))b=end;return [a,b];}
function perOv(p,q,v){var A=perRng(p,v),B=perRng(q,v);if(!A||!B)return 0;return Math.max(0,Math.min(A[1],B[1])-Math.max(A[0],B[0])+1);}
function flInst(x){var f=flowById(x.flw),v=x.u,F=OVF[v]||[];if(x.flq==="no"){var nm=F.map(flName);return Object.assign({},x,{q:"네가 붙인 흐름 이름을 시간 순서대로 놓아 봐",it:nm,oh:"먼저 온 흐름부터 탭!",e:F.map(function(g){return "["+g.per+"] "+flName(g)+" = "+g.s;}).join("\n"),_i:1});}
 if(!f)return Object.assign({},x,{_i:1});var oth=shuf(F.filter(function(g){return g!==f;})).slice(0,3);
 if(x.flq==="nd"){var o=shuf([f].concat(oth));return Object.assign({},x,{q:"네가 '"+flName(f)+"'(이)라고 이름 붙인 흐름은?",o:o.map(function(g){return g.s;}),a:o.indexOf(f),e:"["+f.per+"] "+flName(f)+"\n= "+f.d,_i:1});}
 /* 2.16.0: 시기가 2년 넘게 겹치는 흐름(1930년대 이후 ⊃ 1940년대 전반)은 시기 보기로 안 씀 → 정답이 둘로 읽히지 않게 */
 var oth2=F.filter(function(g){return g!==f&&perOv(g.per,f.per,v)<2;});oth=shuf(oth2).slice(0,3);
 var o2=shuf([f].concat(oth));return Object.assign({},x,{q:"네가 붙인 '"+flName(f)+"' 흐름은 언제일까?",o:o2.map(function(g){return g.per;}),a:o2.indexOf(f),e:"["+f.per+"] "+flName(f)+" = "+f.s,_i:1});}
/* 파트 레슨 연계: '이 개념은 네가 붙인 흐름 중 어디?' (그 섹션 흐름에 이름을 2개 이상 붙였을 때) */
function flLink(uid){if(typeof FLOWU==="undefined"||!FLOWU[uid]||UNIT_OF[uid]!=="hk")return null;var f=FLOWU[uid],F=OVF[f.v],nm=S.flowNm||{};if(F.filter(function(g){return nm[g.id];}).length<2)return null;
 var T=cgTerms(uid).filter(function(t){return t.a.length>=2&&t.a.length<=14&&!/^[0-9]/.test(t.a);});if(!T.length)return null;var t=T[Math.floor(Math.random()*T.length)];
 var oth=shuf(F.filter(function(g){return g!==f;})).slice(0,3),o=shuf([f].concat(oth));
 return {u:uid,t:"mcq",flk:1,id:"fl|"+uid+"|"+t.a,q:"'"+t.a+"'은(는) 네가 이름 붙인 흐름 중 어디에 속할까?",o:o.map(flName),a:o.indexOf(f),e:"🧭 "+t.a+" → ["+f.per+"] "+flName(f)+"\n("+f.s+")\n'"+t.a+"' = "+t.q,_i:1};}
/* 개념학습 OX 자리 → 카드 골라 문장 완성: 그 단원의 옳은 문장(OX 참·'~은?' 고르기 정답 문장)에서 개념 이름을 빈칸으로. 없으면 '___: 뜻' */
function cgSent(uid,t,oth,intro,okS){var c0=cgCat(t),PS={};cxPeople(UNIT_OF[uid]).forEach(function(p){PS[p[0]]=1;});var tp=!!PS[t.a],SSU=UNIT_OF[uid]==="ss",ds=oth.filter(function(z){return z.a!==t.a&&!!PS[z.a]===tp&&(SSU?okSS(t,z):(c0==="etc"||catOK(t,z)))&&String(z.a).indexOf(t.a)<0&&t.a.indexOf(z.a)<0;}).map(function(z){return z.a;}).filter(function(n,j,a){return a.indexOf(n)===j;}).slice(0,3);if(ds.length<2)return null;
 var cands=[];BANK.forEach(function(x){if(x.u!==uid)return;var st=null;if(x.t==="ox"&&x.a===true)st=String(x.q);else if(x.t==="mcq"&&x.o&&String(x.o[x.a])===t.a)st=mcqStmt(x.q,x.o[x.a]);if(!st||st.length>90||/\n/.test(st))return;var k=st.indexOf(t.a);if(k<0||st.indexOf(t.a,k+1)>=0||/[가-힣A-Za-z0-9]$/.test(st.slice(0,k))||!CLZP.test(st.slice(k+t.a.length)))return;if(ds.some(function(d){return st.indexOf(d)>=0;}))return;if(okS&&!okS(st))return;cands.push(st.slice(0,k)+"___"+st.slice(k+t.a.length));});
 var q=intro||!cands.length?"___ : "+t.q:cands[hsh(t.a)%cands.length];var pre0=q.split("___")[0];if(pre0)ds=ds.filter(function(d){return !alsoTrue(pre0,d);});else{var post0=q.split("___")[1]||"";ds=ds.filter(function(d){return !alsoTrueP(post0,d);});}if(ds.length<2&&pre0)q="___ : "+t.q;return {u:uid,t:"cloze",cg:1,q:q,a:t.a,o:[t.a].concat(ds),ck:[t.a]};}
/* 한국사 개념 시간 순서: 설명·해설·이름에 나오는 가장 이른 연도(없으면 앞 개념 연도)로 안정 정렬 */
var YR=/(1[89][0-9]{2}|20[0-2][0-9])(?:(?:년\s*|\.\s*)([0-9]{1,2})(?:월|\.))?/g;
function yNums(tx){var r=[],m;YR.lastIndex=0;while((m=YR.exec(String(tx)))){var y=+m[1],mo=m[2]?+m[2]:0;r.push(y+(mo>=1&&mo<=12?mo/100:0.065));}return r;}
function cgYear(t){if(t._y!==undefined)return t._y;var CKY=t._u?ckData(t._u):(typeof CK!=="undefined"?CK:null),cy=CKY&&CKY.y&&(CKY.y[(t._u||"")+"|"+t.a]||CKY.y[t.a]);if(cy)return t._y=cy;var ya=yNums(t.a);if(ya.length)return t._y=ya[0];
 var rel=[];(t._u?unitItems(t._u):[]).forEach(function(x){var tx=[x.q,x.e,x.a,(x.o||[]).join(" ")].join(" ");if(tx.indexOf(t.a)<0)return;var k=tx.indexOf(t.a),m=yNums(tx.slice(Math.max(0,k-18),k+t.a.length+24));if(m.length)rel.push(m[0]);});rel.sort(function(a,b){return a-b;});var med=rel.length?rel[Math.floor(rel.length/2)]:null;
 var yq=yNums(t.q);if(yq.length){if(med==null)return t._y=yq[0];return t._y=yq.slice().sort(function(a,b){return Math.abs(a-med)-Math.abs(b-med);})[0];}return t._y=med;}
function cgChrono(T){var ys=T.map(cgYear),a=T.map(function(t,i){var y=ys[i];if(y==null){for(var j=i-1;j>=0&&y==null;j--)y=ys[j];for(var j2=i+1;j2<T.length&&y==null;j2++)y=ys[j2];}return {t:t,y:y||0,i:i};});return a.sort(function(p,q){return p.y-q.y||p.i-q.i;}).map(function(z){return z.t;});}
/* 새 개념 '자세히' 카드: 뜻 + 언제 + 그 단원 문제에서 찾은 관련 사실(옳은 문장) 최대 3개 + 해설 */
function cgFacts(uid,t){var out=[],seen={};seen[String(t.q).replace(/\s/g,"")]=1;unitItems(uid).forEach(function(x){if(out.length>=3||x.lv>=3)return;var st=null;if(x.t==="ox"&&x.a===true)st=String(x.q);else if(x.t==="mcq"&&x.o&&!/않은|아닌|틀린/.test(x.q)&&String(x.o[x.a])===t.a)st=mcqStmt(x.q,x.o[x.a]);else if(x.t==="mcq"&&x.o&&!/않은|아닌|틀린|모두/.test(x.q)&&String(x.q).indexOf(t.a)>=0&&/옳은|알맞은/.test(x.q)&&String(x.o[x.a]).length<=60)st=String(x.o[x.a]);
  if(!st||st.length>90||/\n|___/.test(st))return;if((x.t==="ox"||x.t==="mcq")&&String(st).indexOf(t.a)<0&&!(x.t==="mcq"&&String(x.q).indexOf(t.a)>=0))return;var k=st.replace(/\s/g,"");if(seen[k])return;seen[k]=1;out.push(st);});return out;}
function cgCard(uid,t,id,ok){if(UNIT_OF[uid]==="ss")return cgCardSS(uid,t,id,ok);var y=cgYear(t),k=cardKind(t),C=typeof CK!=="undefined"?CK:{d:{},s:{},pd:{}},nm=cgBase(t.a),det=C.d[uid+"|"+t.a]||C.d[t.a]||"",sr=C.s[uid+"|"+t.a]||C.s[t.a]||null,fs=cgFacts(uid,t).filter(function(f){return (!ok||ok(f))&&String(f).replace(/\s/g,"")!==det.replace(/\s/g,"");});
 var ex=t.e||"";if(ok&&!ok(ex))ex="";if(det&&ex&&det.indexOf(ex.replace(/^→\s*/,""))>=0)ex="";
 var o={u:uid,t:"learn",cg:1,dt:1,kd:k,w:t.a,d:det||t.q,ex:ex,yr:y&&/1[89][0-9]{2}|20[0-2][0-9]/.test(String(t.q+t.a))?yrTxt(y):null,yy:y,facts:fs.slice(0,det?2:3),src:sr,sk:sr&&C.sk?(C.sk[uid+"|"+t.a]||C.sk[t.a]||null):null,ck:[t.a],id:id,ckey:C.d[uid+"|"+t.a]?uid+"|"+t.a:(k==="p"?nm:t.a)};
 if(k==="p"){o.now=t.q;o.d="";var pd=C.pd[nm]||[];o.deeds=pd.filter(function(p){return y==null||beforeY(p[0],y);}).sort(function(a,b){return b[0]-a[0];}).map(function(p){return [yrTxt(p[0]),p[1]];});o.yr=y&&/1[89][0-9]{2}|20[0-2][0-9]/.test(String(t.q))?yrTxt(y):null;o.facts=[];}
 return o;}
/* 통합사회 카드: 연도 대신 배운 순서(단원 순서). 인물은 방금 문제에서 물어본 내용을 크게 + 앞 단원에서 배운 주장·한 일을 최근 것부터 */
function ssShort(uid){var u=unitOf(uid);return u?String(u.name).split(" · ")[0]:"";}
function ssDeeds(uid,nm){var C=typeof CKS!=="undefined"?CKS:{pd:{}},u0=uOrd(uid),r=[],seen={};(C.pd[nm]||[]).forEach(function(p){if(uOrd(p[0])<u0&&!seen[p[1]]){seen[p[1]]=1;r.push([p[0],p[1]]);}});
 COURSES.forEach(function(c){if(c.id!=="ss")return;c.units.forEach(function(u){if(uOrd(u.id)>=u0)return;cgTerms(u.id).forEach(function(z){if(cgBase(z.a)===nm&&cardKind(z)==="p"&&!seen[z.q]){seen[z.q]=1;r.push([u.id,z.q]);}});});});
 return r.sort(function(a,b){return uOrd(b[0])-uOrd(a[0]);}).map(function(p){return [ssShort(p[0]),p[1]];});}
function cgCardSS(uid,t,id,ok){var k=cardKind(t),C=typeof CKS!=="undefined"?CKS:{d:{},s:{},pd:{}},nm=cgBase(t.a),det=C.d[uid+"|"+t.a]||C.d[uid+"|"+nm]||C.d[t.a]||"",sr=C.s[uid+"|"+t.a]||C.s[uid+"|"+nm]||C.s[t.a]||null,fs=cgFacts(uid,t).filter(function(f){return (!ok||ok(f))&&String(f).indexOf(nm)>=0&&!/\([가-하]\)/.test(f)&&String(f).replace(/\s/g,"")!==det.replace(/\s/g,"");});
 var ex=t.e||"";if(ok&&!ok(ex))ex="";if(det&&ex&&det.replace(/\s/g,"").indexOf(ex.replace(/^→\s*/,"").replace(/\s/g,""))>=0)ex="";
 var o={u:uid,t:"learn",cg:1,dt:1,kd:k,w:t.a,d:det||t.q,ex:ex,yr:null,yy:uOrd(uid),facts:fs.slice(0,det?2:3),src:sr,sk:sr&&C.sk?(C.sk[uid+"|"+t.a]||C.sk[t.a]||null):null,ck:[t.a],id:id,ckey:k==="p"?nm:uid+"|"+t.a};
 if(k==="p"){o.now=t.q;o.d=det;o.deeds=ssDeeds(uid,nm);o.facts=[];}
 return o;}
function monOf(y){var f=Math.round((y%1)*1000);if(f===65||f===0)return 0;var m=Math.round(f/10);return m>=1&&m<=12?m:0;}
function beforeY(a,b){var fa=Math.floor(a),fb=Math.floor(b);if(fa!==fb)return fa<fb;var ma=monOf(a),mb=monOf(b);return ma>0&&mb>0&&ma<mb;}
function yrTxt(y){var m=monOf(y);return Math.floor(y)+"년"+(m>=1&&m<=12?" "+m+"월":"");}
/* 2.14.1.t4 카드 종류: p 인물 · e 사건 · d 문서 · c 개념 (bank의 cards.js CK.k가 먼저) */
var KW={p:"인물",e:"사건",d:"문서",c:"개념",s:"제도",o:"기관·단체"},KWJ={p:"인물은",e:"사건은",d:"문서는",c:"개념은",s:"제도는",o:"기관·단체는"};
/* 통합사회 카드 종류(희성: 고유명사·일반명사 구분) — cards.js CKS.k가 먼저, 없으면 이름 끝말로 */
function cardKindSS(t){var a=cgBase(t.a),C=typeof CKS!=="undefined"?CKS:{k:{},pd:{}},k=C.k[(t._u||"")+"|"+t.a]||C.k[t.a]||C.k[a]||"";
 if(!k&&C.pd[a])k="p";
 if(!k&&/(선언|헌장|협약|협정|의정서|규약|헌법|법률|법)$/.test(a))k="d";
 if(!k&&/(제도|정책|심판|조치|청구|청원|보험|부조|누진세|부담금|표시제|근무제|계획)$/.test(a))k="s";
 return t._k=k||"c";}
function cardKind(t){if(t._k)return t._k;if(t._u&&UNIT_OF[t._u]==="ss")return cardKindSS(t);var a=cgBase(t.a),k=(typeof CK!=="undefined"&&(CK.k[t.a]||CK.k[a]))||"";
 if(!k&&(/^per\//.test(cgCat(t))||(typeof CK!=="undefined"&&CK.pd[a])))k="p";
 if(!k&&/(사건|사태|운동|혁명|항쟁|전쟁|전투|시위|의거|파동|정변|작전|후퇴|철수|투쟁|총파업|선거|총선거|개헌|회담|사변|참전|파병|학살|암살|대회|피격)$/.test(a))k="e";
 if(!k&&/(선언|성명|각서|메모|협정|조약|헌법|헌장|강령|공약|원칙|합의서|합의|법|독트린|결의|지침|읍고함|9개 항)$/.test(a))k="d";
 return t._k=k||"c";}
/* 보기 고르는 세부 종류(희성: 같은 섹션 안에서 종류가 먼저, 종류가 같으면 가까운 시대) */
function cgFine(t){if(t._f)return t._f;if(t._u&&UNIT_OF[t._u]==="ss"){var CF=typeof CKS!=="undefined"&&CKS.f||{};return t._f=cardKind(t)+":"+(CF[t._u+"|"+t.a]||CF[t.a]||CF[cgBase(t.a)]||"-");}var k=cardKind(t),a=cgBase(t.a),q=String(t.q),f=k;
 if(k==="p")f+=/(대통령|부통령|후보|총리|수상|주석|의장|위원장|총재|정치인|지도자|장관|총장)/.test(q)?"pol":/(지휘관|사령관|장군|대장|군인)/.test(q)?"mil":/(학생|노동자|재단사|언론인|기업인|대생|청년)/.test(q)?"civ":/(단원|의거|열사|의사|독립운동|운동가)/.test(q)?"ind":"";
 else if(k==="e")f+=/(시위|항쟁|의거|혁명|운동|봉기|투쟁|파업|대회)$/.test(a)?"m":/(전쟁|전투|작전|후퇴|철수|파병|참전|수복|사변|상륙)$/.test(a)?"w":/(개헌|선거|총선거|정변|조치|회담|회의|협상|이관|교체|유신|확대)$/.test(a)?"p":/(파동|위기)$/.test(a)&&!/정치/.test(a)?"x":"r";
 else if(k==="d")f+=/(선언|성명|읍고함|발언)$/.test(a)?"dec":/헌법$/.test(a)?"con":/(강령|공약|원칙|헌장)$/.test(a)?"prog":/(법|법령)$/.test(a)?"law":/(조약|협정|각서|메모|합의서|합의)$/.test(a)?"tr":"x";
 else{var cc=cgCat(t).split("/");f+=(cc[1]&&cc[1]!=="?")?cc[1]:cc[0];}
 return t._f=f;}
function uOrd(uid){var r=-1;COURSES.forEach(function(c){c.units.forEach(function(u,i){if(u.id===uid)r=i;});});return r;}
function rankD(t,r,kn){if(t._u&&UNIT_OF[t._u]==="ss")return rankSS(t,r,kn);var f0=cgFine(t),y0=cgYear(t),u0=uOrd(t._u);return r.map(function(z){var y=cgYear(z),fu=t._u&&z._u&&uOrd(z._u)>u0?1:0;return {z:z,s:(cgFine(z)===f0?0:1000)+fu*300+(y0!=null&&y!=null?Math.abs(y-y0):150)+(kn&&kn.indexOf(z)>=0?-8:0)+Math.random()*4};}).sort(function(a,b){return a.s-b.s;}).map(function(o){return o.z;});}
function rankSS(t,r,kn){var f0=cgFine(t),g0=f0.split(":")[1],k0=cardKind(t),u0=uOrd(t._u);return r.map(function(z){var f=cgFine(z),g=f.split(":")[1],u=uOrd(z._u);return {z:z,s:(g0!=="-"&&g===g0?0:f===f0?600:cardKind(z)===k0?1000:2000)+(u>u0?300:0)+Math.abs(u-u0)*40+(kn&&kn.indexOf(z)>=0?-8:0)+Math.random()*4};}).sort(function(a,b){return a.s-b.s;}).map(function(o){return o.z;});}
/* 통합사회 보기 후보: 같은 대단원 + 같은 카드 종류. 세부 종류가 정해진 개념은 같은 세부 종류가 있으면 그것만 */
function okSS(t,z){if(cardKind(z)!==cardKind(t)||secOf(z._u)!==secOf(t._u))return false;return true;}
/* 도미노 순서(희성): 설명에 다른 개념 이름이 나오면 그 개념을 먼저 배우게. 인물 이름은 따지지 않음(인물 카드는 한 일을 쌓아 감) */
/* 이 단원보다 뒤 단원에서 처음 나오는 개념 이름(카드 '알아 두기'·인과 문제에 이게 나오면 안 씀) */
var CGGEN={"비상계엄":1,"대한민국":1,"민주당":1,"국회":1,"부산":1,"광주":1,"판문점":1,"낙동강":1,"한류":1,"군사 위원회":1,"민주 공화국":1,"석유 파동":1},LATU={};
function laterU(uid){if(LATU[uid])return LATU[uid];var c=UNIT_OF[uid],u0=uOrd(uid),before={},later={},GEN=c==="ss"?((typeof CKS!=="undefined"&&CKS.gen)||{}):CGGEN;COURSES.forEach(function(cc){if(cc.id!==c)return;cc.units.forEach(function(u,i){cgTerms(u.id).forEach(function(t){var a=cgBase(t.a);if(cardKind(t)==="p"||a.length<3||GEN[a])return;if(i<=u0)before[a]=1;else later[a]=1;});});});
 return LATU[uid]=Object.keys(later).filter(function(a){return !before[a];});}
function cgDomino(T){var n=T.length,nm=T.map(function(t){return cgBase(t.a);}),kd=T.map(cardKind),pre=T.map(function(){return [];});
 function stem(s){var m=s.replace(/\s*(전투|사건|사태|운동|혁명|항쟁|시위|의거)$/,"");return m!==s&&m.length>=3?m:null;}
 T.forEach(function(t,i){var q=String(t.q),CKP=t._u?ckData(t._u):(typeof CK!=="undefined"?CK:null),ex=(CKP&&CKP.pre&&(CKP.pre[t._u+"|"+t.a]||CKP.pre[t.a]))||[];T.forEach(function(z,j){if(i===j||kd[j]==="p")return;var a=nm[j];if(a.length<2||a===nm[i]||nm[i].indexOf(a)>=0)return;var sm=stem(a);if(q.indexOf(a)>=0||(sm&&q.indexOf(sm)>=0)||ex.indexOf(z.a)>=0||ex.indexOf(a)>=0)pre[i].push(j);});});
 var st=[],out=[];function v(i){if(st[i])return;st[i]=1;pre[i].forEach(v);st[i]=2;out.push(T[i]);}for(var i=0;i<n;i++)v(i);return out;}
var CGBN=0;var CAUR=/때문에|계기|결과|대응|이에|이유|어떻게|무슨 일|했을까|영향|그 뒤|이후/;/* 개념학습 문제를 실제로 만든 단원 수(측정용) */
function cgPath(uid){if(CGP[uid])return CGP[uid];var uo=unitOf(uid);if(uo&&uo.is2)return CGP[uid]=is2Cg(uid);if(uo&&uo.ov)return CGP[uid]=ovCg(uid);var T=cgTerms(uid),out=[];if(T.length<4||isIntro(uid)){CGP[uid]=out;return out;}
 /* 2.14.1(희성): 개념학습에서 그 단원 개념을 전부 다룸(예전엔 LKF[2]개까지만) — 레슨당 개념 수는 예전과 비슷하게, 레슨 수는 최소 예전 그대로(진도 위치 유지) / 한국사는 시간 순서 */
 var LF=LKF["c:"+uid],HK0=cdC(uid),SS0=UNIT_OF[uid]==="ss";if(UNIT_OF[uid]==="hk")T=cgDomino(cgChrono(T));else if(SS0)T=cgDomino(T);var TI={};T.forEach(function(t,i){TI[t.a]=i;});var per=LF?Math.max(3,Math.round(LF[2]/LF[0])):5;var gs=[],k=Math.max(LF?LF[0]:Math.max(T.length>=6?3:1,Math.round(T.length/5)),Math.ceil(T.length/per)),i=0;for(var q=0;q<k;q++){var e=Math.round((q+1)*T.length/k);gs.push(T.slice(i,e));i=e;}
 function near(t,z){return cgLinked(t,z)||cgYr(t,z);}
 var SIB=null;function sib(){if(SIB)return SIB;SIB=[];nearUnits(uid,2).forEach(function(u){if(u!==uid&&(!SS0||secOf(u)===secOf(uid)))SIB=SIB.concat(cgTerms(u));});return SIB;}
 var CRS=null;function crs(){if(CRS)return CRS;CRS=[];var c=UNIT_OF[uid],me=unitOf(uid);Object.keys(UNIT_OF).forEach(function(u){var uu=unitOf(u);if(u!==uid&&UNIT_OF[u]===c&&!isIntro(u)&&(SS0?secOf(u)===secOf(uid):(!me||!me.sec||(uu&&uu.sec===me.sec))))CRS=CRS.concat(cgTerms(u));});return CRS;}
 function byCat(t,arr){var c=cgCat(t),s=[],d=[];arr.forEach(function(z){(cgCat(z)===c?s:d).push(z);});return rankD(t,s,known).concat(shuf(d));}
 function dup(r,z){return r.some(function(w){return w===z||w.a===z.a||w.q===z.q;});}
 function okK(t,z){return SS0?okSS(t,z):catOK(t,z)&&(!HK0||cardKind(z)===cardKind(t));}
 function others(t,g){var c=cgCat(t),r=[];if(c==="etc"&&!SS0)return r;var ti0=TI[t.a]!=null?TI[t.a]:-1;[g,T,sib(),crs()].forEach(function(arr){shuf(arr).forEach(function(z){if(z!==t&&okK(t,z)&&!near(t,z)&&z.q!==t.q&&!dup(r,z)&&!(SS0&&laterIn(z.q,ti0)))r.push(z);});});return rankD(t,r,known);}
 function id(k,t){return "cg|"+uid+"|"+k+"|"+t.a;}
 var known=[];
 /* 아직 안 배운 개념(이 단원에서 뒤에 나올 것)이 들어간 글인지 — 카드 '알아 두기'·해설·인과 문제에서 뺌 */
 var GEN0=SS0?((typeof CKS!=="undefined"&&CKS.gen)||{}):CGGEN;
 function laterIn(txt,i){txt=String(txt||"");for(var k=i+1;k<T.length;k++){var a=cgBase(T[k].a);if(cardKind(T[k])==="p"||a.length<3||GEN0[a])continue;if(txt.indexOf(a)>=0)return true;}return laterU(uid).some(function(a){return txt.indexOf(a)>=0;});}
 /* 문장 완성 카드 오답: 같은 종류, 종류를 모르면(etc) 같은 단원 개념 */
 function cgOth(t){var r=others(t,gs[0]?[].concat.apply([],gs):[]);if(r.length>=2)return r;var a=String(t.a),dot=/·/.test(a),c=shuf(T).filter(function(z){return z!==t&&!near(t,z)&&z.q!==t.q&&cgCat(z)==="etc"&&/·/.test(z.a)===dot;});
  function sc(z){var b=String(z.a);return (b.slice(-2)===a.slice(-2)?4:0)+(b.slice(-1)===a.slice(-1)?2:0)-Math.abs(b.length-a.length)/4;}
  return c.sort(function(x,y){return sc(y)-sc(x);});}
 function ex(t,os){var te=t.e&&!(SS0&&laterIn(t.e,TI[t.a]))?t.e:"";var s="✅ "+t.a+"\n= "+t.q+(te?"\n("+te+")":"");if(os&&os.length)s+="\n\n헷갈리지 말기"+os.map(function(z){return "\n· "+z.a+": "+z.q;}).join("");return s;}
 var HK=cdC(uid);var CAU=HK?unitItems(uid).filter(function(x){return (x.t==="mcq"||x.t==="cloze")&&!(x.lv>=2)&&!x.tb&&!x.src&&!x.gen&&!x.map&&x.o&&(x.t==="cloze"||/때문에|계기|결과|대응|이에|이유|어떻게|무슨 일|했을까/.test(x.q));}):[];CAU=shuf(CAU);
 var CAUG={};if(HK){var used0={};CAU.forEach(function(x){var txt=String(x.q)+" "+(x.t==="cloze"?x.a:x.o[x.a]);var hit=null,hg=-1;gs.forEach(function(g,gi){g.forEach(function(t){if(!hit&&t.a.length>=2&&txt.indexOf(t.a)>=0){hit=t;hg=gi;}});});if(hit){(CAUG[hg]=CAUG[hg]||[]).push({x:x,_t:hit});used0[x.id]=1;}});
  var rest=CAU.filter(function(x){return !used0[x.id];}),per2=Math.max(1,Math.ceil(rest.length/gs.length));gs.forEach(function(g,gi){rest.slice(gi*per2,gi*per2+Math.min(per2,3)).forEach(function(x){(CAUG[gi]=CAUG[gi]||[]).push({x:x});});});
  Object.keys(CAUG).forEach(function(k2){var seenT={};CAUG[k2]=CAUG[k2].filter(function(c){if(!c._t)return true;var n=seenT[c._t.a]=(seenT[c._t.a]||0)+1;return n<=3;}).slice(0,6);});}/* 2.14.2.t11 연결고리 크게(희성): 개념당 3·레슨당 6 */
 /* 2.14.2.t10 렌더 최적화: 레슨 이름·개수만 먼저, 문제(보기·오답 짝)는 items를 처음 읽을 때 단원 통째로 만듦 */
 var BUILT=false;function buildAll(){if(BUILT)return;BUILT=true;CGBN++;
 gs.forEach(function(g,gi){var seq=[];
  g.forEach(function(t,j){var c0=cgCat(t);if(SS0)c0="ss";var kn=known.filter(function(z){return !near(t,z)&&okK(t,z);}),o=rankD(t,kn.concat(others(t,g).filter(function(z){return kn.indexOf(z)<0;})),known).slice(0,2);if(c0==="etc")o=[];kn=o.filter(function(z){return known.indexOf(z)>=0;});
   if(o.length)seq.push({u:uid,t:"mcq",cg:1,nw:t.a,kn:kn.length>=2?1:0,q:t.q+"\n→ 이 설명에 해당하는 "+KWJ[cardKind(t)]+"?",o:[t.a].concat(o.map(function(z){return z.a;})),a:0,e:ex(t,o),ck:[t.a],id:id("in",t)});else{var ci=cgSent(uid,t,cgOth(t),1,SS0?function(st){return !laterIn(st,TI[t.a]);}:null);seq.push(ci?Object.assign(ci,{nw:t.a,e:ex(t),id:id("in",t)}):(function(){/* 2.14.2.t10: 같은 종류 보기가 없어도 첫 문제는 꼭 — 같은 단원·섹션 개념 중 가까운 것으로(종류 무시), 없을 때만 읽기 카드 */var fo=[];if(HK0||SS0)[g,T,crs()].forEach(function(arr){shuf(arr).forEach(function(z){if(fo.length<2&&z!==t&&!near(t,z)&&z.q!==t.q&&z.a!==t.a&&!dup(fo,z)&&!(SS0&&laterIn(z.q,TI[t.a]))&&String(z.a).indexOf(t.a)<0&&t.a.indexOf(z.a)<0)fo.push(z);});});return fo.length>=2?{u:uid,t:"mcq",cg:1,nw:t.a,q:t.q+"\n→ 이 설명에 해당하는 "+KWJ[cardKind(t)]+"?",o:[t.a].concat(fo.map(function(z){return z.a;})),a:0,e:ex(t,fo),ck:[t.a],id:id("in",t)}:{u:uid,t:"ox",cg:1,nw:t.a,lrn:1,q:"새 개념을 읽고 ⭕를 눌러 넘어가!\n\n'"+t.a+"'\n= "+t.q,a:true,e:ex(t),ck:[t.a],id:id("in",t)};})());}known.push(t);
   if(j>=1){var p=g[j-1],o3=others(p,g);if(o3.length>=1)seq.push({u:uid,t:"mcq",cg:1,q:"'"+p.a+"'에 해당하는 설명은?",o:[p.q].concat(o3.slice(0,2).map(function(z){return z.q;})),a:0,e:ex(p,o3.slice(0,2)),ck:[p.a],id:id("rv",p)});}
   if(HK&&j%2===1){var oc=others(t,g).slice(0,3);if(oc.length>=2&&c0!=="etc"){seq.push({u:uid,t:"cloze",cg:1,q:"'"+t.q+"'\n이 "+KW[cardKind(t)]+"의 이름은 ___",o:[t.a].concat(oc.map(function(z){return z.a;})),a:t.a,e:ex(t,oc),ck:[t.a],id:id("cz",t)});return;}}
   var tw=j%2===0?others(t,g)[0]:null;if(tw&&(cgCat(tw)!==cgCat(t)||cgCat(t)==="etc"))tw=null;var cz=cgSent(uid,t,cgOth(t),0,SS0?function(st){return !laterIn(st,TI[t.a]);}:null);seq.push(cz?Object.assign(cz,{e:ex(t),id:id("cz",t)}):tw?{u:uid,t:"ox",cg:1,q:"'"+t.a+"' = "+tw.q,a:false,e:"방금 문장의 설명('"+tw.q+"')은 '"+tw.a+"'에 해당해.\n\n"+ex(t,[tw]),ck:[t.a,tw.a],id:id("ox",t)}:{u:uid,t:"ox",cg:1,q:"'"+t.a+"' = "+t.q,a:true,e:ex(t),ck:[t.a],id:id("ot",t)});});
  var last=g[g.length-1];
  var mg=[];g.forEach(function(t){if(!mg.some(function(z){return cgLinked(t,z);}))mg.push(t);});
  if(mg.length>=3&&mg.every(function(t){return String(t.q).length<=34;}))seq.push({u:uid,t:"match",cg:1,q:"이름과 설명을 짝지어 봐",pairs:mg.slice(0,5).map(function(t){return [t.a,t.q];}),e:mg.slice(0,5).map(function(t){return "· "+t.a+": "+t.q+(t.e?" ("+t.e+")":"");}).join("\n"),lv:1,ck:g.map(function(t){return t.a;}),id:id("mt",g[0])});
  else{var o4=others(last,g);if(o4.length)seq.push({u:uid,t:"mcq",cg:1,q:"'"+last.a+"'에 해당하는 설명은?",o:[last.q].concat(o4.slice(0,2).map(function(z){return z.q;})),a:0,e:ex(last,o4.slice(0,2)),ck:[last.a],id:id("rv",last)});}
  seq.forEach(function(x){if(x.ck)return;if(x.nw)x.ck=[x.nw];});if(typeof gCgFix==="function")seq=gCgFix(seq,uid);seq=spreadSeq(seq,seq.length>9);
  /* 한국사: 새 개념 문제 바로 뒤에 '개념 자세히' 카드, 그 개념과 이어지는 "그래서 어떻게 됐을까?" 문제는 카드 뒤에 (인과로 기억) */
  if(HK){var cau=CAUG[gi]||[];var s2=[];function cTxt(x){return [x.q,x.e,x.a,(x.o||[]).join(" ")].join(" ");}seq.forEach(function(x){if(!x.lrn)s2.push(x);if(x.nw&&/\|in\|/.test(x.id)){var t=g.filter(function(z){return z.a===x.nw;})[0];if(t){var ti=TI[t.a],cd=cgCard(uid,t,id("dt",t),function(f){return !laterIn(f,ti);});/* 2.14.2.t10: 첫 문제를 못 만들어 읽기 카드(lrn)가 빠진 개념은 카드가 처음 만나는 자리 → '방금 배운' 대신 '새 개념' */if(x.lrn)cd.lh="✨ 새 "+(KW[cardKind(t)]||"개념")+" · 먼저 읽어 보기";s2.push(cd);cau.filter(function(c){return c._t===t&&!laterIn(cTxt(c.x),ti);}).forEach(function(c){s2.push(Object.assign({},c.x,{cg:1,lk:CAUR.test(c.x.q)?cgBase(t.a):0,id:"cg|"+uid+"|ca|"+c.x.id}));});}}});
   var lastI=TI[g[g.length-1].a];cau.filter(function(c){return !c._t&&!laterIn(cTxt(c.x),lastI);}).forEach(function(c){s2.push(Object.assign({},c.x,{cg:1,lk:CAUR.test(c.x.q)?1:0,id:"cg|"+uid+"|ca|"+c.x.id}));});seq=s2;}
  out[gi]._items=seq;});}
 gs.forEach(function(g,gi){var nd={t:"lesson",intro:1,cg:1,n:gi+1,of:gs.length,name:g.map(function(t){return t.a;}).slice(0,3).join("·")+(g.length>3?" 등":"")};Object.defineProperty(nd,"_items",{value:null,writable:true,enumerable:false});Object.defineProperty(nd,"items",{get:function(){buildAll();return this._items;},set:function(v){this._items=v;},enumerable:true,configurable:true});out.push(nd);});
 CGP[uid]=out;return out;}

function cgLock(uid){var c=cgPath(uid);return c.length>0&&pathDone("c:"+uid)<c.length&&pathDone(uid)===0;}

function isIntro(uid){return uid==="s30"&&typeof CL!=="undefined";}
var CLSP=false;function introPath(){if(!CLSP){CLSP=true;CL.forEach(function(l){l.seq=spreadSeq(l.seq);});}var nodes=[],acc=[];CL.forEach(function(l,k){nodes.push({t:"lesson",intro:1,n:k+1,of:CL.length,name:l.n,items:l.seq,hdr:k===0?"✏️ 개념학습 · 처음 배우기":""});acc=acc.concat(l.seq.filter(function(x){return x.t!=="learn";})).concat(l.rv||[]);});
 CL.forEach(function(l,k){nodes.push({t:"lesson",intro:1,rvw:1,n:k+1,of:CL.length,name:l.n,items:(l.rv||[]).concat(l.seq.filter(function(x){return x.t!=="learn"&&!x.nw;})),rv:l.rv||[],hdr:k===0?"🔁 복습 · 직접 써 보기":""});});
 nodes.push({t:"chest"});nodes.push({t:"trophy",items:acc.slice()});return nodes;}
/* 통합과학2(is2.js): 파트 = 개념학습 1·2(c:) → 문제 1·2 → 특수(건너뛰기 가능) → 상자 → 마무리 평가, 심화는 lv2 → uid+ */
var IS2P={};function is2It(uid,k){return BANK.filter(function(x){return x.u===uid&&x.stp===k;});}
/* 2.16.1.t22 통합과학2 개념학습 = 카드 수집식(sc2 생성기). 없으면 예전 is2 개념학습 */
var SCCG={};function scPart(uid){return uid.charAt(1)+"-"+uid.charAt(2);}
/* 2.17.2.t3 생성기 과목 공통: 통합과학2(SC2) · 한국사2 새 과정(HK2, u.eng="hk") */
function GEN(uid){var u=unitOf(uid);return (u&&u.eng==="hk"&&typeof HK2!=="undefined")?HK2:SC2;}function genU(uid){var u=unitOf(uid);return !!(u&&u.is2);}function genKL(uid,k){var E=(typeof GEN==="function"&&uid)?GEN(uid):null;if(E&&E.KB&&E.KB.KDL)return E.KB.KDL[k]||E.KB.KDL.c;return scKindLabel(k);}function genKW(uid,k){var L=genKL(uid,k);return L.replace(/^\S+\s/,"");}
function is2Cg(uid){if(typeof SC2==="undefined"||!GEN(uid).cgPath)return [{t:"lesson",intro:1,cg:1,n:1,of:2,name:"개념학습 1",items:is2It(uid,"c1")},{t:"lesson",intro:1,cg:1,n:2,of:2,name:"개념학습 2",items:is2It(uid,"c2")}];
 if(SCCG[uid])return SCCG[uid];
 /* 켤 때 가볍게: 레슨 수는 기억해 둔 값으로 경로만 그리고, 문제는 레슨을 처음 열 때 만듦 */
 var vk=APP_VER+":"+GEN(uid).KB.C.length+":"+GEN(uid).KB.F.length,mem=scnGet()[uid];if(!SCCGF[uid]&&mem&&mem[0]===vk){var lz=[];for(var j=0;j<mem[1];j++)(function(j){var nd={t:"lesson",intro:1,cg:1,n:j+1,of:mem[1],name:"개념학습 "+(j+1)};Object.defineProperty(nd,"items",{configurable:true,enumerable:true,get:function(){var real=is2CgFull(uid);var it=(real[j]||{items:[]}).items;Object.defineProperty(nd,"items",{value:it,writable:true,configurable:true,enumerable:true});return it;}});lz.push(nd);})(j);return SCCG[uid]=lz;}
 return is2CgFull(uid);}
var SCCGF={},SCN=null;function scnGet(){if(!SCN){try{SCN=JSON.parse(localStorage.getItem("nd_sccgn")||"{}")||{};}catch(e){SCN={};}}return SCN;}function is2CgFull(uid){if(SCCGF[uid])return SCCGF[uid];var h=0;for(var i=0;i<uid.length;i++)h=h*31+uid.charCodeAt(i)|0;var L0=GEN(uid).cgPath(scPart(uid),Math.abs(h)+7),out=[];
 L0.forEach(function(l,li){var items=l.map(function(x,i){x.u=uid;x.id="sc2:"+uid+":"+li+":"+i;if(x.fam){x.sf=x.fam;delete x.fam;}if(x._sub)delete x._sub;if(x.lv==null)x.lv=1;if(x.t==="learn"){x.ckey=x.ckey;if(x.lh0)x.lq="✨ 새 "+genKW(uid,x.kd)+" · 먼저 읽어 보기";}if(x.nw)x.ck=[x.nw];return x;});out.push({t:"lesson",intro:1,cg:1,n:li+1,of:L0.length,name:"개념학습 "+(li+1),items:items});});
 try{var key="c:"+uid;S.scCg=S.scCg||{};if(!S.scCg[uid]){if(S.path&&S.path[key]>=2)S.path[key]=out.length;S.scCg[uid]=1;}}catch(e){}
 try{var M=scnGet(),nv=[APP_VER+":"+GEN(uid).KB.C.length+":"+GEN(uid).KB.F.length,out.length];if(!M[uid]||M[uid][0]!==nv[0]||M[uid][1]!==nv[1]){M[uid]=nv;localStorage.setItem("nd_sccgn",JSON.stringify(M));}}catch(e){}SCCGF[uid]=out;if(!SCCG[uid])SCCG[uid]=out;return out;}
var SCKW={c:"개념",e:"현상",m:"물질",t:"장치·기술",l:"법칙",b:"생물",y:"시대",p:"인물",n:"에너지",d:"협약"};
function scKindLabel(k){return {c:"💡 개념",e:"⚡ 현상",m:"🧪 물질",t:"⚙️ 장치·기술",l:"⚖️ 법칙",b:"🧫 생물",y:"⏳ 시대",p:"👤 인물",n:"☀️ 에너지",d:"🤝 협약"}[k]||"💡 개념";}
/* 2.16.1.t22 과학 레슨 12문제 안팎: 단원 처음 열 때 sc2 생성 문제를 BANK에 더함(stp "g" 일반 40개, lv2 심화 24개). 아이디는 단원별 고정 난수라 같음 */
var SCWT=0;function scWarm(){if((S.course!=="sc"&&S.course!=="hk")||SCWT)return;if(!idleLong()||L){clearTimeout(PRWT2);PRWT2=setTimeout(scWarm,1500);return;}var us=course().units.filter(function(u){return u.is2&&!SCG[u.id]&&inRange(u.id);});if(!us.length)return;SCWT=1;(window.requestIdleCallback||function(f){return setTimeout(f,600);})(function(){SCWT=0;scFill(us[0].id);scWarm();},{timeout:5000});}
var SCG={};function scFill(uid){if(SCG[uid]||typeof SC2==="undefined"||!(unitOf(uid)||{}).is2)return;var EG=GEN(uid);if(!EG.make)return;SCG[uid]=1;var p=scPart(uid),h=7;for(var i=0;i<uid.length;i++)h=h*31+uid.charCodeAt(i)|0;h=Math.abs(h);var got={},nE=0,nH=0;
 for(var t=0;t<700&&(nE<50||nH<24);t++){var x=EG.make(p,h*1000+t);if(!x||got[x.sig])continue;var hard=x.d>=3;if(hard?nH>=24:nE>=50)continue;got[x.sig]=1;if(x.fam){x.sf=x.fam;delete x.fam;}if(x._sub)delete x._sub;x.u=uid;x.id="g:"+uid+":"+t;x.lv=hard?2:1;x.stp=hard?"gh":"g";x.scg=1;BANK.push(x);if(hard)nH++;else nE++;}
 if(EG.makeHard){var nX=0;for(var t2=0;t2<220&&nX<40;t2++){var y=EG.makeHard(p,h*1000+50000+t2);if(!y||got[y.sig])continue;got[y.sig]=1;if(y.fam){y.sf=y.fam;delete y.fam;}if(y._sub)delete y._sub;y.u=uid;y.id="gx:"+uid+":"+t2;y.lv=3;y.stp="gx";y.scg=1;BANK.push(y);nX++;}}}
function scTop(items,uid,n,k){var have={},out=items.slice();items.forEach(function(x){have[x.sf||x.id]=1;});var pool=BANK.filter(function(x){return x.u===uid&&x.stp==="g";});var off=k*7;for(var i=0;i<pool.length&&out.length<n;i++){var x=pool[(i+off)%pool.length];if(have[x.sf]||out.indexOf(x)>=0)continue;have[x.sf]=1;out.push(x);}return out;}
/* 2.16.1.t24: 예전 통합과학2 손으로 만든 문제(is2, x.fam)는 다 빼고 생성기(sc2) 문제만. 레슨 수는 예전과 같게(진도 위치 유지) */

function scLesson(uid,n,k,used){var pool=BANK.filter(function(x){return x.u===uid&&x.stp==="g";});var out=[],fam={};if(pool.length<n*2)pool=pool.concat(BANK.filter(function(x){return x.u===uid&&x.stp==="gh"&&x.d<=3;}));if(!pool.length)return out;var off=(k*13)%pool.length;
 for(var i=0;i<pool.length&&out.length<n;i++){var x=pool[(i+off)%pool.length];if(used[x.id]||fam[x.sf])continue;fam[x.sf]=1;used[x.id]=1;out.push(x);}
 for(i=0;i<pool.length&&out.length<n;i++){x=pool[(i+off)%pool.length];if(out.indexOf(x)<0&&!used[x.id]){used[x.id]=1;out.push(x);}}for(i=0;i<pool.length&&out.length<n;i++){x=pool[(i+off)%pool.length];if(out.indexOf(x)<0)out.push(x);}return out;}
var IS2X={};function is2X(uid){if(IS2X[uid])return IS2X[uid];var B=null;
 function build(){if(B)return B;scFill(uid);var pool=BANK.filter(function(x){return x.u===uid&&x.stp==="gx";}),used={};B=[];
  /* ㄱㄴㄷ는 레슨당 2개까지(희성: ㄱㄴㄷ만 잔뜩 나오던 것) */
  function nb(l){return l.filter(function(x){return x.t==="bogi";}).length;}
  /* 같은 형태(실험 비교·흐름 등)는 레슨당 2개까지, 같은 묶음은 한 번 */
  function ng(l,x){var g=x.form||x.gid;return l.filter(function(y){return (y.form||y.gid)===g;}).length;}
  /* 2.17.1.t10 희성: 극난도는 학교 시험처럼 ㄱㄴㄷㄹ 위주(정답률 10% 목표) → 레슨당 5개·평가 7개까지 */
  function ok(l,x,cap){return (x.t!=="bogi"||nb(l)<cap)&&ng(l,x)<(cap>5?3:2);}
  for(var j=0;j<2;j++){var l=[],fam={};pool.forEach(function(x){if(l.length<8&&!used[x.id]&&!fam[x.sf]&&ok(l,x,5)){used[x.id]=1;fam[x.sf]=1;l.push(x);}});pool.forEach(function(x){if(l.length<8&&l.indexOf(x)<0&&ok(l,x,5))l.push(x);});pool.forEach(function(x){if(l.length<8&&l.indexOf(x)<0)l.push(x);});B.push(shuf(l));}
  var f=[];shuf(pool.slice()).forEach(function(x){if(f.length<10&&ok(f,x,7))f.push(x);});B.push(f);return B;}
 function lazy(nd,i){Object.defineProperty(nd,"items",{get:function(){return build()[i];},set:function(v){Object.defineProperty(nd,"items",{value:v,writable:true,enumerable:true,configurable:true});},enumerable:true,configurable:true});return nd;}
 return IS2X[uid]=[lazy({t:"lesson",n:1,of:2},0),{t:"chest"},lazy({t:"lesson",n:2,of:2},1),lazy({t:"trophy"},2)];}
var IS2A={};function is2Adv(uid){if(IS2A[uid])return IS2A[uid];var B=null;
 function build(){if(B)return B;scFill(uid);var pool=BANK.filter(function(x){return x.u===uid&&x.stp==="gh";}),used={},fam={};B=[];
  for(var j=0;j<3;j++){var l=[];pool.forEach(function(x){if(l.length<10&&!used[x.id]&&!fam[j+":"+x.sf]){used[x.id]=1;fam[j+":"+x.sf]=1;l.push(x);}});pool.forEach(function(x){if(l.length<10&&l.indexOf(x)<0)l.push(x);});B.push(l);}
  B.push(pool.slice().sort(function(a,b){return b.d-a.d;}).slice(0,14));return B;}
 function lazy(nd,i){Object.defineProperty(nd,"items",{get:function(){return build()[i];},set:function(v){Object.defineProperty(nd,"items",{value:v,writable:true,enumerable:true,configurable:true});},enumerable:true,configurable:true});return nd;}
 return IS2A[uid]=[lazy({t:"lesson",n:1,of:3},0),lazy({t:"lesson",n:2,of:3},1),{t:"chest"},lazy({t:"lesson",n:3,of:3},2),{t:"chest"},lazy({t:"trophy"},3)];}
function is2Main(uid){if(IS2P[uid])return IS2P[uid];var k=((unitOf(uid)||{}).eng==="hk"?3:2)+Object.keys(IS2SP[uid]||{}).length,out=[],B=null;
 /* 문제는 처음 읽을 때 만듦(과목 진도 계산은 노드 수만 봐서 시작이 느려지지 않게) */
 function build(){if(B)return B;scFill(uid);var used={};B=[];for(var j=0;j<k;j++)B.push(scLesson(uid,12,j,used));
  var ev=BANK.filter(function(x){return x.u===uid&&(x.stp==="g"||x.stp==="gh");}),fin=[],fam={};ev.forEach(function(x,i){if(fin.length<14&&!fam[x.sf]&&(i%3===0||x.stp==="gh")){fam[x.sf]=1;fin.push(x);}});B.push(fin);return B;}
 function lazy(nd,i){Object.defineProperty(nd,"items",{get:function(){return build()[i];},set:function(v){Object.defineProperty(nd,"items",{value:v,writable:true,enumerable:true,configurable:true});},enumerable:true,configurable:true});return nd;}
 for(var j=0;j<k;j++)out.push(lazy({t:"lesson",n:j+1,of:k},j));
 out.push({t:"chest"});out.push(lazy({t:"trophy"},k));return IS2P[uid]=out;}
function buildPath(key){var uid=baseId(key);if((unitOf(uid)||{}).is2&&isBig(key))return [];if((unitOf(uid)||{}).is2&&isCg(key))return cgPath(uid);if(!isCg(key)&&(unitOf(uid)||{}).is2){if(!isAdv(key))return is2Main(uid);if(isX(key))return is2X(uid);return is2Adv(uid);}var all=unitItems(uid);if(isBig(key))return bigPath(uid);if(isCg(key))return cgPath(uid);if(isIntro(uid))return isAdv(key)?[]:introPath();
 if(isAdv(key)){var has3=all.some(function(x){return x.lv>=3;}),hard=isX(key)?all.filter(function(x){return x.lv>=3;}):all.filter(function(x){return has3?x.lv===2:x.lv>=2;}).sort(function(a,b){return (a.lv||1)-(b.lv||1);});if(!hard.length)return [];var xx=isX(key)?1:0;
  var k=LKF[key]?LKF[key][0]:Math.max(1,Math.ceil(hard.length/((unitOf(uid)||{}).is2?12:4))),nodes=[],size=hard.length/k;
  var mid=k>=2?Math.ceil(k/2):-1;
  for(var i=0;i<k;i++){if(i===mid)nodes.push({t:"chest",adv:1,xx:xx,tier:xx?3:1});nodes.push({t:"lesson",adv:1,xx:xx,n:i+1,of:k,items:hard.slice(Math.round(i*size),Math.round((i+1)*size))});}
  nodes.push({t:"chest",adv:1,xx:xx,tier:xx?4:2});
  nodes.push({t:"trophy",adv:1,xx:xx,items:xx?hard.concat(shuf(all.filter(function(x){return x.lv===2;})).slice(0,6)):hard.concat(shuf(all.filter(function(x){return !(x.lv>=2);})).slice(0,6))});return nodes;}
 var items=all.filter(function(x){return !(x.lv>=2);}),n=items.length;if(!n)return [];
 var k=LKF[key]?LKF[key][0]:Math.max(1,Math.min(6,Math.round(n/6))),nodes=[],size=n/k;
 for(var i=0;i<k;i++){var a0=Math.round(i*size),b0=Math.round((i+1)*size);
  nodes.push({t:"lesson",n:i+1,of:k,items:items.slice(a0,b0)});
  if((i+1)%2===0&&i<k-1)nodes.push({t:"review",items:items.slice(0,b0)});}
 var uo=unitOf(uid);if(uo&&uo.rv)nodes.forEach(function(n){n.mix=uo.sec;});if(!(uo&&uo.ov))nodes.push({t:"chest"});nodes.push({t:"trophy",items:items,mix:uo&&uo.rv?uo.sec:0});return nodes;}
function pathDone(key){return (S.path&&S.path[key])||0;}
function realDone(key){var d=pathDone(key),n=0;for(var i=0;i<d;i++)if(!isSkip(key,i))n++;return n;}
var NODE_IC={lesson:"star",review:"review",chest:"chest",trophy:"trophy"};
var ZIG=[0,46,74,46,0,-46,-74,-46];
var ZIGS=[[0,46,74,46,0,-46,-74,-46],[0,-50,-80,-50,0,50,80,50],[-60,0,60,0],[-75,-38,0,38,75,38,0,-38],[0,0,62,62,0,0,-62,-62],[50,-50],[-80,-40,0,40,80,80,40,0,-40,-80],[0,70,0,-70],[-30,30,70,30,-30,-70],[60,20,-20,-60,-20,20]];
function zigOf(key){var b=baseId(key),us=course().units,i=0;for(var k=0;k<us.length;k++)if(us[k].id===b)i=k;if(String(key).indexOf("+")>=0)i+=5;if(isX(key))i+=7;return ZIGS[i%ZIGS.length];}
var OLDU={"06":"이승만 장기 집권","07":"4·19 혁명과 장면 정부","08":"5·16과 박정희 정부","09":"유신 체제","10":"5·18과 6월 민주 항쟁","11":"산업화와 경제 성장","12":"산업화의 그늘과 문화 변동","13":"6월 항쟁 이후 민주화","14":"외환 위기와 사회 변동","15":"남북 관계의 변화"};
function unitOf(id){var r=null;COURSES.forEach(function(c){c.units.forEach(function(u){if(u.id===id)r=u;});});return r;}
function finOf(key){var b=baseId(key),u=unitOf(b);if(u&&u.fi)b=u.fi;if(u&&(u.ov||u.rv))return "img/finny_cheer.png";return /^(\d\d|02b|s\d\d|so\d|t\d|p\d|i\d\d)$/.test(b)?"img/fin/"+b+".png":"img/finny_cheer.png";}
function ubg(c){var m=/^#([0-9a-f]{6})$/i.exec(String(c||"").trim());if(!m)return c;var rgb=[0,2,4].map(function(k){return parseInt(m[1].substr(k,2),16);});function L(f){var v=rgb.map(function(x){x=x*f/255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4);});return .2126*v[0]+.7152*v[1]+.0722*v[2];}if(1.05/(L(1)+.05)>=4.8)return c;var a=0.05;while(a<0.7&&1.05/(L(1-a)+.05)<4.8)a+=0.05;return "linear-gradient(rgba(0,0,0,"+a.toFixed(2)+"),rgba(0,0,0,"+a.toFixed(2)+")),"+c;}
function unitList(el){var ps=0,c=course(),h='';c.units.forEach(function(u){if(u.sec&&u.sec!==ps){ps=u.sec;var sc=(c.secs||[])[u.sec-1];h+='<div class="obsec">'+esc(sc?sc.name:"섹션 "+u.sec)+'</div>';}var nd=buildPath(u.id),dn=Math.min(realDone(u.id),nd.length),pc=nd.length?Math.round(dn/nd.length*100):0;
 h+='<button class="obopt sm ulrow" data-ul="'+u.id+'"'+(inRange(u.id)?'':' style="opacity:.55"')+'><span class="obic">'+u.ic+'</span><span class="ulx"><b>'+esc(u.name)+'</b><span class="ujp"><i style="width:'+pc+'%;background:'+u.c+'"></i></span></span><span class="small">'+(inRange(u.id)?pc+'%':'범위 밖')+'</span></button>';});
 var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">📚 단원 목록</div><div class="oblist" style="max-height:66vh">'+h+'</div><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelectorAll("[data-ul]").forEach(function(b){b.onclick=function(){sh.remove();var ch=el.querySelector('#uj [data-u="'+b.dataset.ul+'"]');if(ch)ch.click();};});}
function nodeName(nd){return nd.t==="chest"?"보물상자":nd.t==="trophy"?(nd.adv?"심화 평가":"단원 평가"):nd.t==="review"?"중간 복습":(nd.intro?(nd.rvw?"복습 ":"개념학습 "):nd.adv?"심화 레슨 ":"레슨 ")+nd.n+"/"+nd.of;}
function pathHTML(key,color){var nodes=buildPath(key),done=pathDone(key),h='<div class="path">',ZIG=zigOf(key),lk=!isCg(key)&&!isAdv(key)&&cgLock(baseId(key));
 nodes.forEach(function(nd,i){var st=lk?"lock":i<done?"done":i===done?"cur":"lock";var x=ZIG[i%ZIG.length];
  /* 2.16.1.t7: 레슨 버튼은 흰 단색 아이콘, 단계마다 다른 모양(별 안 씀) — 레슨 연필·개념학습 전구·심화 산·극난도 번개·복습 화살표·평가 트로피 */
  var ic=nd.t==="chest"?icon(chestIc(nd)+(st==="done"?"_open":""),st==="lock"?"nl":""):icon("nd_"+(st==="lock"&&nd.t==="lesson"?"lock":nd.t==="trophy"?"trophy":nd.t==="review"||nd.rvw?"review":nd.xx?"bolt":nd.adv?"mount":nd.intro?"bulb":"pencil"),"ndw"+(st==="lock"?" nl":""));
  if(nd.hdr)h+='<div class="phdr">'+nd.hdr+'</div>';
  if(isSkip(key,i)&&st==="done")st="skp";var skc=isSkip(key,i)?" skipn":"";
  h+='<div class="nwrap'+skc+(st==="cur"?" ncur":"")+'" style="transform:translateX('+x+'px)">'+(skc?'<div class="skbub">범위 밖</div>':'')+(st==="cur"?'<div class="startbub">'+(nd.t==="chest"?"상자":nd.xx?"극난도":nd.adv?"심화":"시작")+'</div>':'')+
   '<button class="node t-'+nd.t+' n-'+st+'" data-k="'+key+'" data-i="'+i+'" aria-label="'+esc(nodeName(nd)+(st==="done"?" · 완료":st==="cur"?" · 지금 할 차례":st==="skp"?" · 건너뜀":" · 잠김"))+'" style="--c:'+(nd.t==="chest"&&nd.tier?(nd.tier>=3?"#f59e0b":"#c4b5fd"):color)+'">'+ic+(st==="done"?'<span class="ck">✓</span>':'')+'</button></div>';
  var mid=Math.min(2,nodes.length-1);if(st==="cur"||(done>=nodes.length&&i===mid))h+='<img class="pathfinny" src="'+finOf(key)+'" style="transform:translateX('+(x>0?-120:110)+'px)" alt="">';});
 return h+'</div>';}
function goalXP(){return S.goal||30;}
/* 2.12.1.t9 홈 피니: 상황별 대사 · 누르면 랜덤 피니+대사 · 도감에서 홈 피니 지정(S.homeFin) */
function finOwned(){var g=S.fin||{},o=["img/finny_happy.png","img/finny_cheer.png","img/finny_wave.png","img/finny_read.png"];try{finAll().forEach(function(f){if(g[f.id])o.push(f.img);});}catch(e){}return o.filter(function(v,i,a){return a.indexOf(v)===i;});}
function homeFinImg(){var h=S.homeFin;return h&&finOwned().indexOf(h)>=0?h:"img/finny_happy.png";}
function homeGreet(){if(!(st().lessons>0)&&!(S.xp>0))return pick(["반가워! 나는 피니야 🐬 첫 레슨 해 볼까?","처음 왔구나! 짧은 레슨 하나로 시작해 보자","반가워! 5분이면 첫 레슨 끝나 🌊"]);var L2=FIN.hello.slice().filter(function(t){return t.indexOf("어제")<0||(S.last&&dayNum(today())-dayNum(S.last)===1);}),hr=new Date().getHours(),i=ddayInfo&&ddayInfo();
 if(S.last===today()&&S.streak>1)L2.push(pick(FIN.streak).replace("{n}",S.streak));
 if(hr<9)L2.push("좋은 아침! 등교 전에 한 레슨 어때? ☀️");else if(hr>=22)L2.push("늦었네! 짧게 하나만 하고 자자 🌙");else if(hr>=12&&hr<14)L2.push("점심 먹고 잠깐 복습 어때? 🍙");
 if(i&&!i.over&&i.d<=7)L2.push("시험까지 얼마 안 남았어! 범위부터 챙기자 📌");
 try{var dn=cntFast("due");if(dn)L2.push("복습할 문제가 "+dn+"개 기다리고 있어!");var wn=cntFast("wrong");if(wn)L2.push("오답노트에 "+wn+"문제! 하나씩 깨 보자");}catch(e){}
 if(S.daily&&S.daily.xp>=goalXP())L2.push("오늘 목표 달성! 더 하면 리그 순위가 올라가 🏆");
 return pick(L2);}
/* 홈 인사말용 빠른 개수: 문제를 만들지 않고 기록(S.items)만 셈(범위 밖 개념 빼기는 안 따짐) */
var BIDU=null;function cntFast(k){if(!BIDU){BIDU={};BANK.forEach(function(x){BIDU[x.id]=x.u;});}var cid=S.course,dn=dayNum(today()),n=0;Object.keys(S.items||{}).forEach(function(id){var r=S.items[id],u=BIDU[id]||(id.indexOf("g:")===0?id.split(":")[1]:null);if(!u||UNIT_OF[u]!==cid||isIntro(u)||!inRange(u))return;if(k==="due"?(r.seen>0&&r.due<=dn):(r.w>0&&(r.fx||0)<2))n++;});return n;}
function homeFinHTML(){return '<div class="finny hfin"><img id="hfimg" src="'+homeFinImg()+'" alt="피니" role="button" aria-label="피니 누르기"><div class="bubble" id="hfb">'+homeGreet()+'</div></div>';}
function homeFinBind(el){var im=el.querySelector("#hfimg"),b=el.querySelector("#hfb");if(!im)return;im.onclick=function(){var o=finOwned().filter(function(v){return v!==im.getAttribute("src");});if(o.length)im.src=pick(o);var cur=b.textContent;b.textContent=pick(FIN.tap.concat(FIN.hello).filter(function(t){return t!==cur;}));im.classList.remove("hfpop");void im.offsetWidth;im.classList.add("hfpop");};}
function home(){if(TAB!=="home")return learn();regen();weekRoll();applyFreeze();save();if(!S.path)S.path={};var nx=nextUp();
 if(S.daily.d!==today())S.daily={d:today(),xp:0};
 var gx=goalXP(),g=Math.min(100,Math.round(S.daily.xp/gx*100));
 var h=topbar()+'<div class="home hfill">'+homeFinHTML();
 h+=heroHTML(nx,g,gx)+duoTiles(1);
 var wn=cntFast("wrong"),dn=cntFast("due");
 h+='<div class="hub"><button class="hubb pr one" id="hpr"><span class="hb1">🏋️ 연습 및 복습</span><span class="hb2">'+(dn?'복습할 문제 '+dn+'개 대기 중':'연습 · 복습 · 실전 모드')+'</span>'+(dn?'<span class="hbdot">'+dn+'</span>':'')+'</button></div>';
 if(wn)h+='<button class="wnlink" id="hwn">📒 오답노트 · '+wn+'문제 <span>›</span></button>';
 h+='<div class="small" style="text-align:center;margin:10px 0 4px">'+(infOn()?'♾️ 무한 하트 '+fmtLeft(S.infUntil-Date.now())+' 남음 · ':'')+(S.hearts<5&&!infOn()?'❤️ 1개 충전까지 약 '+Math.max(1,30-Math.floor((Date.now()-S.hts)/60000))+'분':'')+'</div></div>';
 var el=mount(h);if(!window._homeOnce){window._homeOnce=1;if(!S.tut&&!(S.st&&S.st.lessons))afterSplash(tutorial);else setTimeout(loginPerks,900);}if(!window._u212c&&u212Need()){window._u212c=1;setTimeout(u212Later,1500);}if(S.tut)afterSplash(function(){tutDone("x");if(S.tutAsk){tutAskPop();return;}examDone();if(!tutDone("u212")&&u212Need())u212Later();else if(!tutDone("after1")&&(st().lessons||0)>=1)spotRun("after1");else if(!tutDone("wn")&&document.getElementById("hwn"))spotRun("wn");else if(!tutDone("rv")&&dueN0())spotRun("rv");});if(S.gemGift){S.gemGift=0;save();setTimeout(function(){toast("🎁 보석 상점 오픈 기념 💎100 선물!");},400);}
 homeFinBind(el);el.querySelector("#goal").onclick=goalSheet;var dd=el.querySelector("#dd");if(dd)dd.onclick=ddaySheet;el.querySelector("#hpr").onclick=practiceSheet;var hwn=el.querySelector("#hwn");if(hwn)hwn.onclick=wrongNote;
 var evm=el.querySelector("#evm");if(evm)evm.onclick=function(){TAB="event";mtnTab();};
 el.querySelector("#cont").onclick=function(){if(nx.done){start("all");return;}playNext();};}
/* 2.16.1.t3 원탭 시작: 이어서 학습하기 = 지금 할 노드가 레슨이면 노드 카드 없이 바로 시작(상자·잠김은 예전처럼 카드) */
function nextLbl(nx){var nd=buildPath(nx.u.id),dn=pathDone(nx.u.id),cg="c:"+nx.u.id,cgn=buildPath(cg),cgd=pathDone(cg);
 if(cgn.length&&cgd<cgn.length)return "개념학습 "+(cgd+1)+" / "+cgn.length;var x=nd[dn];return x?nodeName(x):"마무리";}
/* --- 홈: 퀘스트 한 줄 · 연습/복습 시트 --- */
var JUSTDONE=null;
function nodeStamp(){if(!JUSTDONE)return;var j=JUSTDONE;JUSTDONE=null;if(fxLv()===2)return;setTimeout(function(){var n=document.querySelector('.node[data-k="'+j.k+'"][data-i="'+j.i+'"]');if(n){n.classList.add("stamp");setTimeout(function(){n.classList.remove("stamp");},900);}
 var c=document.querySelector(".node.n-cur");if(c&&c!==n)setTimeout(function(){c.classList.add("unlock");fxTrail(n,c);setTimeout(function(){c.classList.remove("unlock");},800);},380);},350);}
var learn0=learn;learn=function(){var r=learn0.apply(this,arguments);nodeStamp();return r;};
function startNext(el){var nx=nextUp();if(nx.done){start("all");return;}var c=lastNext(el||document);if(!c)return;
 var k=c.getAttribute("data-k"),i=+c.getAttribute("data-i"),nd=buildPath(k)[i];
 if(c.classList.contains("n-cur")&&nd&&nd.t!=="chest"&&(isCg(k)||isAdv(k)||!cgLock(baseId(k)))){startNode(k,i);return;}
 c.scrollIntoView({block:"center"});setTimeout(function(){c.click();},250);}
function playNext(){TAB="learn";learn();setTimeout(function(){startNext(document);},80);}
/* --- 홈: 퀘스트 한 줄 · 연습/복습 시트 --- */
function questRow(){var dq=quests(),ch=dq.ch||{},n=0,box="";dq.q.forEach(function(id){if(dq.done[id])n++;box+=dq.done[id]?"✅":"⬜";});
 var chests=Object.keys(ch).filter(function(k){return ch[k]===1;}).length;
 var evo=evState()==="on";return '<button class="qrow" id="qrow"><b>🎯 오늘의 퀘스트</b><span class="qbox">'+box+'</span>'+(evo?'<span class="qstep"><img src="img/mt/steps.png" alt="">+1칸씩</span>':'<span class="small">'+n+'/'+dq.q.length+'</span>')+(chests?'<span class="qnew">'+icon("chest","qci")+chests+'</span>':'<span class="qgo">›</span>')+'</button>';}
function goLearn(){TAB="learn";learn();}function goPrac(){TAB="home";home();practiceSheet();}
var QGO={lesson:["학습",goLearn,"learn"],perfect:["학습",goLearn,"learn"],xp:["학습",goLearn,"learn"],newtype:["학습",goLearn,"learn"],correct:["연습 및 복습",goPrac,"prac"],exam:["실전 모드",function(){examSheet();},"exam"],review:["연습 및 복습",goPrac,"prac"]};
function qgoBtn(ev){var g=QGO[ev];return '<button class="qlink" data-go="'+ev+'"><img class="qgi" src="img/ic/go_'+g[2]+'.png" alt="">'+g[0]+'<img class="qga" src="img/ic/go_arrow.png" alt=""></button>';}
function hubSheet(title,body){var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">'+title+'</div>'+body+'<button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);
 sh.onclick=function(e){if(e.target===sh)sh.remove();};sh.querySelector("#cx").onclick=function(){sh.remove();};return sh;}
function dailyHTML(){var dq=quests(),ch=dq.ch||{},evo=evState()==="on",b='<div class="small qhint">깨면 🎁 상자 · 셋 다 깨면 큰 상자'+(evo?' · 하나당 겨울 산 1칸':'')+'</div>';
 if(evo){var pd=evPending();b+='<button class="qevt" id="qevt"><img src="img/mt/steps.png" alt=""><span><b>퀘스트 1개 = 걸음 1개</b><small>'+(pd?'지금 걸음 '+pd+'개 모였어! 산 오르러 가자':'겨울 산 '+ev().pos+'/'+EVENT.top+'칸 · 깨면 바로 걸음이 쌓여')+'</small></span><img class="qga" src="img/ic/go_arrow.png" alt=""></button>';}
 dq.q.forEach(function(id){var q=qdef(id),p=Math.min(q.n,dq.p[id]||0),ok=dq.done[id];
  b+='<div class="qcard'+(ok?" ok":"")+'"><div class="qc1"><span>'+(ok?"✅":"⬜")+' '+q.t+'</span><span class="small">'+(evo?'<span class="qst1">👣+1</span> ':'')+(ok?"완료":p+'/'+q.n)+'</span></div><div class="bar"><i style="width:'+Math.round(p/q.n*100)+'%"></i></div>'+
  (ok&&ch[id]===1?'<button class="qchest" data-qc="'+id+'">'+icon("chest","qci")+'상자 열기</button>':ok?'':qgoBtn(q.ev))+'</div>';});
 if(ch._all===1)b+='<button class="qchest big" data-qc="_all">'+icon("chest","qci")+'올클 보너스 큰 상자 열기</button>';
 return b;}
function bindDaily(root,after){
 root.querySelectorAll("[data-qc]").forEach(function(x){x.onclick=function(){if(after)after();questChest(x.getAttribute("data-qc"));};});
 root.querySelectorAll("[data-go]").forEach(function(x){x.onclick=function(){if(after)after();QGO[x.getAttribute("data-go")][1]();};});var qe=root.querySelector("#qevt");if(qe)qe.onclick=function(){if(after)after();TAB="event";mtnTab();};}
function questSheet(){var sh=hubSheet("🎯 오늘의 퀘스트",dailyHTML());bindDaily(sh,function(){sh.remove();});}
/* --- 주간 퀘스트 --- */
var WQ=[{id:"wl",t:"레슨 12개 끝내기",n:12,ev:"lesson",g:60},{id:"wc",t:"문제 120개 맞히기",n:120,ev:"correct",g:60},{id:"wp",t:"올킬 3번 하기",n:3,ev:"perfect",g:80},{id:"wr",t:"간격·오답 복습 5번",n:5,ev:"review",g:60},{id:"wx",t:"XP 250 모으기",n:250,ev:"xp",g:70}],WQ_ALL=150;
function wq(){var k=weekKey();if(!S.wq||S.wq.k!==k)S.wq={k:k,p:{},c:{},all:0};return S.wq;}
function wevt(ev,n){var w=wq();n=n||1;WQ.forEach(function(q){if(q.ev!==ev||w.c[q.id])return;w.p[q.id]=Math.min(q.n,(w.p[q.id]||0)+n);});}
function wqDone(q){return (wq().p[q.id]||0)>=q.n;}
function weeklyHTML(){var w=wq(),n=0;var b='<div class="small qhint">한 주 동안 모으는 퀘스트 · 월요일 0시에 새로 시작해 · 다 깨면 보너스 💎'+WQ_ALL+'</div>';
 WQ.forEach(function(q){var p=Math.min(q.n,w.p[q.id]||0),ok=p>=q.n,got=w.c[q.id];if(ok)n++;
  b+='<div class="qcard'+(got?" ok":"")+'"><div class="qc1"><span>'+(got?"✅":ok?"🎁":"⬜")+' '+q.t+'</span><span class="small">'+(got?"받음":p+'/'+q.n)+'</span></div><div class="bar"><i style="width:'+Math.round(p/q.n*100)+'%"></i></div>'+(ok&&!got?'<button class="qchest" data-wc="'+q.id+'">'+icon("gem","qci")+'💎'+q.g+' 받기</button>':ok?'':qgoBtn(q.ev))+'</div>';});
 var allOk=WQ.every(function(q){return w.c[q.id];});
 if(allOk&&!w.all)b+='<button class="qchest big" data-wc="_all">'+icon("chest","qci")+'주간 올클 보너스 💎'+WQ_ALL+' 받기</button>';
 else if(w.all)b+='<div class="small" style="text-align:center;margin-top:8px">🎉 이번 주 퀘스트 올클!</div>';
 return b;}
function bindWeekly(root,redo){root.querySelectorAll("[data-wc]").forEach(function(x){x.onclick=function(){var w=wq(),id=x.getAttribute("data-wc"),g=0;
  if(id==="_all"){if(w.all)return;w.all=1;g=WQ_ALL;}else{var q=WQ.filter(function(z){return z.id===id;})[0];if(!q||w.c[id]||!wqDone(q))return;w.c[id]=1;g=q.g;}
  S.gems+=g;save();syncUp();play("yay");rwPop("img/finny_rw_gem.png","💎 +"+g);redo();};});}
function hubItem(id,ic,t,sub){return '<button class="hitem" id="'+id+'"><span class="hic">'+ic+'</span><span class="htx"><b>'+t+'</b><span>'+sub+'</span></span><img class="qga" src="img/ic/go_arrow.png" alt=""></button>';}
function practiceSheet(){var tn=TRAPS.filter(function(t){return UNIT_OF[t.u]===S.course;}).length,wn=poolOf("wrong").length,dn=poolOf("due").length;
 var sh=hubSheet("🏋️ 연습 · 복습",'<div class="hgrp">복습</div>'+hubItem("r_due","🔁","간격 복습",dn?dn+"문제 대기 중":"오늘은 없음")+hubItem("r_wr","📒","오답 복습",wn?wn+"문제":"없음")+hubItem("r_all","⭐","전체 랜덤","섞어서 10문제")+'<div class="hgrp">연습</div>'+hubItem("p_ty","🎯","유형별 연습","단답형·순서 배열·사료 등 · 섹션·파트 골라서")+hubItem("p_nw","✨","안 풀어본 문제",poolOf("new").length+"문제 남음")+hubItem("p_ex","⏱","실전 모드","시간 제한 · 마지막에 채점")+hubItem("p_wn","📒","오답노트","틀린 문제 모아보기")+hubItem("p_tl","🗓️","연표","주제별 사건 지도")+hubItem("p_tr","🪤","함정 카드","헷갈리는 짝 "+tn+"장"));
 [["r_due","due"],["r_wr","wrong"],["r_all","all"]].forEach(function(x){sh.querySelector("#"+x[0]).onclick=function(){sh.remove();start(x[1]);};});
 sh.querySelector("#p_ex").onclick=function(){sh.remove();examSheet();};sh.querySelector("#p_wn").onclick=function(){sh.remove();wrongNote();};
 sh.querySelector("#p_nw").onclick=function(){sh.remove();newSheet();};sh.querySelector("#p_ty").onclick=function(){sh.remove();typeSheet();};sh.querySelector("#p_tl").onclick=function(){sh.remove();timeline();};sh.querySelector("#p_tr").onclick=function(){sh.remove();trapCards(0);};}
/* 2.14.2.t10 유형별 연습: 유형 고르고 섹션·파트 골라 10문제(하트 안 깎임). 순서 배열은 고른 범위 사건 전체를 섞어 매번 새로 만듦(같은 해 사건 규칙은 years.js evOk) */
var TYPES=[["short","✍️","단답형","이름 쓰기·직접 쓰기",function(x){return x.t==="fill"||x.t==="type";}],
 ["ord","📅","순서 배열","고른 범위 사건을 모두 섞어서",function(x){return x.t==="order"||x.t==="tl";}],
 ["mcq","🔘","고르기","선택지 고르기·보기 고르기",function(x){return (x.t==="mcq"||x.t==="bogi")&&!x.src&&!x.tb&&!x.map;}],
 ["ox","⭕","O / X","맞는 말 틀린 말",function(x){return x.t==="ox";}],
 ["clz","🃏","빈칸 카드","카드 골라 빈칸·문장 완성",function(x){return x.t==="cloze"||x.t==="slot";}],
 ["mt","🔗","짝 맞추기","이름과 설명 짝",function(x){return x.t==="match";}],
 ["spot","🔍","틀린 곳 찾기","문장에서 틀린 곳 고치기",function(x){return x.t==="spot";}],
 ["src","📜","사료·자료·지도","원문·표·지도 읽고 풀기",function(x){return !!(x.src||x.tb||x.map);}],["pic","🖼️","그림·대화 자료","장면 그림·대화 보고 풀기",function(x){return !!(x.img||x.imgs||x.talk||x.gid==="talk"||x.gid==="sceneBogi"||x.gid==="scene"||x.gid==="sceneDef"||x.gid==="sceneEra");}],
 ["dr","🗂️","분류하기","드래그로 나누기",function(x){return x.t==="drag"||x.t==="sort";}]];
function tyUnits(){return course().units.filter(function(u){return !isIntro(u.id);});}
function tyGroup(u){if(u.sec){var sc=(course().secs||[])[u.sec-1];return ["s"+u.sec,"섹션 "+u.sec+(sc?" · "+sc.name:"")];}var m=String(u.name).match(/^([ⅠⅡⅢⅣⅤ])/);return m?[m[1],"대단원 "+m[1]]:["all","전체"];}
function tyEv(us){if(typeof EV==="undefined")return 0;var m={};EV.forEach(function(e){if(us.indexOf(e[0])>=0)m[e[3]]=1;});return Object.keys(m).length;}
function tyPool(id){var p=String(id).split(":"),ty=TYPES.filter(function(t){return t[0]===p[1];})[0],us=(p[2]||"").split(",").filter(Boolean),sk=skipIds();if(!ty||!us.length)return [];
 COURSES.forEach(function(co){if(co.id===S.course)co.units.forEach(function(u){if(u.is2&&us.indexOf(u.id)>=0&&typeof scFill==='function')scFill(u.id);});});
 var base=BANK.filter(function(x){return UNIT_OF[x.u]===S.course&&us.indexOf(x.u)>=0&&!isIntro(x.u)&&!x.flq&&!x.gen&&!sk[x.id]&&ty[4](x);});
 if(ty[0]==="ord"&&tyEv(us)>=4){var g=[];for(var k=0;k<10;k++)g.push({u:us[0],t:"order",gen:k%3===2?"tl":"ord",lv:1,n:k%2?5:4,span:us,q:"📅 연도 순서",it:[],ev:[],e:"",id:"ty|ord|"+k});return g;}
 /* 2.16.0: 유형별 연습은 고른 유형 그대로(반복 출제 변형이 단답형→고르기처럼 유형을 바꾸지 않게) */
 return base.map(function(x){return Object.assign({},x,{_kt:1});});}
function typeSheet(){var us=tyUnits(),sel={};us.forEach(function(u){if(inRange(u.id))sel[u.id]=1;});if(!Object.keys(sel).length)us.forEach(function(u){sel[u.id]=1;});
 var sh=hubSheet("🎯 유형별 연습",'<div class="small" style="margin:0 2px 8px">범위를 고르고 유형을 누르면 10문제! 하트는 안 깎여.</div><div class="tyrange" id="tyr"></div><div class="hgrp">유형</div><div id="tyl"></div>');
 var gs=[],gm={};us.forEach(function(u){var g=tyGroup(u);if(!gm[g[0]]){gm[g[0]]={k:g[0],n:g[1],us:[]};gs.push(gm[g[0]]);}gm[g[0]].us.push(u);});
 function ids(){return us.filter(function(u){return sel[u.id];}).map(function(u){return u.id;});}
 function draw(){var r=sh.querySelector("#tyr");r.innerHTML=gs.map(function(g){var on=g.us.every(function(u){return sel[u.id];}),some=g.us.some(function(u){return sel[u.id];});return '<div class="tyg"><button class="tygh'+(on?" on":some?" part":"")+'" data-tg="'+g.k+'">'+(on?"✓ ":"")+esc(g.n)+'</button><div class="tychips">'+g.us.map(function(u){return '<button class="tyc'+(sel[u.id]?" on":"")+'" data-tu="'+u.id+'">'+esc(ujNum(u))+' '+esc(u.title||u.name.replace(/^(?:주제 )?(?:[0-9]+|[ⅠⅡⅢⅣⅤ]-\d) · /,""))+'</button>';}).join("")+'</div></div>';}).join("");
  r.querySelectorAll("[data-tg]").forEach(function(b){b.onclick=function(){var g=gm[b.dataset.tg],on=g.us.every(function(u){return sel[u.id];});g.us.forEach(function(u){if(on)delete sel[u.id];else sel[u.id]=1;});draw();};});
  r.querySelectorAll("[data-tu]").forEach(function(b){b.onclick=function(){var u=b.dataset.tu;if(sel[u])delete sel[u];else sel[u]=1;draw();};});
  var I=ids(),l=sh.querySelector("#tyl");l.innerHTML=TYPES.map(function(t){var n=tyPool("ty:"+t[0]+":"+I.join(",")).length,ev=t[0]==="ord"?tyEv(I):0;var sub=t[0]==="ord"&&ev>=4?"사건 "+ev+"개를 섞어서 매번 새로":n?t[3]+" · "+n+"문제":"이 범위엔 없어";return '<button class="hitem" data-ty="'+t[0]+'"'+(n?'':' disabled')+'><span class="hic">'+t[1]+'</span><span class="htx"><b>'+t[2]+'</b><span>'+sub+'</span></span><img class="qga" src="img/ic/go_arrow.png" alt=""></button>';}).join("");
  l.querySelectorAll("[data-ty]").forEach(function(b){b.onclick=function(){var I=ids();if(!I.length){toast("범위를 하나 이상 골라 줘");return;}sh.remove();start("ty:"+b.dataset.ty+":"+I.join(","));};});}
 draw();}
/* ===== 2.14.2.t11 친구 대결(PvP): 범위·문제 수·판돈을 골라 친구에게 도전 → 같은 문제(보기 순서까지 같게 서버에 저장)로 겨룸.
   판돈은 서버가 맡아 두고(duel_create·duel_answer) 승자가 합계를 받음(grants). 맞힌 개수 → 같으면 시간 짧은 쪽. server/v34.sql 필요 ===== */
var DUEL_N=[5,10,15,20],DUEL_ST=[0,10,30,50,100,300,500];
/* 대결 모드(희성: 실시간은 아직) — ta 타임어택(문제당 20초) · free 시간 제한 없음(맞힌 개수만) · speed 스피드(문제마다 더 빨리 맞힌 쪽 1점) */
var DUEL_M={ta:["⏱","타임어택","문제당 20초 · 많이 맞히기, 같으면 빨리 끝낸 쪽"],free:["🧘","시간 제한 없음","천천히 · 맞힌 개수만, 같으면 무승부"],speed:["⚡","스피드","문제마다 더 빨리 맞힌 쪽이 1점"]};
function duelMode(m){return DUEL_M[m]?m:"ta";}
function duelErr(e){var m=String(e&&e.message||e);return /function|does not exist|찾을 수 없|schema cache/.test(m)?"친구 대결은 서버 업데이트 뒤에 열려 (곧!)":m;}
function duelPool(us){return BANK.filter(function(x){return UNIT_OF[x.u]===S.course&&us.indexOf(x.u)>=0&&!isIntro(x.u)&&!x.flq&&!x.pick&&!x.lrn&&!x.cg&&x.t!=="learn";});}
/* 신청자 기기에서 문제를 화면에 낼 모양 그대로 만들어 둠(instQ·연도 문제 생성) → 받은 사람도 똑같이 */
/* 2.17.2.t2: 대결 범위 = 나와 친구 범위가 겹치는 곳. 개념 제외(oorC)는 둘을 합쳐 적용 */
var DUELF=null;function duelOorC(){var m=Object.assign({},S.oorC||{});if(DUELF&&DUELF.oorC){var rr=+DUELF.rngReset||0;Object.keys(DUELF.oorC).forEach(function(k){var v=+DUELF.oorC[k]||0;if(v%2===1&&v/2>=rr&&!(m[k]%2===1))m[k]=v;});}return m;}
function duelFOut(uid){return !!(DUELF&&DUELF.oor&&DUELF.oor[uid]);}
function duelCnt(I){var o0=S.oorC;S.oorC=duelOorC();CXV++;try{return duelPool(I).filter(function(x){return x.gen||cxCheck(x)!==2;}).length;}finally{S.oorC=o0;CXV++;}}
function duelSnap(us,n){var o0=S.oorC,r;S.oorC=duelOorC();CXV++;try{r=duelSnap0(us,n);}finally{S.oorC=o0;CXV++;}return r;}
function duelSnap0(us,n){var pool=duelPool(us).filter(function(x){return x.gen||cxCheck(x)!==2;}),gq=pool.filter(function(x){return x.gen;}),bq=pool.filter(function(x){return !x.gen;}),ng=gq.length?Math.min(Math.max(1,Math.round(n/6)),gq.length):0,pick=shuf(bq).slice(0,n-ng).concat(shuf(gq).slice(0,ng));
 return shuf(pick).map(function(x){var y=x.gen?genYearQ(x,us):instQ(cxTrim(x));if(!y)return null;if(!x.gen&&cxCheck(y)===2)return null;y=JSON.parse(JSON.stringify(y));y._i=1;delete y.gen;y.duel=1;return y;}).filter(function(y){return y&&y.t;});}
function duelLabel(us){var all=course().units.filter(function(u){return !isIntro(u.id);}),gs={};all.forEach(function(u){var g=tyGroup(u);(gs[g[0]]=gs[g[0]]||{n:g[1],a:0,s:0}).a++;if(us.indexOf(u.id)>=0)gs[g[0]].s++;});
 var full=Object.keys(gs).filter(function(k){return gs[k].s&&gs[k].s===gs[k].a;}).map(function(k){return gs[k].n.split(" · ")[0];}),part=us.filter(function(id){var u=unitOf(id),g=tyGroup(u);return gs[g[0]].s!==gs[g[0]].a;}).map(function(id){return ujNum(unitOf(id));});
 return (course().name||"")+" · "+full.concat(part).slice(0,4).join(", ")+(full.length+part.length>4?" 외":"");}
function duelSheet(friends,pre){friends=(friends||[]).filter(function(r){return r.status==="friend";});if(!friends.length){toast("친구가 있어야 대결할 수 있어");return;}
 var us=course().units.filter(function(u){return !isIntro(u.id);}),sel={},to=pre||friends[0].player_id,n=10,st=0,md="ta";function selDef(){sel={};us.forEach(function(u){if(inRange(u.id)&&!duelFOut(u.id))sel[u.id]=1;});if(!Object.keys(sel).length)us.forEach(function(u){if(!duelFOut(u.id))sel[u.id]=1;});}DUELF=null;selDef();
 var frq=0;function loadF(){var q=++frq;DUELF=null;selDef();rpc("duel_range",{p_token:S.acc.token,p_other:to}).then(function(r){if(q!==frq)return;DUELF=r||{};selDef();draw();},function(){if(q!==frq)return;DUELF={none:1};draw();});}
 var gs=[],gm={};us.forEach(function(u){var g=tyGroup(u);if(!gm[g[0]]){gm[g[0]]={k:g[0],n:g[1],us:[]};gs.push(gm[g[0]]);}gm[g[0]].us.push(u);});
 var sh=hubSheet("⚔️ 친구 대결",'<div class="small" style="margin:0 2px 8px">같은 문제로 겨뤄! 맞힌 개수가 많은 쪽이 이기고, 같으면 더 빨리 푼 쪽이 이겨. 판돈을 걸면 이긴 사람이 둘 다 가져가.</div><div class="lbl">상대</div><div class="chips" id="dto"></div><div class="lbl">범위 · '+esc(course().name||"")+'</div><div class="tyrange" id="dr"></div><div class="lbl">대결 모드</div><div id="dmd" class="dmodes"></div><div class="lbl">문제 수</div><div class="chips" id="dn"></div><div class="lbl">판돈 <span class="small">(내 보석 '+fmtN(S.gems)+')</span></div><div class="chips" id="ds"></div><div class="small" id="dinfo" style="margin:8px 2px"></div><button class="btn" id="dgo">도전 보내고 바로 풀기</button>');
 function ids(){return us.filter(function(u){return sel[u.id]&&!duelFOut(u.id);}).map(function(u){return u.id;});}
 function draw(){sh.querySelector("#dto").innerHTML=friends.map(function(f){return '<button class="cchip2'+(f.player_id===to?" sel":"")+'" data-to="'+f.player_id+'">'+esc(f.name)+'</button>';}).join("");
  sh.querySelector("#dr").innerHTML=gs.map(function(g){var on=g.us.every(function(u){return sel[u.id];}),some=g.us.some(function(u){return sel[u.id];});return '<div class="tyg"><button class="tygh'+(on?" on":some?" part":"")+'" data-tg="'+g.k+'">'+(on?"✓ ":"")+esc(g.n)+'</button><div class="tychips">'+g.us.map(function(u){return '<button class="tyc'+(sel[u.id]&&!duelFOut(u.id)?" on":"")+'" data-tu="'+u.id+'"'+(duelFOut(u.id)?' disabled title="친구 시험 범위 밖"':'')+'>'+esc(ujNum(u))+' '+esc(u.title||u.name.replace(/^(?:주제 )?(?:[0-9]+|[ⅠⅡⅢⅣⅤ]-\d) · /,""))+'</button>';}).join("")+'</div></div>';}).join("");
  sh.querySelector("#dmd").innerHTML=Object.keys(DUEL_M).map(function(k){var m=DUEL_M[k];return '<button class="dmode'+(k===md?" on":"")+'" data-md="'+k+'"><b>'+m[0]+' '+m[1]+'</b><small>'+m[2]+'</small></button>';}).join("");
  sh.querySelector("#dn").innerHTML=DUEL_N.map(function(k){return '<button class="cchip2'+(k===n?" sel":"")+'" data-n="'+k+'">'+k+'문제</button>';}).join("");
  sh.querySelector("#ds").innerHTML=DUEL_ST.map(function(k){return '<button class="cchip2'+(k===st?" sel":"")+'" data-s="'+k+'"'+(k>S.gems?' disabled':'')+'>'+(k?"💎 "+k:"안 걸기")+'</button>';}).join("");
  var I=ids(),pn=duelCnt(I);sh.querySelector("#dinfo").textContent=(!DUELF?"친구 시험 범위 확인 중… · ":DUELF.none?"":"나와 친구 시험 범위가 겹치는 곳에서만 나와 · ")+(I.length?"이 범위 문제 "+pn+"개 중 "+Math.min(n,pn)+"개 · "+(md==="ta"?"제한 시간 "+fmtSec(n*20000):"시간 제한 없음")+(st?" · 이기면 💎"+st*2:""):"범위를 골라 줘");sh.querySelector("#dgo").disabled=!I.length||pn<3;
  sh.querySelectorAll("[data-to]").forEach(function(b){b.onclick=function(){if(to===b.dataset.to)return;to=b.dataset.to;loadF();draw();};});
  sh.querySelectorAll("[data-tg]").forEach(function(b){b.onclick=function(){var g=gm[b.dataset.tg],gu=g.us.filter(function(u){return !duelFOut(u.id);}),on=gu.every(function(u){return sel[u.id];});gu.forEach(function(u){if(on)delete sel[u.id];else sel[u.id]=1;});draw();};});
  sh.querySelectorAll("[data-tu]").forEach(function(b){b.onclick=function(){var u=b.dataset.tu;if(duelFOut(u))return;if(sel[u])delete sel[u];else sel[u]=1;draw();};});
  sh.querySelectorAll("[data-n]").forEach(function(b){b.onclick=function(){n=+b.dataset.n;draw();};});sh.querySelectorAll("[data-md]").forEach(function(b){b.onclick=function(){md=b.dataset.md;draw();};});
  sh.querySelectorAll("[data-s]").forEach(function(b){b.onclick=function(){st=+b.dataset.s;draw();};});}
 sh.querySelector("#dgo").onclick=function(){var I=ids(),qs=duelSnap(I,n);if(qs.length<3){toast("이 범위엔 문제가 모자라");return;}if(st>S.gems){toast("보석이 모자라");return;}
  var b=this;b.disabled=true;b.textContent="보내는 중…";var f=friends.filter(function(z){return z.player_id===to;})[0],lb=duelLabel(I);
  walletSync().then(function(){return rpc("duel_create",{p_token:S.acc.token,p_to:to,p_course:S.course,p_units:I,p_label:lb,p_n:qs.length,p_stake:st,p_qs:qs,p_mode:md});})
   .then(function(r){sh.remove();walletSync();toast("⚔️ "+(f?f.name:"친구")+"에게 도전을 보냈어! 이제 네 차례");duelPlay({id:r.id,qs:qs,stake:st,label:lb,mode:md,other:f?f.name:""},"from");})
   .catch(function(e){b.disabled=false;b.textContent="도전 보내고 바로 풀기";toast(duelErr(e));});};
 loadF();draw();}
function duelPlay(d,role){var qs=d.qs||[];if(!qs.length){toast("문제를 못 불러왔어");return;}var md=duelMode(d.mode),lim=md==="ta"?qs.length*20000:6*3600000;
 L={uid:"duel",practice:true,exam:{end:Date.now()+lim,min:qs.length,units:[],res:[],t0:Date.now(),duel:{id:d.id,role:role,stake:d.stake||0,label:d.label||"",other:d.other||"",mode:md}},q:qs,i:0,total:qs.length,done:0,xp:0,retry:{},combo:0};render();
 var iv=setInterval(function(){if(!L||!L.exam||!L.exam.duel){clearInterval(iv);return;}var left=L.exam.end-Date.now(),el=document.getElementById("tmr");if(el){if(md==="ta"){el.textContent=fmtT(left);el.parentNode.classList.toggle("hurry",left<15000);}else el.textContent=fmtT(Date.now()-L.exam.t0);}
  if(left<=0){clearInterval(iv);toast("⏰ 시간 끝!");examFinish();}},250);}
function duelWhy(res,role){res=String(res||"");if(res==="time")return "점수가 같아서 시간으로 갈렸어";if(res.indexOf("speed:")===0){var p=res.split(":"),a=+p[1],b=+p[2];if(role!=="from"){var t=a;a=b;b=t;}return "⚡ 문제 승부 "+a+" : "+b;}if(res==="forfeit")return "상대가 기한 안에 안 풀었어";return "";}
function fmtSec(ms){var s=Math.round((ms||0)/1000);return Math.floor(s/60)+":"+("0"+s%60).slice(-2);}
function duelFinish(){var E=L.exam,D=E.duel,n=L.q.length,c=E.res.filter(function(r){return r.ok;}).length,ms=Math.max(0,Math.min(E.end-E.t0,Date.now()-E.t0)),det=E.res.map(function(r){return [r.ok?1:0,Math.round(r.ms||0)];}),gain=c*2;if(dblOn())gain*=2;
 weekRoll();S.xp+=gain;S.wk.xp+=gain;addCX(gain);if(S.daily.d!==today())S.daily={d:today(),xp:0};S.daily.xp+=gain;var s1=st();s1.duels=(s1.duels||0)+1;save();syncUp();play("complete");L=null;
 var wrong=E.res.filter(function(r){return !r.ok;});
 function screen(msg,sub){var h='<div class="lesson"><div class="done" style="padding-bottom:120px"><img class="mascot pop" src="img/finny_'+(c/n>=.7?"cheer":"happy")+'.png" alt=""><h2>⚔️ '+c+' / '+n+'</h2><div class="bubble solo">'+msg+'</div><div class="cards"><div class="card"><div class="k" style="background:#15803d">맞힘</div><div class="v">'+c+'</div></div><div class="card"><div class="k" style="background:#4f46e5">시간</div><div class="v">'+fmtSec(ms)+'</div></div><div class="card"><div class="k" style="background:#b45309">XP</div><div class="v">+'+gain+'</div></div></div>'+(sub?'<p class="small" id="dsub">'+sub+'</p>':'');
  if(wrong.length){h+='<div class="lbl" style="text-align:left">❌ 틀린 문제 '+wrong.length+'개</div>';wrong.forEach(function(r){var x=r.x;h+='<div class="wn"><div class="wnq">'+esc(x.t==="tl"?"'"+x.tg+"' 위치":qText(x))+'</div><div class="wna">정답: <b>'+esc(ansText(x))+'</b></div>'+(x.e?'<div class="small">💡 '+esc(x.e)+'</div>':'')+'</div>';});}
  h+='</div><div class="foot"><div class="in"><button class="btn" id="hm">친구 탭으로</button></div></div></div>';app.innerHTML="";app.appendChild($(h));document.getElementById("hm").onclick=function(){TAB="friends";SOC="friends";friendsTab();};}
 screen("제출하는 중…","");
 rpc("duel_submit",{p_token:S.acc.token,p_id:D.id,p_score:c,p_ms:ms,p_det:det}).then(function(r){if(r&&r.status==="done"){claimGrants();setTimeout(function(){walletSync();},800);
   var win=r.winner===S.acc.id,draw=!r.winner;screen(draw?"무승부! 판돈은 돌려받아 🤝":win?"🏆 이겼어!"+(D.stake?" 보석 💎"+D.stake*2+" 획득!":""):"아깝다! 이번엔 "+esc(D.other||"친구")+"가 이겼어 😭",duelWhy(r.result,D.role));if(win)play("yay");}
  else screen(D.role==="from"?"도전장 보냈어! "+esc(D.other||"친구")+"가 풀면 결과가 나와 ⚔️":"제출 완료! 결과를 기다려",D.stake?"판돈 💎"+D.stake+" 걸려 있어":"");})
  .catch(function(e){screen("제출을 못 했어 😢",esc(duelErr(e)));});}
/* 친구 탭 대결 목록 */
function duelList(box,friends){if(!box)return;box.innerHTML='<div class="small" style="padding:8px">불러오는 중…</div>';
 rpc("duel_list",{p_token:S.acc.token}).then(function(rows){rows=rows||[];DUELS=rows;duelNotify(rows);
  if(!rows.length){box.innerHTML='<div class="goal small">아직 대결이 없어. 친구에게 도전장을 보내 봐 ⚔️</div>';return;}
  box.innerHTML=rows.map(function(d){var me=d.role==="from",st=d.stake?'💎'+d.stake:'판돈 없음',hd='<div class="dutop"><b>'+(me?esc(d.other_name)+'에게 도전':esc(d.other_name)+'의 도전')+'</b><span class="small">'+fmtAgo(new Date(d.created_at).getTime())+'</span></div><div class="small">'+(DUEL_M[d.mode]?DUEL_M[d.mode][0]+' '+DUEL_M[d.mode][1]+' · ':'')+esc(d.label||"")+' · '+d.n+'문제 · '+st+'</div>',act='',cls='';
   var mine=d.my_score!=null?'내 점수 '+d.my_score+'/'+d.n+' ('+fmtSec(d.my_ms)+')':'';
   if(d.status==="pending"&&!me){cls=' hot';act='<button class="mini-btn ok" data-dacc="'+d.id+'">수락하고 풀기</button><button class="mini-btn" data-drej="'+d.id+'">거절</button>';}
   else if(d.status==="pending"&&me){act=(d.my_score==null?'<button class="mini-btn ok" data-dplay="'+d.id+'">풀기</button>':'<span class="small">'+mine+' · 수락 기다리는 중</span>')+'<button class="mini-btn" data-dcan="'+d.id+'">취소</button>';}
   else if(d.status==="accepted"){act=d.my_score==null?'<button class="mini-btn ok" data-dplay="'+d.id+'">풀기</button>'+(d.other_done?'<span class="small">상대는 다 풀었어!</span>':''):'<span class="small">'+mine+' · '+(d.other_done?'정산 중':'상대 차례')+'</span>';cls=d.my_score==null?' hot':'';}
   else if(d.status==="done"){var win=d.winner===S.acc.id,dr=!d.winner;cls=win?' win':dr?'':' lose';act='<div class="dures">'+(win?'🏆 승리'+(d.stake?' 💎+'+d.stake*2:''):dr?'🤝 무승부':'😭 패배')+'</div><div class="small">나 '+(d.my_score!=null?d.my_score+'/'+d.n+' ('+fmtSec(d.my_ms)+')':'안 풂')+' · '+esc(d.other_name)+' '+(d.other_score!=null?d.other_score+'/'+d.n+' ('+fmtSec(d.other_ms)+')':'안 풂')+(duelWhy(d.result,d.role)?' · '+esc(duelWhy(d.result,d.role)):'')+'</div>';}
   else{cls=' off';act='<span class="small">'+({declined:"거절됨",canceled:"취소됨",expired:"기한 지남"}[d.status]||d.status)+(d.stake?' · 판돈 돌려받음':'')+'</span>';}
   return '<div class="duel'+cls+'">'+hd+'<div class="duact">'+act+'</div></div>';}).join("");
  function go(id,role){rpc("duel_get",{p_token:S.acc.token,p_id:+id}).then(function(d){var r=DUELS.filter(function(z){return String(z.id)===String(id);})[0]||{};d.other=r.other_name;duelPlay(d,role);}).catch(function(e){toast(duelErr(e));});}
  box.querySelectorAll("[data-dacc]").forEach(function(b){b.onclick=function(){var id=b.dataset.dacc,d=DUELS.filter(function(z){return String(z.id)===String(id);})[0]||{};
   if(d.stake>S.gems){toast("보석이 모자라 (💎"+d.stake+" 필요)");return;}
   var mm=DUEL_M[duelMode(d.mode)];confirmBox((d.stake?"💎"+d.stake+" 걸고 ":"")+esc(d.other_name||"")+"의 도전을 받을까? 바로 시작해 ("+mm[0]+" "+mm[1]+" · "+d.n+"문제"+(duelMode(d.mode)==="ta"?" · "+fmtSec(d.n*20000):"")+")",function(){walletSync().then(function(){return rpc("duel_answer",{p_token:S.acc.token,p_id:+id,p_accept:true});}).then(function(){walletSync();go(id,"to");}).catch(function(e){toast(duelErr(e));});});};});
  box.querySelectorAll("[data-drej]").forEach(function(b){b.onclick=function(){rpc("duel_answer",{p_token:S.acc.token,p_id:+b.dataset.drej,p_accept:false}).then(function(){toast("도전을 거절했어");duelList(box,friends);}).catch(function(e){toast(duelErr(e));});};});
  box.querySelectorAll("[data-dcan]").forEach(function(b){b.onclick=function(){confirmBox("이 도전을 취소할까? 판돈은 돌려받아",function(){rpc("duel_cancel",{p_token:S.acc.token,p_id:+b.dataset.dcan}).then(function(){toast("취소했어 · 판돈은 지급함에서 받아");claimGrants();duelList(box,friends);}).catch(function(e){toast(duelErr(e));});});};});
  box.querySelectorAll("[data-dplay]").forEach(function(b){b.onclick=function(){var d=DUELS.filter(function(z){return String(z.id)===String(b.dataset.dplay);})[0]||{};go(b.dataset.dplay,d.role);};});})
 .catch(function(e){box.innerHTML='<div class="goal small">'+esc(duelErr(e))+'</div>';});}
var DUELS=[];
/* 켤 때: 받은 도전·결과를 알림함에 */
function duelNotify(rows){(rows||[]).forEach(function(d){if(d.status==="pending"&&d.role==="to")nfAdd("s","du"+d.id,"⚔️ "+d.other_name+"의 대결 도전!",(d.label||"")+" · "+d.n+"문제"+(d.stake?" · 💎"+d.stake:""),{act:"fr"});
  else if(d.status==="done")nfAdd("s","dr"+d.id,(d.winner===S.acc.id?"🏆 대결 승리!":!d.winner?"🤝 대결 무승부":"😭 대결 패배")+" vs "+d.other_name,"나 "+(d.my_score!=null?d.my_score:0)+" : "+(d.other_score!=null?d.other_score:0)+" "+d.other_name,{act:"fr",rd:1});});}
function checkDuels(){if(!loggedIn()||!hasServer())return;rpc("duel_list",{p_token:S.acc.token}).then(function(r){DUELS=r||[];duelNotify(DUELS);}).catch(function(){});}
/* 2.10 단원별 안 풀어본 문제 연습 (poolOf("new:uid"), 하트 안 깎이는 연습, 10문제씩, 안 나온 개념 우선) */
function newSheet(){var us=course().units.filter(function(u){return !isIntro(u.id)&&inRange(u.id);}),all=poolOf("all"),tot=poolOf("new").length;
 var rows=us.map(function(u){var n=all.filter(function(x){return x.u===u.id&&!x.gen;}).length,left=poolOf("new:"+u.id).length,pc=n?Math.round((n-left)/n*100):100;
  return '<button class="hitem" data-nu="'+u.id+'"'+(left?'':' disabled')+'><span class="htx"><b>'+esc(u.name)+'</b><span>'+(left?'안 푼 문제 '+left+'개 · 푼 비율 '+pc+'%':'다 풀었어 ✅')+'</span><span class="qbar"><i style="width:'+pc+'%"></i></span></span><img class="qga" src="img/ic/go_arrow.png" alt=""></button>';}).join("");
 var sh=hubSheet("✨ 안 풀어본 문제",'<div class="small" style="margin:0 2px 8px">레슨·복습에서 아직 한 번도 안 나온 문제만 10개씩 풀어. 하트는 안 깎이고, 아직 안 나온 개념부터 나와.</div>'+hubItem("nw_all","🎲","모든 단원 섞어서",tot+"문제 남음")+rows);
 sh.querySelector("#nw_all").onclick=function(){sh.remove();start("new");};
 sh.querySelectorAll("[data-nu]").forEach(function(b){b.onclick=function(){sh.remove();start("new:"+b.getAttribute("data-nu"));};});}
function reviewSheet(){var wn=poolOf("wrong").length,dn=poolOf("due").length;
 var sh=hubSheet("🔁 복습하기",hubItem("r_due","🔁","간격 복습",dn?dn+"문제 대기 중":"오늘은 없음")+hubItem("r_wr","📒","오답 복습",wn?wn+"문제":"없음")+hubItem("r_all","⭐","전체 랜덤","섞어서 10문제"));
 [["r_due","due"],["r_wr","wrong"],["r_all","all"]].forEach(function(x){sh.querySelector("#"+x[0]).onclick=function(){sh.remove();start(x[1]);};});}
function nextUp(){var us=course().units.filter(function(u){return inRange(u.id);});if(!us.length)us=course().units;var ln=S.lastN;if(ln&&ln.c===S.course){var lu=baseId(ln.key),k0=-1;us.forEach(function(u,k){if(u.id===lu)k0=k;});if(k0>0)us=us.slice(k0).concat(us.slice(0,k0));}for(var k=0;k<us.length;k++){var nd=buildPath(us[k].id),dn=pathDone(us[k].id);if(dn<nd.length)return {u:us[k],pc:Math.round(dn/nd.length*100),done:false};}var u=us[us.length-1];return {u:u,pc:100,done:true};}
function ujNum(u){if(u.td)return u.name.split(" ")[0]+" 개관";if(u.sec)return u.ov?"개관":u.rv?"복습":u.sec+"-"+u.pn;return (u.name.match(/^(?:주제 )?([0-9]+|[ⅠⅡⅢⅣⅤ]-\d)/)||["",""])[1];}
function secDone(n){return course().units.filter(function(z){return z.sec===n&&!z.ov&&!z.rv&&!z.th&&inRange(z.id);}).every(function(z){return pathFull(z.id);});}
/* 2.14.2.t10 쉬는 틈에 다음에 할 개념학습 단원 문제를 미리 만들어 둠(레슨 시작이 바로 열리게) */
function cgPrewarm(){if(!idleLong()){clearTimeout(PRWT);PRWT=setTimeout(cgPrewarm,1200);return;}scWarm();var idle=window.requestIdleCallback||function(f){return setTimeout(f,400);};var us=course().units.filter(function(u){return inRange(u.id);}),ln=S.lastN&&S.lastN.c===S.course?baseId(S.lastN.key):null,want=[];
 if(ln)want.push(ln);us.forEach(function(u){if(want.length<1&&want.indexOf(u.id)<0){var c=cgPath(u.id);if(c.length&&pathDone("c:"+u.id)<c.length)want.push(u.id);}});
 (function nx(){var u=want.shift();if(!u)return;idle(function(){if(!idleLong()||L){want.unshift(u);clearTimeout(PRWT);PRWT=setTimeout(nx,1500);return;}try{var c=cgPath(u);if(c[0])void c[0].items;}catch(e){}nx();});})();}
function learn(){TAB="learn";setTimeout(cgPrewarm,600);regen();weekRoll();applyFreeze();save();if(!S.path)S.path={};
 if(S.daily.d!==today())S.daily={d:today(),xp:0};
 var gx=goalXP(),g=Math.min(100,Math.round(S.daily.xp/gx*100));
 var greet=(S.last===today()&&S.streak>1)?pick(FIN.streak).replace('{n}',S.streak):pick(FIN.hello);
 var h=topbar()+'<div class="home learnpg">';
 h+='<div class="ujump" id="uj"><button class="ujall" id="ujl" aria-label="단원 목록"><span class="uji">☰</span><span class="ujn"><b>목록</b></span></button>'+course().units.map(function(u){var nd=buildPath(u.id),dn=Math.min(realDone(u.id),nd.length),pc=nd.length?Math.round(dn/nd.length*100):0;return '<button data-u="'+u.id+'" style="--c:'+u.c+'"><span class="uji">'+u.ic+'</span><span class="ujn"><b>'+esc(ujNum(u))+'</b> '+esc(u.title||u.name.replace(/^(?:주제 )?(?:[0-9]+|[ⅠⅡⅢⅣⅤ]-\d) · /,""))+'</span><span class="ujp"><i style="width:'+pc+'%"></i></span></button>';}).join("")+'</div>';

 h+='<div class="rgrow"><button class="rgbtn" id="rgb">📌 시험 범위'+(S.oor&&Object.keys(S.oor).filter(function(k){return UNIT_OF[k]===S.course;}).length?' · 단원 '+course().units.filter(function(u){return !inRange(u.id);}).length+'개 뺌':'')+(cxCount(S.course)?' · 개념 '+cxCount(S.course)+'개 뺌':'')+'</button>';if(typeof OVF!=="undefined"&&course().units.some(function(u){return OVF[u.id];}))h+='<button class="rgbtn" id="flr">🧭 흐름 이름'+(S.flowNm&&Object.keys(S.flowNm).length?' · '+Object.keys(S.flowNm).length+'개':'')+'</button>';
 if(S.course==="hk"||S.course==="ss"||S.course==="sc"){var ncd=Object.keys(S.cards||{}).filter(function(k){return UNIT_OF[S.cards[k].u]===S.course;}).length;h+='<button class="rgbtn" id="cdb">🗂️ 카드 보관소 '+ncd+'</button>';}if(S.course==="hk")h+='<button class="rgbtn" id="anb">😄 역사 TMI '+anSeenN()+'/'+ANEC.length+'</button>';
 h+='</div>';
 var psec=0;course().units.forEach(function(u){if(u.sec&&u.sec!==psec){psec=u.sec;var sc=(course().secs||[])[u.sec-1];h+='<div class="sechd" id="sec-'+u.sec+'"><small>섹션 '+u.sec+'</small><b>'+esc(sc?sc.name:'')+'</b></div>';}
  if(u.rv&&inRange(u.id)&&!secDone(u.sec)){h+='<div class="ubanner" id="ub-'+u.id+'" style="background:'+ubg(u.c)+'"><span class="ubic">'+u.ic+'</span><div class="ubtx"><div class="ut1">'+esc(u.name)+'</div><div class="ut2">섹션 '+u.sec+'의 파트를 모두 끝내면 열려</div></div></div><div class="advlock">'+icon("lock","qi")+' 섹션 복습 · 앞 파트 경로를 다 끝내면 열려</div>';return;}
  if(!inRange(u.id)){h+='<div class="ubanner oor" id="ub-'+u.id+'"><span class="ubic">'+u.ic+'</span><div class="ubtx"><div class="ut1">'+esc(u.name)+'</div><div class="ut2">시험 범위 아님 · 건너뜀</div></div><button class="oorin" data-rgon="'+u.id+'">다시 포함</button></div>';return;}var nodes=buildPath(u.id),done=pathDone(u.id),adv=buildPath(u.id+"+");
  var rdn=Math.min(realDone(u.id),nodes.length),upc=nodes.length?Math.round(rdn/nodes.length*100):0;h+='<div class="ubanner" id="ub-'+u.id+'" style="background:'+ubg(u.c)+'"><span class="ubic">'+u.ic+'</span><div class="ubtx"><div class="ut1">'+esc(u.name)+'</div><div class="ulv">'+lvHTML(u.id)+'</div><div class="ut2">'+rdn+' / '+nodes.length+' 완료'+(adv.length&&done>=nodes.length?' · '+icon("adv","advi")+'심화 '+Math.min(pathDone(u.id+"+"),adv.length)+' / '+adv.length:'')+'</div><div class="ubar"><i style="width:'+upc+'%"></i></div></div><button class="ufold" data-uf="'+u.id+'">'+(isFold(u.id)?'펼치기 ▾':'접기 ▴')+'</button></div><div class="ubody'+(isFold(u.id)?' fold':'')+'" id="ubd-'+u.id+'">';
  if(u.td&&u.tq)h+='<div class="phdr tdq">🧭 큰 질문 · '+esc(u.tq)+'</div>';
  var bgk="b:"+u.id,bgn=buildPath(bgk);if(bgn.length){h+='<div class="phdr tdq">🧭 큰 그림 · '+esc((typeof TDQ!=="undefined"&&TDQ[u.id])||"단원 전체 먼저 보기")+'</div>'+pathHTML(bgk,u.c);}
  var cgk="c:"+u.id,cgn=buildPath(cgk);if(cgn.length){var cgd=pathDone(cgk)>=cgn.length;if(cgd)h+='<button class="cgfold" data-cgf="'+u.id+'">✏️ 개념학습 '+cgn.length+'회 완료 · 다시 보기 ▾</button>';h+='<div class="cgwrap'+(cgd?" fold":"")+'" id="cgw-'+u.id+'"><div class="phdr">✏️ 개념학습 · 보고 고르면서 익히기</div>'+(cgd?'':'<button class="jumpall" data-jk="'+cgk+'"><span>⏩</span><span><b>이미 알아? 개념학습 건너뛰기</b><small>짧은 테스트를 통과하면 바로 문제 풀이로 넘어가</small></span></button>')+pathHTML(cgk,u.c)+'</div>'+(cgd?'':'<div class="phdr">📚 문제 풀이 · 개념학습 끝나면 열려</div>');}
  if(isIntro(u.id)&&done<nodes.length)h+='<button class="jumpall" data-jk="'+u.id+'"><span>⏩</span><span><b>이미 알아? 건너뛰기</b><small>짧은 테스트를 통과하면 이 단원을 바로 끝낼 수 있어</small></span></button>';
  h+=pathHTML(u.id,u.c);h+='<button class="oorb" data-rgoff="'+u.id+'">이 단원은 시험 범위 아님 · 건너뛰기</button>';
  var xk=u.id+"!",xp=buildPath(xk);
  if(adv.length){if(done>=nodes.length){h+='<div class="advhead">'+icon("adv","advh")+'<span>심화 단계</span></div>'+pathHTML(u.id+"+","#7c3aed");if(xp.length){if(pathDone(u.id+"+")>=adv.length)h+='<div class="advhead xhead"><span>💀 극난도 단계</span></div>'+pathHTML(xk,"#111827");else h+='<div class="advlock">💀 극난도 단계 · 심화 평가를 통과하면 열려<button class="advj xj" data-hj="'+u.id+'!">⏩ 테스트로 극난도 바로 가기</button></div>';}}
   else h+='<div class="advlock">'+icon("lock","qi")+' 심화 단계 · 단원 평가를 통과하면 열려<button class="advj" data-hj="'+u.id+'+">⏩ 테스트로 심화 바로 가기</button></div>';}h+='</div>';});
 h+='<div class="small" style="text-align:center;margin:10px 0 4px">'+(infOn()?'♾️ 무한 하트 '+fmtLeft(S.infUntil-Date.now())+' 남음 · ':'')+(S.hearts<5&&!infOn()?'❤️ 1개 충전까지 약 '+Math.max(1,30-Math.floor((Date.now()-S.hts)/60000))+'분':'')+'</div></div>';
 var el=mount(h);
 var uj=el.querySelector("#uj");var ujl=el.querySelector("#ujl");if(ujl)ujl.onclick=function(){unitList(el);};el.querySelectorAll("#uj [data-u]").forEach(function(b){b.onclick=function(){var uid=b.getAttribute("data-u");if(b.classList.contains("on")){unitList(el);return;}if(isFold(uid)){setFold(uid,false);var bd=el.querySelector("#ubd-"+uid);if(bd)bd.classList.remove("fold");var fb=el.querySelector('[data-uf="'+uid+'"]');if(fb)fb.textContent="접기 ▴";}var t=el.querySelector("#ub-"+uid);if(t)t.scrollIntoView({behavior:"smooth",block:"start"});};});
 function ujOn(id){var b=uj&&uj.querySelector('[data-u="'+id+'"]');if(!b||b.classList.contains("on"))return;uj.querySelectorAll(".on").forEach(function(z){z.classList.remove("on");});b.classList.add("on");uj.scrollTo({left:b.offsetLeft-(uj.clientWidth-b.offsetWidth)/2,behavior:"smooth"});}
 var lc=lastNext(el);ujOn(lc?baseId(lc.getAttribute("data-k")):nextUp().u.id);if(learn._sc)window.removeEventListener("scroll",learn._sc);learn._sc=function(){if(TAB!=="learn")return;var bs=el.querySelectorAll(".ubanner"),cur=null;for(var k=0;k<bs.length;k++){if(bs[k].getBoundingClientRect().top<window.innerHeight*0.45)cur=bs[k];}if(cur)ujOn(cur.id.slice(3));};window.addEventListener("scroll",learn._sc,{passive:true});
 el.querySelectorAll(".node").forEach(function(b){b.onclick=function(){nodeCard(b.getAttribute("data-k"),+b.getAttribute("data-i"));};});
el.querySelector("#rgb").onclick=rangeSheet;var flr=el.querySelector("#flr");if(flr)flr.onclick=flowSheet;var cdb=el.querySelector("#cdb");if(cdb)cdb.onclick=cardSheet;var anb=el.querySelector("#anb");if(anb)anb.onclick=anSheet;el.querySelectorAll("[data-uf]").forEach(function(b){b.onclick=function(e){e.stopPropagation();var id=b.getAttribute("data-uf"),on=!isFold(id);setFold(id,on);el.querySelector("#ubd-"+id).classList.toggle("fold",on);b.textContent=on?"펼치기 ▾":"접기 ▴";};});el.querySelectorAll("[data-rgon]").forEach(function(b){b.onclick=function(){setRange(b.getAttribute("data-rgon"),true);learn();};});el.querySelectorAll("[data-rgoff]").forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-rgoff");if(course().units.filter(function(u){return inRange(u.id);}).length<=1){toast("단원 하나는 남겨 둬야 해");return;}setRange(id,false);toast("건너뛰었어. 위의 📌 시험 범위 설정에서 다시 켤 수 있어");learn();};});
 el.querySelectorAll("[data-cgf]").forEach(function(b){b.onclick=function(){var w=el.querySelector("#cgw-"+b.getAttribute("data-cgf"));w.classList.toggle("fold");};});
 el.querySelectorAll("[data-hj]").forEach(function(b){b.onclick=function(){jumpHard(b.getAttribute("data-hj"));};});el.querySelectorAll("[data-jk]").forEach(function(b){b.onclick=function(){var k=b.getAttribute("data-jk");jumpTest(k,buildPath(k).length);};});
 var cur=lastNext(el);if(cur){cur.scrollIntoView({block:"center"});setTimeout(function(){cur.scrollIntoView({block:"center"});},30);}}
function goalSheet(){var opts=[[30,"가볍게","레슨 2개쯤"],[100,"보통","레슨 5개쯤"],[400,"열공","레슨 20개쯤"],[1000,"시험 직전","레슨 50개쯤"]];
 var h='<div class="sheet"><div class="sh-in"><div class="nct" style="color:var(--ink)">오늘의 목표 정하기</div><div class="small">레슨 1개 ≈ 15~25 XP</div>';
 opts.forEach(function(o){h+='<button class="unit gopt'+(goalXP()===o[0]?' gsel':'')+'" data-g="'+o[0]+'"><span class="tx"><div class="t1">'+o[1]+' · '+o[0]+' XP</div><div class="t2">'+o[2]+'</div></span>'+(goalXP()===o[0]?'✓':'')+'</button>';});
 h+='<div class="addf"><input class="inp" id="gx" type="number" min="5" max="2000" placeholder="직접 입력"><button class="btn blue" id="gs">설정</button></div><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);
 function setG(v){v=Math.max(5,Math.min(2000,Math.round(v)||0));if(!v)return;S.goal=v;save();syncUp();sh.remove();toast("오늘의 목표 "+v+" XP");home();}
 sh.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){setG(+b.getAttribute("data-g"));};});
 sh.querySelector("#gs").onclick=function(){setG(+sh.querySelector("#gx").value);};
 sh.querySelector("#cx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};}
function nodeCard(key,i){var nodes=buildPath(key),nd=nodes[i],done=pathDone(key),st=i<done?"done":i===done?"cur":"lock";if(!isCg(key)&&!isAdv(key)&&cgLock(baseId(key))){var sh0=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_read.png" alt=""><div class="nct" style="color:var(--ink)">개념학습부터 해 보자!</div><div class="bubble solo">이 단원은 위에 있는 <b>✏️ 개념학습</b>을 끝내면 열려. 이미 알면 개념학습에서 건너뛰기 테스트를 봐도 돼.</div><button class="btn" id="cx">알겠어</button></div></div>');document.body.appendChild(sh0);sh0.querySelector("#cx").onclick=function(){sh0.remove();};return;}
 var uid=baseId(key),u=course().units.filter(function(x){return x.id===uid;})[0];
 var title=nd.t==="chest"&&nd.tier?CHT[nd.tier].n:nd.adv?(nd.t==="lesson"?(nd.xx?"💀 극난도 레슨 ":"심화 레슨 ")+nd.n+" / "+nd.of:(nd.xx?"💀 극난도 평가":"심화 평가")):{lesson:(nd.intro?(nd.rvw?"복습 ":"개념학습 "):"레슨 ")+nd.n+" / "+nd.of+(nd.name?" · "+nd.name:""),review:"중간 복습",chest:"보물상자",trophy:"단원 평가"}[nd.t];
 var desc=nd.t==="chest"&&nd.tier?"일반 상자보다 훨씬 좋아! 보석 "+(CHT[nd.tier].b?"+"+CHT[nd.tier].b+" 보너스 · ":"")+"보상 ×"+CHT[nd.tier].m+(nd.tier>=3?" · 레어 확률 UP":""):nd.adv?(nd.t==="lesson"?(nd.xx?"모두 고르기·순서·틀린 곳 찾기 극난도 ":"함정 많은 고난도 ")+nd.items.length+"문제":"심화 문제 + 기본 문제 섞어서 "+Math.min(12,nd.items.length)+"문제"):{lesson:nd.items?nd.items.length+"문제 · 새로 배우는 내용":"",review:"앞 레슨에서 헷갈린 문제 위주 8문제",chest:"뭐가 나올지 몰라! 보석·XP·하트·무한 하트",trophy:"단원 전체에서 12문제 · 통과하면 🔥 심화 단계 해금"}[nd.t];
 if(nd.intro){desc=nd.rvw?"✏️ 개념학습 "+nd.n+"에서 배운 개념을 직접 써 보기 · 10문제":"✨ 새 개념 "+nd.items.filter(function(x){return x.nw;}).length+"개 · "+nd.items.length+"문제<br>고르기·OX 위주라 처음 배우는 사람도 OK!";}
 var btn=st==="lock"?((isIntro(uid)||isCg(key))&&!nd.adv?'<button class="btn blue" id="jmp">⏩ 여기로 건너뛰기</button>':'<button class="btn" disabled>🔒 앞 단계를 먼저 끝내</button>'):
  nd.t==="chest"?(st==="done"?'<button class="btn" disabled>이미 열었어</button>':'<button class="btn" id="go">상자 열기</button>'):
  '<button class="btn" id="go">'+(st==="done"?"다시 연습하기 (+XP)":"시작하기 +"+(nd.t==="trophy"?30:15)+" XP")+'</button>';
 var old=document.getElementById("ninl");if(old)old.remove();
 var nb=document.querySelector('.node[data-k="'+key+'"][data-i="'+i+'"]');
 var shT=title.replace(/ · .*$/,"");
 var kp=[];if(nd.t==="lesson"&&nd.items){var seenK={};nd.items.forEach(function(x){var ns=x.nw?[x.nw]:qcOf(x).map(function(c){return c.split("|").slice(1).join("|");});if(!ns.length&&x.ck)ns=x.ck;ns.forEach(function(n){if(n&&!seenK[n]&&kp.length<3&&String(n).length<=14){seenK[n]=1;kp.push(n);}});});}
 var kpH=kp.length?'<div class="nkp"><small>주요 내용</small>'+kp.map(function(n){return '<span>'+esc(n)+'</span>';}).join("")+'</div>':'';
 var sh=$('<div class="ninl-bg" id="ninl"><div class="ninl"><b>'+shT+(nd.name&&/^특수/.test(nd.name)?' · '+esc(nd.name):'')+'</b>'+(nd.note?'<div class="small" style="margin:4px 0">'+esc(nd.note)+'</div>':'')+kpH+btn+(nd.t==="lesson"?'<button class="linkbtn skl" id="skl">'+(isSkip(key,i)?'다시 시험 범위에 넣기':'건너뛰기')+'</button>':'')+'</div></div>');
 document.body.appendChild(sh);
 var card=sh.querySelector(".ninl");try{var na=nb&&nb.getAnimations?nb.getAnimations()[0]:null;if(na&&na.currentTime!=null)card.style.animationDelay="0s,"+(-(na.currentTime%1600))+"ms";}catch(e){}
 if(nb){var r=nb.getBoundingClientRect(),W=Math.min(300,window.innerWidth-24),L0=Math.max(12,Math.min(window.innerWidth-W-12,r.left+r.width/2-W/2));card.style.width=W+"px";card.style.left=L0+"px";var top=r.bottom+10;card.style.top=top+"px";card.style.setProperty("--cx",(r.left+r.width/2-L0)+"px");
  var hh=card.offsetHeight;if(top+hh>window.innerHeight-70){card.style.top=Math.max(8,r.top-hh-10)+"px";card.classList.add("up");}}
 document.body.classList.add("ninlo");var _rm=sh.remove.bind(sh),_sc=null;sh.remove=function(){_rm();document.body.classList.remove("ninlo");};
 if(nb){var r0=nb.getBoundingClientRect().top,upf=card.classList.contains("up"),raf=0;_sc=function(){if(!document.body.contains(nb)||!document.body.contains(sh)){sh.remove();return;}var r=nb.getBoundingClientRect();if(Math.abs(r.top-r0)>window.innerHeight/3){sh.remove();return;}card.style.top=upf?(r.top-card.offsetHeight-10)+"px":(r.bottom+10)+"px";raf=requestAnimationFrame(_sc);};raf=requestAnimationFrame(_sc);var _rm2=sh.remove;sh.remove=function(){cancelAnimationFrame(raf);_rm2();};}
 sh.onclick=function(e){if(e.target===sh)sh.remove();};
 if(nd.t==="lesson"){var sk=isSkip(key,i);sh.querySelector("#skl").onclick=function(){setSkip(key,i,!sk);sh.remove();toast(sk?"다시 범위에 넣었어":"건너뛰었어. 복습·평가에서도 이 레슨 문제는 빠져");learn();};}
 var go=sh.querySelector("#go");if(go)go.onclick=function(){sh.remove();if(nd.t==="chest")openChest(key,i);else startNode(key,i);};var jm=sh.querySelector("#jmp");if(jm)jm.onclick=function(){sh.remove();jumpTest(key,i);};}
/* 테스트 버전(2.10.1.t1 등)은 같은 번호의 정식 버전보다 낮게, t 번호끼리는 숫자로 비교 */
function verCmp(a,b){var ta=String(a).split("."),tb=String(b).split(".");var x=ta.slice(0,3).map(Number),y=tb.slice(0,3).map(Number);for(var i=0;i<3;i++){var d=(x[i]||0)-(y[i]||0);if(d)return d>0?1:-1;}var pa=ta[3]?parseInt(String(ta[3]).replace(/\D/g,""),10)||0:-1,pb=tb[3]?parseInt(String(tb[3]).replace(/\D/g,""),10)||0:-1;if(pa===pb)return 0;if(pa<0)return 1;if(pb<0)return -1;return pa>pb?1:-1;}
function openUrl(u){try{if(window.Store&&Store.openUrl){Store.openUrl(u);return;}}catch(e){}window.open(u,"_blank");}
function checkUpdate(manual){
 var isWeb=!window.Store;
 if(!hasServer()){if(manual)toast("서버 설정이 없어");return;}
 rpc("app_latest",{}).then(function(v){
  if(!v||!v.version)return;
  var cmp=verCmp(v.version,APP_VER),seenKey="hsk_update_seen_"+v.version;
  if(isWeb){
   if(cmp<0)return;
   if(cmp===0&&!((S.xp||0)>0||Object.keys(S.items||{}).length)){try{localStorage.setItem(seenKey,"1");}catch(e){}if(manual)toast("최신 버전이야 ("+APP_VER+") ✅");return;}
   if(cmp===0){try{if(localStorage.getItem(seenKey)){if(manual)toast("이미 확인한 업데이트 소식이야 ✅");return;}}catch(e){}}
  }else if(cmp<=0){if(manual)toast("최신 버전이야 ("+APP_VER+") ✅");return;}
  nfAdd("n","up"+v.version,(isWeb&&cmp===0?v.version+" 업데이트 소식":"새 버전 "+v.version+" 나왔어!"),v.notes||"",{act:"up"});
  if(document.getElementById("upsh"))return;
  var show=function(){
   if(document.getElementById("upsh"))return;
   if(isWeb&&cmp===0){try{localStorage.setItem(seenKey,"1");}catch(e){}}
   var title=isWeb&&cmp===0?"새 업데이트 소식!":"새 버전 "+esc(v.version)+" 나왔어!";
   var sub=isWeb&&cmp===0?"현재 웹앱 버전 "+APP_VER:"지금 버전 "+APP_VER;
   var action=isWeb
    ?(cmp>0?'<button class="btn" id="up">최신 웹앱 불러오기</button>':'<div class="goal small">웹앱에 최신 업데이트가 적용됐어. 아래 변경 내용을 확인해 봐!</div>')
    :(v.url?'<button class="btn" id="up">업데이트 받으러 가기</button>':'<div class="goal small">다운로드 링크 준비 중이야. 새 APK를 받으면 덮어서 설치해 줘 (기록 유지)</div>');
   var closeLabel=isWeb&&cmp===0?"확인했어":"나중에";
   var sh=$('<div class="sheet" id="upsh"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">'+title+'</div><div class="small">'+sub+'</div>'+(v.notes?'<div class="bubble solo" style="text-align:left;white-space:pre-line">'+esc(v.notes)+'</div>':'')+action+'<button class="btn ghost" id="later">'+closeLabel+'</button></div></div>');
   document.body.appendChild(sh);
   var up=sh.querySelector("#up");
   if(up)up.onclick=function(){if(isWeb)location.reload();else if(v.url)openUrl(v.url);};
   sh.querySelector("#later").onclick=function(){sh.remove();};
  };
  if(manual)show();else whenFree(show);
 }).catch(function(e){if(manual)toast(e.message);});
}
/* 앱을 백그라운드에서 다시 열 때도 업데이트 확인 (30분에 한 번) */
/* 2.16.0: 오래 백그라운드에 있던 기기는 서버에서 먼저 받아 합친 뒤에만 올림(예전 상태로 서버를 덮어쓰지 않게). 숨길 때 올리는 것도 이번에 받은 뒤일 때만 */
var HIDT=0;document.addEventListener("visibilitychange",function(){if(!online())return;if(document.visibilityState==="hidden"){HIDT=Date.now();if(PULLED&&loggedIn()){clearTimeout(syncT);saveUp();}}else{if(HIDT&&Date.now()-HIDT>60000){PULLED=false;clearTimeout(syncT);pullCloud(true);}else pullCloud(false);}});
var UPCHK=Date.now();document.addEventListener("visibilitychange",function(){if(document.visibilityState!=="visible")return;setTimeout(function(){checkUpdate(false);emailNag();},900);if(Date.now()-UPCHK<30*60000)return;UPCHK=Date.now();setTimeout(function(){checkNotice();claimGrants();},800);});
/* ---- 무한 하트 ---- */
function infOn(){return !!(S.infUntil&&Date.now()<S.infUntil);}
function fmtLeft(ms){var m=Math.max(1,Math.round(ms/60000));if(m<60)return m+"분";var h=Math.floor(m/60);if(h<24)return h+"시간"+(m%60?" "+(m%60)+"분":"");var d=Math.floor(h/24);return d+"일"+(h%24?" "+(h%24)+"시간":"");}
function addInf(ms){S.infUntil=Math.max(Date.now(),S.infUntil||0)+ms;}
function heartLabel(){return infOn()?"♾️":S.hearts;}
/* ---- 보석 상점 ---- */
var SHOP=[{id:"h1",ic:"heart",name:"하트 1개",desc:"하트 1개 충전",cost:80},{id:"hf",ic:"heart",name:"하트 가득",desc:"하트 5개로 꽉 채우기",cost:300},{id:"inf3",ic:"infinity",name:"무한 하트 1일",desc:"24시간 동안 틀려도 하트 그대로 · 사면 기간이 쌓여",cost:400},{id:"fz",ic:"freeze",name:"스트릭 프리즈",desc:"하루 쉬어도 연속 기록 유지 · 최대 2개 장착",cost:200},{id:"dbl",ic:"dbl",name:"XP 더블러",desc:"켜면 15분 동안 XP 2배 · 사서 모아 둘 수 있어",cost:250},{id:"hn",ic:"em/bulb",name:"힌트",desc:"문제에서 💡 한 번 쓰기 · 보석 대신 먼저 써",cost:30}];
function shop(after){regen();
 var h='<div class="sheet"><div class="sh-in"><div class="shophead"><img src="img/finny_happy.png" alt=""><div><div class="nct" style="color:var(--ink)">피니 상점</div><div class="small">보유 💎 <b>'+S.gems+'</b> · ❤️ '+S.hearts+' / 5'+(infOn()?' · ♾️ '+fmtLeft(S.infUntil-Date.now())+' 남음':'')+'</div></div></div>';
 SHOP.forEach(function(it){if(it.id==="h1")h+='<div class="setcat">❤️ 하트</div>';if(it.id==="fz")h+='<div class="setcat">🎁 아이템</div>';var full=it.id==="dbl"||it.id==="hn"?false:it.id==="fz"?S.freeze>=2:(it.id!=="inf3"&&(S.hearts>=5||infOn())),cant=S.gems<it.cost;
  h+='<div class="shopitem"><span class="sic">'+icon(it.ic,"si"+(it.id==="hf"?" full":""))+'</span><span class="tx"><div class="t1">'+it.name+'</div><div class="t2">'+it.desc+(it.id==="fz"?' · 보유 '+S.freeze+'/2':it.id==="hn"?' · 보유 '+(S.hintN||0)+'개':'')+'</div></span><button class="buy" data-b="'+it.id+'"'+(full||cant?' disabled':'')+'>'+(full?"꽉 참":icon("gem","ti")+it.cost)+'</button></div>';});
 if(S.dbl>0||dblOn())h+='<div class="dblrow"><img src="img/ic/dbl.png" alt=""><span class="tx"><div class="t1">'+(dblOn()?'⚡ XP 2배 켜짐 · '+Math.ceil((S.dblUntil-Date.now())/60000)+'분 남음':'XP 더블러 보유 '+S.dbl+'개')+'</div><div class="t2">'+(dblOn()?'지금 켜면 15분이 더 늘어나':'켜는 순간부터 15분 동안 XP 2배')+(S.dbl>0&&dblOn()?' · 보유 '+S.dbl+'개':'')+'</div></span>'+(S.dbl>0?'<button class="buy" id="dbu">켜기</button>':'')+'</div>';
 h+='<div class="small" style="margin-top:4px">💎 얻는 법: 레슨 완료 +5 · 올킬 +5 · 단원 평가 +20 · 🎁 보물상자 랜덤</div><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);tabTut("shop");var dbu=sh.querySelector("#dbu");if(dbu)dbu.onclick=function(){dblUse();play("correct");toast("⚡ 15분 동안 XP 2배!");sh.remove();refresh();shop(after);};
 sh.querySelector("#cx").onclick=function(){sh.remove();if(after)after();else refresh();};sh.onclick=function(e){if(e.target===sh){sh.remove();refresh();}};
 sh.querySelectorAll("[data-b]").forEach(function(b){b.onclick=function(){var it=SHOP.filter(function(x){return x.id===b.getAttribute("data-b");})[0];
  if(S.gems<it.cost){toast("보석이 부족해 💎");return;}S.gems-=it.cost;if(it.id==="hn"){S.hintN=(S.hintN||0)+1;}else if(it.id==="dbl"){dblGive(1);}else if(it.id==="fz"){S.freeze=Math.min(2,S.freeze+1);}else if(it.id==="inf3"){addInf(864e5);}else S.hearts=it.id==="hf"?5:Math.min(5,S.hearts+1);if(S.hearts>=5)S.hts=Date.now();save();syncUp();play("correct");
  rwPop("img/finny_rw_"+({dbl:"dbl",fz:"freeze",inf3:"inf",h1:"heart",hf:"heart",hn:"gift"}[it.id])+".png",it.id==="dbl"?"XP 더블러 +1":it.name+" 획득!");if(0)toast(it.id==="dbl"?"⚡ XP 더블러 +1 (보유 "+S.dbl+"개) · 아래에서 켜!":it.id==="fz"?"🧊 프리즈 장착! ("+S.freeze+"/2)":it.id==="inf3"?"♾️ 무한 하트 누적 "+fmtLeft(S.infUntil-Date.now())+" 남음":it.ic+" 충전 완료!");sh.remove();if(after)after();else{refresh();shop();}};});}
function refresh(){if(L)return;var t=TAB==="social"?(typeof SOC!=="undefined"?SOC:"league"):TAB;({home:home,learn:learn,league:league,friends:friendsTab,event:eventTab,set:settings,me:myProfile}[t]||home)();}
var CHEST=[{w:28,g:20},{w:16,g:40},{w:5,g:100,r:"대박"},{w:14,x:15},{w:9,x:30},{w:11,h:1},{w:4,h:5,r:"레어"},{w:5,g:30,x:20,r:"레어"},{w:8,inf:1},{w:7,dbl:1,r:"레어"}];
var INF_DUR=[[35,30],[30,60],[20,180],[10,720],[5,1440]];
function rollInf(){var t=0,r;INF_DUR.forEach(function(d){t+=d[0];});r=Math.random()*t;for(var i=0;i<INF_DUR.length;i++){r-=INF_DUR[i][0];if(r<0)return INF_DUR[i][1];}return 30;}
function finRw(rw){if(!rw)return "img/finny_cheer.png";var k=rw.dbl?"dbl":rw.inf?"inf":rw.fz?"freeze":rw.h?"heart":rw.x&&!rw.g?"xp":rw.g?(rw.g>=100?"chest":"gem"):rw.x?"xp":"gift";return "img/finny_rw_"+k+".png";}
function rwPop(img,txt){var o=document.querySelector(".rwpop");if(o)o.remove();var d=document.createElement("div");d.className="rwpop";d.innerHTML='<img src="'+img+'" alt=""><b>'+txt+'</b>';document.body.appendChild(d);setTimeout(function(){d.classList.add("out");},1500);setTimeout(function(){d.remove();},1900);}
function dblOn(){return (S.dblUntil||0)>Date.now();}
function dblUse(){if(!(S.dbl>0))return false;S.dbl--;S.dblUntil=Math.max(Date.now(),S.dblUntil||0)+15*60000;save();syncUp();return true;}
function dblGive(n){S.dbl=(S.dbl||0)+(n||1);}
function rollChest(){var t=0,r;CHEST.forEach(function(c){t+=c.w;});r=Math.random()*t;for(var i=0;i<CHEST.length;i++){r-=CHEST[i].w;if(r<0)return CHEST[i];}return CHEST[0];}
var CHT=[null,{m:1,b:0,n:"심화 상자"},{m:1.5,b:20,n:"심화 보물상자"},{m:2,b:50,n:"극난도 상자"},{m:3,b:100,n:"극난도 보물상자"}];
function chestIc(nd){return nd&&nd.tier?(nd.tier>=3?"chest_x":"chest_adv"):"chest";}
function rollChestT(tier){var T=CHT[tier];if(!T)return rollChest();var L0=CHEST_BIG.map(function(c){var w=c.w;if(c.r)w*=1+0.4*(tier-1);return Object.assign({},c,{w:w});}),t=0,r,c=L0[0];L0.forEach(function(z){t+=z.w;});r=Math.random()*t;for(var i=0;i<L0.length;i++){r-=L0[i].w;if(r<0){c=L0[i];break;}}
 c=Object.assign({},c);if(c.g)c.g=Math.round(c.g*T.m/10)*10;if(c.x)c.x=Math.round(c.x*T.m/5)*5;c.g=(c.g||0)+T.b;if(!c.g)delete c.g;return c;}
function openChest(key,i){S.path[key]=Math.max(pathDone(key),i+1);markLast(key,i);var cnd=buildPath(key)[i]||{},tier=cnd.tier||0,rw=tier?rollChestT(tier):rollChest(),parts=[];weekRoll();if(S.daily.d!==today())S.daily={d:today(),xp:0};
 if(rw.g){S.gems+=rw.g;parts.push("💎 +"+rw.g);}
 if(rw.x){S.xp+=rw.x;S.wk.xp+=rw.x,addCX(rw.x);S.daily.xp+=rw.x;parts.push("⭐ "+rw.x+" XP");}
 if(rw.h){S.hearts=Math.min(5,S.hearts+rw.h);parts.push(rw.h>=5?"💖 하트 가득":"❤️ +1");}
 if(rw.dbl){dblGive(1);parts.push("⚡ XP 더블러 +1");}if(rw.fz){S.freeze=Math.min(2,(S.freeze||0)+rw.fz);parts.push("🧊 프리즈 +"+rw.fz);}
 if(rw.inf){var mins=rollInf();var had=infOn();addInf(mins*60000);parts.push("♾️ 무한 하트 +"+fmtLeft(mins*60000)+(had?" (누적 "+fmtLeft(S.infUntil-Date.now())+")":""));if(mins>=720)rw=Object.assign({},rw,{r:"초레어"});}
 save();syncUp();
 chestScreen({ic:chestIc(cnd),title:tier?CHT[tier].n:"보물상자",tc:tier?(tier>=3?"#ff6b6b":"#c4b5fd"):"",rare:rw.r,parts:parts,rw:rw,msg:rw.r?"헉 이게 나오네?! 오늘 운 좋다 🍀":"보물 득템! 다음 상자엔 뭐가 들었을까?",done:function(){home();}});if(online())pushXP().catch(function(){});}
function openChest_old(uid,i){S.path[uid]=Math.max(pathDone(uid),i+1);var gain=20;weekRoll();S.xp+=gain;S.wk.xp+=gain;addCX(gain);if(S.daily.d!==today())S.daily={d:today(),xp:0};S.daily.xp+=gain;S.hearts=Math.min(5,S.hearts+1);save();syncUp();play("chest");
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="pop">'+icon("chest","big")+'</div><img class="mascot pop" src="img/finny_cheer.png" alt=""><div class="nct" style="color:#d97706">+'+gain+' XP · ❤️+1</div><div class="bubble solo">보물 득템! 단원 평가까지 한 걸음 💪</div><button class="btn" id="ok">좋아!</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#ok").onclick=function(){sh.remove();home();};if(online())pushXP().catch(function(){});}
function startNode(key,i){regen();if(!infOn()&&S.hearts<=0){toast("하트가 없어! 상점이나 오답 복습으로 충전하자");return;}if(rsmAsk(key,i))return;
 var path=buildPath(key),nd=path[i],q,done=pathDone(key);
 if(nd.t==="lesson"&&nd.intro){var qs=nd.items.filter(function(x){return x.t!=="learn"&&!(nd.cg&&x.nw);});if(nd.rvw){var r1=pickFresh(nd.rv,Math.min(6,nd.rv.length)),own={};r1.forEach(function(x){own[x.id]=1;});q=shuf(r1.concat(pickFresh(qs,10-r1.length,own)));}else q=(i>=done||(unitOf(baseId(key))||{}).ov)?nd.items.slice():shuf(pickFresh(qs,8));/* 희성: 개관 개념학습은 다시 할 때도 순서 그대로 */L={uid:baseId(key),key:key,node:i,ntype:nd.t,practice:false,q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:S.combo||0};render();return;}
 if(nd.t==="lesson"){
  if(i<done){var mine={};nd.items.forEach(function(x){mine[x.id]=1;});var pool=[];path.forEach(function(p,j){if(j<done&&p.t==="lesson"&&j!==i)pool=pool.concat(p.items);});
   var n8=(unitOf(baseId(key))||{}).is2?12:8,a1=pickFresh(nd.items,pool.length?Math.round(n8/2):n8);a1.forEach(function(x){mine[x.id]=1;});q=a1.concat(pickFresh(pool.concat(nd.items),n8-a1.length,mine));}
  else{var own={};nd.items.forEach(function(x){own[x.id]=1;});var prev=[];path.forEach(function(p,j){if(j<i&&p.t==="lesson")prev=prev.concat(p.items);});
   var cap=LKF[key]?Math.max(LKF[key][1],isAdv(key)?4:6):999;q=(nd.items.length>cap?pickFresh(nd.items,cap):nd.items.slice()).concat(pickFresh(prev,Math.min(2,prev.length),own));}}
 else if(nd.t==="review")q=pickFresh(noSkip(nd.items).length?noSkip(nd.items):nd.items,8);
 else q=pickFresh(noSkip(nd.items).length>=6?noSkip(nd.items):nd.items,12);
 if(nd.mix){var sk=skipIds(),own2={};q.forEach(function(x){own2[x.id]=1;});var sp=BANK.filter(function(x){var u=unitOf(x.u);return u&&u.sec===nd.mix&&!u.ov&&!u.rv&&!x.gen&&!(x.lv>=2)&&UNIT_OF[x.u]===S.course&&inRange(x.u)&&!sk[x.id];});if(nd.t==="lesson")q=q.slice(0,6);q=q.concat(pickFresh(sp,nd.t==="trophy"?6:4,own2));}
 /* 희성: 흐름 이름은 개념학습에서만 씀 → 파트 레슨 연계 문제(flLink)는 안 넣음 */
 q=shuf(q);var ouo=unitOf(baseId(key));if(ouo&&ouo.ov&&!isCg(key)){var od0=ovItems(ouo.id).filter(function(x){return x.t==="order"&&!x.flq;});q=q.filter(function(x){return x.t!=="order";});q=shuf(ovPick(ovItems(ouo.id).filter(function(x){return !x.flq&&x.t!=="order"&&(nd.t!=="lesson"||x.t!=="fill");}),nd.t==="lesson"?7:10));q=q.concat(pickFresh(od0,nd.t==="lesson"?2:3));}
 q=tierTail(q,key,nd);q=wrongCarry(q,key,nd);
 L={uid:baseId(key),key:key,node:i,ntype:nd.t,practice:false,q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:S.combo||0};render();}
function poolOf(id){var cid=S.course;if(cid==='sc'||cid==='hk'){var seenU=null;if(id==='due'||id==='wrong'){seenU={};Object.keys(S.items||{}).forEach(function(k){if(k.indexOf('g:')===0)seenU[k.split(':')[1]]=1;});}COURSES.forEach(function(co){if(co.id===cid)co.units.forEach(function(u){if(u.is2&&inRange(u.id)&&(!seenU||seenU[u.id]))scFill(u.id);});});}var inC=BANK.filter(function(x){return !x.flq&&UNIT_OF[x.u]===cid&&!isIntro(x.u)&&inRange(x.u)&&!skipIds()[x.id];});
 if(id==="all")return inC;if(id==="due")return inC.filter(function(x){var r=S.items[x.id];return r&&r.seen>0&&r.due<=dayNum(today());});if(id==="wrong")return inC.filter(function(x){var r=S.items[x.id];return r&&r.w>0&&(r.fx||0)<2;});if(String(id).indexOf("new")===0){var nu=String(id).split(":")[1];return inC.filter(function(x){var r=S.items[x.id];return !x.gen&&!(r&&r.seen>0)&&(!nu||x.u===nu);});}if(String(id).indexOf("ty:")===0)return tyPool(id);if(String(id).indexOf("wnote")===0){var f=String(id).split(":")[1];return inC.filter(function(x){var r=S.items[x.id];return r&&r.w>0&&(!f||x.u===f);});}return BANK.filter(function(x){return x.u===id;});}
function coursePct(c){var t=0,d=0;c.units.forEach(function(u){if(!inRange(u.id))return;var nd=buildPath(u.id).length;t+=nd;d+=Math.min(pathDone(u.id),nd);});return t?Math.round(d/t*100):0;}
function mainCourse(){var cx=(S.wk&&S.wk.cx)||{},best=null,bx=0;Object.keys(cx).forEach(function(k){if(cx[k]>bx){bx=cx[k];best=k;}});return best;}
function pickCourse(){var mc=mainCourse(),h='<div class="sheet"><div class="sh-in"><div class="qt">과목 고르기</div>';
 COURSES.forEach(function(c){
  if(c.soon){h+='<div class="unit soon"><span class="ic" style="background:#f3f4f6">'+c.ic+'</span><span class="tx"><div class="t1">'+esc(c.name)+' <span class="badge">업데이트 예정</span></div><div class="t2">곧 추가될 과목이야</div></span></div>';return;}
  var n=BANK.filter(function(x){return UNIT_OF[x.u]===c.id;}).length,pc=coursePct(c),wx=((S.wk&&S.wk.cx)||{})[c.id]||0;
  h+='<button class="unit cpick'+(c.id===S.course?" cur":"")+'" data-c="'+c.id+'"><span class="ic" style="background:#f3f4f6">'+c.ic+'</span><span class="tx"><div class="t1">'+esc(c.name)+(c.id===mc?' <span class="mainc">⭐ 이번 주 주요 과목</span>':'')+'</div><div class="t2">'+c.units.length+'개 유닛 · '+n+'문제 · 이번 주 '+wx+' XP</div><div class="cpbar"><i style="width:'+pc+'%"></i></div><div class="cpt">완성도 <b>'+pc+'%</b></div></span>'+(c.id===S.course?'<span class="cchk">✓</span>':'')+'</button>';});
 h+='<button class="shx" id="cx" aria-label="닫기">✕</button></div></div>';var sh=$(h);document.body.appendChild(sh);
 sh.querySelectorAll("[data-c]").forEach(function(b){b.onclick=function(){S.course=b.getAttribute("data-c");save();sh.remove();home();setTimeout(function(){tbkAsk();},400);};});
 sh.querySelector("#cx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};}
/* ---- 리그 & 친구 ---- */
var LTAB="friends";
/* 2.16.0 희성: 친구 랭킹도 리더보드처럼 배너·링·레벨 — friend_list엔 꾸미기(cos)가 없어서 league_all(cos 포함)로 채움(서버 변경 없음, 친구가 리그 100위 밖이면 그 친구만 꾸미기 없이). 나는 내 기기 값 */
function friendsLoad(){var wk=weekKey();return Promise.all([rpc("friend_list",{p_token:S.acc.token,p_week:wk}),rpc("league_all",{p_week:wk}).catch(function(){return [];})]).then(function(r){var rows=r[0]||[],cm={};(r[1]||[]).forEach(function(z){if(z&&z.cos)cm[z.player_id]=z.cos;});
 rows.forEach(function(x){if(x.cos)return;if(x.status==="me"){var mc=(S.badges||{})._cos;if(mc)x.cos=mc;else if(cm[x.player_id])x.cos=cm[x.player_id];}else if(x.status==="friend"&&cm[x.player_id])x.cos=cm[x.player_id];});return rows;});}
var SOC="league";
function socBind(el){el.querySelectorAll("[data-soc]").forEach(function(b){b.onclick=function(){SOC=b.getAttribute("data-soc");TAB=SOC;(SOC==="league"?league:friendsTab)();};});}
/* 2.14.2.t9 다음 월요일 0시(기기 시간, weekKey와 같은 기준)까지 남은 시간 */
function lgLeft(){var d=new Date(),n=new Date(d);n.setHours(0,0,0,0);n.setDate(n.getDate()+((8-n.getDay())%7||7));var ms=n-d,h=Math.floor(ms/36e5),D=Math.floor(h/24),m=Math.max(1,Math.floor(ms%36e5/6e4));h%=24;return '초기화까지 '+(D?D+'일 '+h+'시간':h?h+'시간 '+m+'분':m+'분');}
var LGTM=0;
function league(){TAB="league";SOC="league";weekRoll();clearInterval(LGTM);LGTM=setInterval(function(){var e=document.getElementById("lgleft");if(!e){clearInterval(LGTM);return;}e.textContent=lgLeft();},30000);
 var h=topbar()+'<div class="home">'+'<div class="seg socseg"><button data-soc="league" class="'+(TAB==="league"?"on":"")+'">🏆 리그</button><button data-soc="friends" class="'+(TAB==="friends"?"on":"")+'">👥 친구</button></div>'+finny(pick(FIN.league),'cheer')+'<div class="lgchips" id="lgc"></div><div class="lghead"><span id="lgt">🏆 전체 리그</span><span class="small">주간 XP · <b id="lgleft">'+lgLeft()+'</b></span></div><div id="lb"></div></div>';
 var el=mount(h),lb=el.querySelector("#lb");socBind(el);
 if(!hasServer()||!loggedIn()){lb.innerHTML=needLogin("로그인하면 전체 리그에서 주간 XP로 경쟁할 수 있어.");el.querySelector("#gl").onclick=function(){authScreen("login");};return;}
 socWait(lb);lgChips(el,lb);}
var LGSEL="all";
function lgChips(el,lb){var box=el.querySelector("#lgc");function draw(gs){var ok=gs!==null;gs=gs||[];if(LGSEL!=="all"&&!gs.some(function(g){return String(g.id)===String(LGSEL);}))LGSEL="all";
  box.innerHTML='<button class="lgch'+(LGSEL==="all"?" on":"")+'" data-g="all">🏆 전체</button>'+gs.map(function(g){return '<button class="lgch'+(String(LGSEL)===String(g.id)?" on":"")+'" data-g="'+g.id+'">👥 '+esc(g.name)+'</button>';}).join("")+(gs.length<3?'<button class="lgch add" data-g="+">＋ 그룹</button>':'');
  box.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){var g=b.dataset.g;if(g==="+"){if(!ok){toast("그룹 리그는 서버 업데이트 후에 열려");return;}groupSheet(function(){league();});return;}LGSEL=g;draw(gs);show(gs);};});}
 function show(gs){var g=(gs||[]).filter(function(z){return String(z.id)===String(LGSEL);})[0];el.querySelector("#lgt").textContent=g?"👥 "+g.name:"🏆 전체 리그";if(g)groupView(lb,g);else leagueView(lb);}
 draw(S.grps||[]);show(S.grps||[]);
 rpc("my_groups",{p_token:S.acc.token}).then(function(r){S.grps=r||[];save();draw(S.grps);if(LGSEL!=="all")show(S.grps);}).catch(function(){S.grps=[];draw(null);});}
function groupView(lb,g){lb.innerHTML='<div class="small" style="text-align:center;padding:20px">순위 불러오는 중…</div>';socWait(lb);
 pushXP().catch(function(){}).then(function(){return rpc("group_board",{p_token:S.acc.token,p_id:g.id,p_week:weekKey()});}).then(function(rows){rows=rows||[];var hh="",mi=-1;var pn=podN(rows);rows.forEach(function(r,i){var me=r.player_id===S.acc.id;if(me)mi=i;if(i>=pn)hh+=rowHTML(r,i,me);});
  lb.innerHTML='<div class="grpbar"><span>초대 코드 <b>'+esc(g.code)+'</b> · '+rows.length+'/50명</span><button class="mini-btn ok" id="ginv">친구 초대</button><button class="mini-btn" id="gcp">코드 공유</button><button class="mini-btn" id="glv">나가기</button></div>'+(mi>=0?myRank('그룹 순위',rows,mi,' / '+rows.length+'명'):'')+podium(rows,mi)+'<div class="lgrows">'+hh+'</div>';
  lb.querySelectorAll("[data-pid]").forEach(function(r){r.onclick=function(){profileSheet(r.getAttribute("data-pid"));};});
  lb.querySelector("#gcp").onclick=function(){var t="내신돌고래 그룹 리그 '"+g.name+"'에 들어와! 리그 탭 → ＋ 그룹 → 코드 "+g.code;try{if(window.Store&&Store.shareText)Store.shareText(t);else if(navigator.share)navigator.share({text:t});else{navigator.clipboard.writeText(t);toast("복사했어");}}catch(e){toast(t);}};
  var inG={};rows.forEach(function(r){inG[r.player_id]=1;});lb.querySelector("#ginv").onclick=function(){groupInvSheet(g,inG);};
  lb.querySelector("#glv").onclick=function(){confirmBox("'"+g.name+"' 그룹에서 나갈까?",function(){rpc("group_leave",{p_token:S.acc.token,p_id:g.id}).then(function(){LGSEL="all";toast("그룹에서 나왔어");league();}).catch(function(e){toast(e.message);});});};})
 .catch(function(e){lb.innerHTML='<div class="goal small">'+esc(e.message)+'</div>';});}
/* 2.12.1.t5 그룹 리그 친구 초대 (server/v31.sql: group_invite·my_group_invites·group_invite_answer) */
function v31Err(e){var m=String(e&&e.message||e);return /function|does not exist|찾을 수 없/.test(m)?"서버 업데이트 뒤에 쓸 수 있어 (곧 열려!)":m;}
function groupInvSheet(g,inG){var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">👥 \''+esc(g.name)+'\'에 친구 초대</div><div class="small">초대받은 친구는 앱을 열면 참가할지 물어봐</div><div id="giv" style="max-height:52vh;overflow:auto;margin-top:10px"><div class="small" style="text-align:center;padding:16px">친구 불러오는 중…</div></div><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};sh.querySelector("#cx").onclick=function(){sh.remove();};var box=sh.querySelector("#giv");
 rpc("friend_list",{p_token:S.acc.token,p_week:weekKey()}).then(function(rows){var fr=(rows||[]).filter(function(r){return r.status==="friend";});
  if(!fr.length){box.innerHTML='<div class="goal small">아직 친구가 없어. 친구 탭에서 아이디로 친구를 추가하거나, 초대 코드를 공유해 줘.</div>';return;}
  box.innerHTML=fr.map(function(r){var on=inG[r.player_id];return '<div class="ginvr"><span class="gn"><b>'+esc(r.name)+'</b><small>@'+esc(r.username||"")+'</small></span>'+(on?'<span class="small">이미 멤버</span>':'<button class="mini-btn ok" data-to="'+esc(r.player_id)+'">초대</button>')+'</div>';}).join("");
  box.querySelectorAll("[data-to]").forEach(function(b){b.onclick=function(){b.disabled=true;rpc("group_invite",{p_token:S.acc.token,p_id:g.id,p_to:b.getAttribute("data-to")}).then(function(){b.textContent="보냈어 ✓";b.className="mini-btn";}).catch(function(e){b.disabled=false;toast(v31Err(e));});};});})
 .catch(function(e){box.innerHTML='<div class="goal small">'+esc(e.message)+'</div>';});}
var GIQ=[],GIB=0;
function checkGroupInv(){if(!loggedIn()||!hasServer())return;rpc("my_group_invites",{p_token:S.acc.token}).then(function(r){(r||[]).forEach(function(v){var id="gi"+v.group_id;nfAdd("s",id,"👥 그룹 리그 초대: "+v.name,(v.from_name||"친구")+"님이 초대했어 · 지금 "+v.members+"명",{act:"gi:"+v.group_id,rd:1});if(!(S.giSeen||{})[id]&&GIQ.every(function(q){return q.group_id!==v.group_id;}))GIQ.push(v);});if(GIQ.length&&!GIB){GIB=1;whenFree(giShow);}}).catch(function(){});}
function giShow(){var v=GIQ.shift();if(!v){GIB=0;return;}if(L||document.querySelector(".sheet")||document.getElementById("spov")){GIQ.unshift(v);setTimeout(function(){whenFree(giShow);},1500);return;}
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">그룹 리그 초대!</div><div class="bubble solo"><b>'+esc(v.from_name||"친구")+'</b>님이 <b>\''+esc(v.name)+'\'</b> 그룹 리그에 초대했어 (지금 '+v.members+'명). 같이 주간 XP로 겨뤄 볼래?</div><button class="btn" id="gia">참가하기</button><button class="btn ghost" id="gid">거절</button><button class="shx" id="cx" aria-label="나중에">✕</button></div></div>');document.body.appendChild(sh);
 function next(){sh.remove();setTimeout(giShow,300);}function seen(){S.giSeen=S.giSeen||{};S.giSeen["gi"+v.group_id]=1;nfRead("gi"+v.group_id);save();}
 sh.querySelector("#cx").onclick=function(){seen();next();};
 sh.querySelector("#gid").onclick=function(){seen();rpc("group_invite_answer",{p_token:S.acc.token,p_id:v.group_id,p_accept:false}).catch(function(){});toast("초대를 거절했어");next();};
 sh.querySelector("#gia").onclick=function(){seen();rpc("group_invite_answer",{p_token:S.acc.token,p_id:v.group_id,p_accept:true}).then(function(g){toast("👥 '"+g.name+"' 그룹 리그에 들어왔어!");LGSEL=String(g.id);next();if(TAB==="league")league();}).catch(function(e){toast(v31Err(e));next();});};}
function groupSheet(done){var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">👥 그룹 리그</div><div class="small">반 친구·스터디끼리 주간 XP로 겨뤄! 그룹은 3개까지 들어갈 수 있어</div><div class="lbl">초대 코드로 들어가기</div><div class="amt"><input class="inp" id="gjc" maxlength="6" autocapitalize="characters" placeholder="예: 3FA9C1"><button class="mini-btn ok" id="gj">참가</button></div><div class="lbl">새 그룹 만들기</div><div class="amt"><input class="inp" id="gnm" maxlength="16" placeholder="예: 2학년 3반"><button class="mini-btn ok" id="gc">만들기</button></div><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};sh.querySelector("#cx").onclick=function(){sh.remove();};
 function fin(g){sh.remove();LGSEL=String(g.id);toast("👥 '"+g.name+"' 그룹 리그!");done();}
 sh.querySelector("#gj").onclick=function(){var c=sh.querySelector("#gjc").value.trim();if(!c){toast("코드를 넣어줘");return;}rpc("group_join",{p_token:S.acc.token,p_code:c}).then(fin).catch(function(e){toast(e.message);});};
 sh.querySelector("#gc").onclick=function(){var n=sh.querySelector("#gnm").value.trim();if(!n){toast("그룹 이름을 넣어줘");return;}rpc("group_create",{p_token:S.acc.token,p_name:n}).then(fin).catch(function(e){toast(e.message);});};}
function friendsTab(){TAB="friends";SOC="friends";weekRoll();
 var h=topbar()+'<div class="home">'+'<div class="seg socseg"><button data-soc="league" class="'+(TAB==="league"?"on":"")+'">🏆 리그</button><button data-soc="friends" class="'+(TAB==="friends"?"on":"")+'">👥 친구</button></div>'+finny("친구랑 같이 하면 오래 가! 🔥",'wave')+'<div id="lb"></div></div>';
 var el=mount(h),lb=el.querySelector("#lb");socBind(el);
 if(!hasServer()||!loggedIn()){lb.innerHTML=needLogin("로그인하면 친구를 추가하고 친구 스트릭·찌르기를 할 수 있어.");el.querySelector("#gl").onclick=function(){authScreen("login");};return;}
 friendsView(lb);}
function needLogin(t){return '<div class="goal" style="margin-top:12px"><b>로그인이 필요해</b><div class="small" style="margin-top:6px">'+t+'</div></div><button class="btn blue" id="gl" style="margin-top:12px">로그인하러 가기</button>';}
function avHTML(src,name,cls){return src?'<img class="av '+(cls||"")+'" src="'+esc(src)+'" alt="">':'<span class="av ph '+(cls||"")+'">'+esc(String(name||"?").slice(0,1))+'</span>';}
function lvChip(c){return c&&+c.lv?'<span class="ravlv lt'+lvTier(+c.lv)+'" title="레벨 '+(+c.lv)+'">'+(+c.lv)+'</span>':'';}
/* 2.14.2.t9 상위 3명 시상대: 2위·1위·3위 순서로, 나머지는 줄로 */
/* 2.14.2.t10 내 순위 카드: 앞 순위까지 남은 XP, 누르면 내 줄로 이동 */
function myRank(lb,rows,mi,tail){var gap='';if(mi>0)gap=(rows[mi-1].xp-rows[mi].xp+1)+' XP 더 모으면 '+mi+'위';else if(rows[1])gap='2위와 '+(rows[0].xp-rows[1].xp)+' XP 차이';return '<button class="myrank" onclick="goMyRow()">'+lb+' <b>'+(mi+1)+'위</b>'+tail+(gap?'<span class="mrgap">'+gap+'</span>':'')+'</button>';}
function goMyRow(){var e=document.getElementById('myrow');if(!e)return;e.scrollIntoView({behavior:'smooth',block:'center'});e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash');}
function podN(rows){return rows.length>=2?Math.min(3,rows.length):0;}
function podium(rows,mi){var n=podN(rows);if(!n)return '';var ord=n===3?[1,0,2]:[1,0];return '<div class="podium">'+ord.map(function(i){var r=rows[i],me=i===mi,bnu=r.cos&&bnImg(r.cos.bn);return '<div'+(me?' id="myrow"':'')+' class="pd p'+(i+1)+(me?' me':'')+'"'+(r.player_id?' data-pid="'+r.player_id+'"':'')+'><div class="pdtop'+(bnu?' hasbn':'')+'"'+(bnu?' style="background-image:url('+bnu+')'+bnUidSty(r.cos.bn)+'"':'')+'><span class="pdmed">'+["🥇","🥈","🥉"][i]+'</span><span class="pdav">'+frameAv(r.avatar,r.name,i===0?"pdx pd1":"pdx",r.cos||{})+lvChip(r.cos)+'</span><div class="pdnm">'+esc(r.name)+(me?' (나)':'')+'</div><div class="pdxp">'+r.xp+' XP</div></div><div class="pdbase">'+(i+1)+'</div></div>';}).join('')+'</div>';}
function rowHTML(r,i,me,extra){var medal=i===0?"🥇":i===1?"🥈":i===2?"🥉":(i+1);
 var bnu=r.cos&&bnImg(r.cos.bn);return '<div'+(me?' id="myrow"':'')+' class="row'+(me?" me":"")+(bnu?" hasbn":"")+'"'+(bnu?' style="--bni:url('+bnu+')'+bnUidSty(r.cos.bn)+'"':'')+(r.player_id&&r.status!=="incoming"&&r.status!=="outgoing"?' data-pid="'+r.player_id+'"':'')+'>'+(bnu?'<i class="rbn"></i>':'')+'<span class="rk">'+medal+'</span>'+'<span class="rav">'+frameAv(r.avatar,r.name,"",r.cos||{})+lvChip(r.cos)+'</span><span class="nm">'+esc(r.name)+(me?" (나)":"")+'<span class="uid">@'+esc(r.username||"")+(r.cos&&titleName(r.cos.t)?' · '+esc(titleName(r.cos.t)):'')+'</span></span><span class="xpv">'+r.xp+' XP</span>'+(extra||"")+'</div>';}
function friendsView(lb){
 lb.innerHTML='<div class="small" style="text-align:center;padding:20px">불러오는 중…</div>';socWait(lb);
 pushXP().catch(function(){}).then(friendsLoad).then(function(rows){rows=rows||[];
  var inc=rows.filter(function(r){return r.status==="incoming";}),out=rows.filter(function(r){return r.status==="outgoing";});
  var rank=rows.filter(function(r){return r.status==="me"||r.status==="friend";}).sort(function(a,b){return b.xp-a.xp;});
  var h='<div class="addf"><input class="inp" id="fq" placeholder="친구 아이디 입력" autocapitalize="off"><button class="btn blue" id="fa">추가</button></div>'+
   '<div class="finv"><span class="small">내 아이디: <b>@'+esc(S.acc.username)+'</b></span><button class="mini-btn ok" id="finv">📨 친구 초대 공유</button></div><div class="small" style="margin:2px 2px 10px">초대받은 친구가 가입할 때 내 아이디를 넣으면 둘 다 선물 🎁</div>';
  if(inc.length){h+='<div class="lbl">📩 받은 친구 요청</div>';inc.forEach(function(r){h+='<div class="row req"><span class="nm">'+esc(r.name)+'<span class="uid">@'+esc(r.username)+'</span></span><button class="mini-btn ok" data-acc="'+r.player_id+'">수락</button><button class="mini-btn" data-rej="'+r.player_id+'">거절</button></div>';});}
  var mine=rows.filter(function(r){return r.status==="me";})[0];if(mine&&S.acc.avatar!==mine.avatar){S.acc.avatar=mine.avatar||null;save();}
  h+='<div class="lbl dulbl">⚔️ 친구 대결 <button class="mini-btn ok" id="dnew">＋ 도전하기</button></div><div id="dul"></div>';
  h+='<div class="lbl">🔥 친구 스트릭 <span class="small" id="fsn"></span></div><div id="fsl"><div class="small" style="padding:8px">불러오는 중…</div></div>';
  h+='<div class="lbl">🏅 친구 랭킹</div>';
  rank.forEach(function(r,i){var me=r.status==="me";h+=rowHTML(r,i,me,me?"":'<button class="mini-btn pk" data-duel="'+r.player_id+'" aria-label="대결">⚔️</button><button class="mini-btn pk" data-poke="'+r.player_id+'" data-n="'+esc(r.name)+'">👉</button><button class="xbtn" data-del="'+r.player_id+'" data-n="'+esc(r.name)+'">✕</button>');});
  if(rank.length<=1)h+='<div class="goal small" style="margin-top:10px">아직 친구가 없어. 위에 친구 아이디를 넣어 봐 🐬</div>';
  if(out.length){h+='<div class="lbl">⏳ 보낸 요청</div>';out.forEach(function(r){h+='<div class="row req"><span class="nm">'+esc(r.name)+'<span class="uid">@'+esc(r.username)+'</span></span><span class="small">수락 대기</span><button class="mini-btn" data-del="'+r.player_id+'" data-n="">취소</button></div>';});}
  lb.innerHTML=h;lb.querySelectorAll(".row[data-pid]").forEach(function(r){r.onclick=function(e){if(e.target.closest("button"))return;profileSheet(r.getAttribute("data-pid"));};});fsView(lb,rank.filter(function(r){return r.status==="friend";}));duelList(lb.querySelector("#dul"),rank);lb.querySelector("#finv").onclick=shareInvite;lb.querySelector("#dnew").onclick=function(){duelSheet(rank);};lb.querySelectorAll("[data-duel]").forEach(function(b){b.onclick=function(e){e.stopPropagation();duelSheet(rank,b.dataset.duel);};});
  lb.querySelectorAll("[data-poke]").forEach(function(b){b.onclick=function(){rpc("poke",{p_token:S.acc.token,p_to:b.getAttribute("data-poke")}).then(function(){toast("👉 "+b.getAttribute("data-n")+"를 찔렀어!");b.disabled=true;}).catch(function(e){toast(e.message);});};});
  var q=lb.querySelector("#fq");
  lb.querySelector("#fa").onclick=function(){var u=q.value.trim().replace(/^@/,"");if(!u){toast("아이디를 넣어줘");return;}
   rpc("friend_request",{p_token:S.acc.token,p_username:u}).then(function(r){toast(r==="accepted"?"서로 요청해서 바로 친구가 됐어 🎉":r==="exists"?"이미 친구거나 요청 중이야":"친구 요청을 보냈어 📨");friendsView(lb);}).catch(function(e){toast(e.message);});};
  lb.querySelectorAll("[data-acc]").forEach(function(b){b.onclick=function(){rpc("friend_respond",{p_token:S.acc.token,p_from:b.getAttribute("data-acc"),p_accept:true}).then(function(){toast("친구가 됐어 🎉");friendsView(lb);}).catch(function(e){toast(e.message);});};});
  lb.querySelectorAll("[data-rej]").forEach(function(b){b.onclick=function(){rpc("friend_respond",{p_token:S.acc.token,p_from:b.getAttribute("data-rej"),p_accept:false}).then(function(){friendsView(lb);}).catch(function(e){toast(e.message);});};});
  lb.querySelectorAll("[data-del]").forEach(function(b){b.onclick=function(){var n=b.getAttribute("data-n");
   if(n&&!b.getAttribute("data-c")){b.setAttribute("data-c","1");b.textContent="삭제?";toast(n+" 친구를 끊으려면 한 번 더 눌러");setTimeout(function(){b.removeAttribute("data-c");b.textContent="✕";},2500);return;}
   var oid=b.getAttribute("data-del");rpc("friend_remove",{p_token:S.acc.token,p_other:oid}).then(function(){return rpc("fs_respond",{p_token:S.acc.token,p_other:oid,p_accept:false}).catch(function(){});}).then(function(){friendsView(lb);}).catch(function(e){toast(e.message);});};});
 }).catch(function(e){lb.innerHTML='<div class="goal"><b>서버 연결 실패</b><div class="small" style="margin-top:6px">'+esc(e.message)+'</div></div>';});}
/* 2.15.1 소셜(리그·친구·그룹) 순위 불러오는 동안 처음 로딩 화면처럼 피니+팁(희성). 0.2초 넘게 걸릴 때만, 목록이 그려지거나 화면을 떠나면 닫힘, 최대 12초 */
var SOCW=null;function socWait(lb){if(!lb)return;if(SOCW&&SOCW.lb===lb)return;if(SOCW)SOCW.fin();var w={lb:lb,ov:null,t0:Date.now()};SOCW=w;
 function loading(){if(!document.body.contains(lb))return false;var c=lb.children;return c.length===0||(c.length===1&&/불러오는 중/.test(c[0].textContent||""));}
 w.fin=function(){if(w.dead)return;w.dead=1;clearInterval(w.iv);clearTimeout(w.tm);if(SOCW===w)SOCW=null;if(w.ov){var o=w.ov;o.classList.add("out");setTimeout(function(){if(o.parentNode)o.remove();},380);}};
 w.tm=setTimeout(function(){if(w.dead||!loading())return;var T=window.SPTIPS||[],tp=T.length?T[Math.floor(Math.random()*T.length)]:["리그에선 이번 주 XP로 순위를 겨뤄",""];
  w.ov=$('<div id="socld"><img class="spf fl" src="img/fa/load.webp" alt="" aria-hidden="true"><div class="spl">'+(TAB==="friends"?"친구 목록":"순위")+' 불러오는 중</div><div class="spbar"><i></i></div><div class="sptip"><b>💡 알고 있었어?</b><span>'+esc(tp[0])+'</span>'+(tp[1]?'<br><small class="sppath">📌 '+esc(tp[1])+'</small>':'')+'</div></div>');document.body.appendChild(w.ov);},200);
 w.iv=setInterval(function(){if(!loading()||Date.now()-w.t0>12000)w.fin();},120);}
function leagueView(lb){
 lb.innerHTML='<div class="small" style="text-align:center;padding:20px">순위 불러오는 중…</div>';socWait(lb);
 pushXP().catch(function(){}).then(function(){return rpc("league_all",{p_week:weekKey()});}).then(function(rows){rows=rows||[];var hh="",mi=-1;
  /* 상위 15명만 보여 주고, 내가 15위 밖이면 맨 아래에 내 줄만(2.14.2.t4) */
  var pn=podN(rows);rows.forEach(function(r,i){var me=r.player_id===S.acc.id;if(me)mi=i;if(i>=pn&&i<15)hh+=rowHTML(r,i,me);});
  if(mi>=15)hh+='<div class="lgmore">⋯</div>'+rowHTML(rows[mi],mi,true);
  else if(mi<0&&rows.length>=100)hh+='<div class="lgmore">⋯</div><div class="row me"><span class="rk">100+</span><span class="nm">'+esc(S.acc.name||S.acc.username||"나")+' (나)<span class="uid">이번 주 XP를 모아 순위에 올라가 봐</span></span></div>';
  lb.innerHTML=(mi>=0?myRank('내 순위',rows,mi,''):'')+podium(rows,mi)+'<div class="lgrows">'+hh+'</div>';
  lb.querySelectorAll("[data-pid]").forEach(function(r){r.onclick=function(){profileSheet(r.getAttribute("data-pid"));};});})
 .catch(function(e){lb.innerHTML='<div class="goal"><b>전체 리그 준비 중</b><div class="small" style="margin-top:6px">서버 업데이트 후에 열려. (지금은 친구 탭에서 친구 랭킹을 볼 수 있어)</div></div>';});}
/* ---- 설정 ---- */
function fontOpts(){var cur=S.font||"",base=["gm","nbg","","pre"],more=window._fmore||base.indexOf(cur)<0&&cur!=="",list=more?FONTS:FONTS.filter(function(f){return base.indexOf(f.id)>=0||f.id===cur;});return list.map(function(f){return '<option value="'+f.id+'"'+(cur===f.id?" selected":"")+">"+f.n+"</option>";}).join("")+(more?"":'<option value="__more">＋ 더 보기</option>');}
function settings(){TAB="set";
 var acc='<button class="btn ghost" id="gopf" style="margin-top:0;text-align:left">👤 '+esc(loggedIn()&&S.acc&&S.acc.name?S.acc.name:"내 프로필")+' · '+(loggedIn()?"로그인됨":"로그인 안 됨")+' ›</button>';
 var h=topbar()+'<div class="home setp">'+'<div class="setcat">👤 계정</div>'+acc+
 '<div class="setcat">🔔 알림</div>'+(window.Store?((Store.notifOk&&!Store.notifOk())?'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>알림 권한</b><div class="small">꺼져 있어서 알림이 안 와</div></span><button class="btn" id="nperm" style="width:auto;padding:8px 18px;margin:0">켜기</button></div>':'')+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>연속 학습 알림</b><div class="small">아직 안 했으면 이 시간에 알려줘</div></span><select id="rmh" class="selbox">'+[0,18,19,20,21,22,23].map(function(v){return '<option value="'+v+'"'+((S.remind.on?S.remind.h:0)===v?" selected":"")+'>'+(v?v+"시":"끄기")+'</option>';}).join("")+'</select></div>'+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>친구 찌르기 알림</b><div class="small">'+(loggedIn()?'친구가 찌르면 바로 알려줘':'로그인하면 받을 수 있어')+'</div></span><button class="btn '+(S.pokeOff?'ghost':'')+'" id="pkb" style="width:auto;padding:8px 18px;margin:0">'+(S.pokeOff?'꺼짐':'켜짐')+'</button></div>':'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>친구 찌르기 알림</b><div class="small">'+wpState()+'</div></span><button class="btn '+(wpOn()?"":"ghost")+'" id="wpb" style="width:auto;padding:8px 18px;margin:0">'+(wpOn()?"켜짐":"켜기")+'</button></div>'+'<div class="goal small">연속 학습 알림은 안드로이드 앱에서만 돼. 웹앱은 상단 🔥를 눌러 확인해 줘!</div>')+'<div class="setcat">📚 공부</div>'+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>✏️ 오답 메모</b><div class="small">틀렸을 때 한 줄 메모 칸 보이기</div></span><button class="btn '+(S.memoOff?"ghost":"")+'" id="mmo" style="width:auto;padding:8px 18px;margin:0">'+(S.memoOff?"꺼짐":"켜짐")+'</button></div>'+'<button class="btn ghost" id="ddb" style="margin-top:0">📅 시험 기간 설정</button>'+'<button class="btn ghost" id="rgs" style="margin-top:0">📌 시험 범위 설정</button>'+'<button class="btn ghost" id="hlp" style="margin-top:0">❓ 도움말·튜토리얼</button>'+
 '<div class="setcat">🎨 화면·소리</div>'+(window.Store&&Store.sadIcon?'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>🐬 학습 안 한 날 슬픈 피니 아이콘</b><div class="small">오늘 아직 공부 안 했으면 앱 아이콘이 슬픈 피니로 바뀌어</div></span><button class="btn '+(S.sadIconOff?'':'ok')+'" id="sdi" style="width:auto;flex:none;padding:8px 14px">'+(S.sadIconOff?'꺼짐':'켜짐')+'</button></div>':'')+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>✍️ 키보드 추천 단어 끄기</b><div class="small">답을 쓸 때 자동완성·문구 추천이 안 뜨게</div></span><button class="btn '+(S.noSugOff?"ghost":"")+'" id="nsg" style="width:auto;padding:8px 18px;margin:0">'+(S.noSugOff?"꺼짐":"켜짐")+'</button></div>'+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>😄 역사 TMI 로딩 화면</b><div class="small">한국사2 레슨·학습 탭 로딩 때 가끔 역사 인물 이야기</div></span><button class="btn '+(S.anOff?"ghost":"")+'" id="anof" style="width:auto;padding:8px 18px;margin:0">'+(S.anOff?"꺼짐":"켜짐")+'</button></div>'+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>📱 진동</b><div class="small">정답·오답일 때 짧게 진동</div></span><button class="btn '+(S.hapOff?"ghost":"")+'" id="hapb" style="width:auto;padding:8px 18px;margin:0">'+(S.hapOff?"꺼짐":"켜짐")+'</button></div>'+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><span><b>🌙 다크 모드</b><div class="small">'+(S.darkAuto?'휴대폰 설정 따라가기':'누를 때마다 꺼짐 → 켜짐 → 자동')+'</div></span><button class="btn '+(S.dark||S.darkAuto?"":"ghost")+'" id="drk" style="width:auto;padding:8px 18px;margin:0">'+(S.darkAuto?"자동":S.dark?"켜짐":"꺼짐")+'</button></div>'+'<div class="goal"><div style="display:flex;justify-content:space-between;align-items:center"><b>✏️ 글꼴</b><select id="fnt" class="selbox">'+fontOpts()+'</select></div><div class="small" style="margin-top:6px">눈누 무료 폰트 · 처음 고를 땐 인터넷이 필요해</div><div class="fprev">내신돌고래 피니와 함께 1945 광복 → 1948 정부 수립</div></div>'+'<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><b>효과음</b><button class="btn '+(S.sound?"":"ghost")+'" id="snd" style="width:auto;padding:8px 18px;margin:0">'+(S.sound?"켜짐":"꺼짐")+'</button></div>'+
 '<div class="goal" style="display:flex;justify-content:space-between;align-items:center"><b>🔠 글자 크기</b><span class="fszrow">'+["작게","보통","크게"].map(function(n,k){return '<button class="fszb'+((S.fsz==null?1:S.fsz)===k?" on":"")+'" data-fsz="'+k+'">'+n+'</button>';}).join("")+'</span></div>'+'<div class="setcat">📱 앱</div>'+'<button class="btn ghost" id="upd" style="margin-top:0">🔔 업데이트 확인</button>'+'<button class="btn ghost" id="cpn" style="margin-top:0">🎁 쿠폰 입력</button>'+'<button class="btn ghost" id="ask" style="margin-top:0">📨 문의하기</button>'+(isAdmin()?'<button class="btn blue" id="adm">🛠 관리자</button>':'')+'<button class="linkbtn" id="srv">서버 설정 ('+(hasServer()?"연결됨":"미설정")+')</button>'+
 '<div class="small" style="margin-top:8px">총 XP ⭐ '+S.xp+' · 총 '+BANK.length+'문제 · 버전 '+APP_VER+'</div><div class="small" style="margin-top:4px">📌 통합과학·영어는 업데이트 예정</div></div>';
 var el=mount(h);
 el.querySelector("#gopf").onclick=function(){PTAB="set";myProfile();};
 el.querySelector("#mmo").onclick=function(){S.memoOff=!S.memoOff;save();settings();};
 el.querySelector("#snd").onclick=function(){S.sound=!S.sound;save();if(S.sound)play("correct");settings();};
 el.querySelector("#srv").onclick=function(){serverSheet(settings);};
 el.querySelector("#upd").onclick=function(){checkUpdate(true);};
 var cpb=el.querySelector("#cpn");if(cpb)cpb.onclick=couponSheet;var hlb=el.querySelector("#hlp");if(hlb)hlb.onclick=tutHelp;var akb=el.querySelector("#ask");if(akb)akb.onclick=askMail;var sdb=el.querySelector("#sdi");if(sdb)sdb.onclick=function(){S.sadIconOff=!S.sadIconOff;save();try{Store.sadIcon(!S.sadIconOff);}catch(e){}settings();};el.querySelector("#nsg").onclick=function(){S.noSugOff=!S.noSugOff;save();noSugApply();settings();};el.querySelector("#drk").onclick=function(){if(S.darkAuto){S.darkAuto=false;S.dark=false;}else if(S.dark){S.darkAuto=true;}else S.dark=true;save();applyDark();settings();};var hpb=el.querySelector("#hapb");if(hpb)hpb.onclick=function(){S.hapOff=!S.hapOff;save();if(!S.hapOff)hap(40);settings();};var anfb=el.querySelector("#anof");if(anfb)anfb.onclick=function(){S.anOff=!S.anOff;save();settings();};el.querySelector("#fnt").onchange=function(){if(this.value==="__more"){window._fmore=1;settings();return;}S.font=this.value;save();applyFont(S.font);toast("글꼴을 바꿨어 ✏️");};var bdg0=el.querySelector("#bdg");if(bdg0)bdg0.onclick=badgeSheet;el.querySelector("#ddb").onclick=ddaySheet;el.querySelector("#rgs").onclick=function(){rangeSheet(settings);};el.querySelectorAll("[data-fsz]").forEach(function(b){b.onclick=function(){S.fsz=+b.getAttribute("data-fsz");save();fontSizeApply();settings();};});var adm=el.querySelector("#adm");if(adm)adm.onclick=function(){adminPage();};
 var wpb=el.querySelector("#wpb");if(wpb)wpb.onclick=function(){if(wpOn()){wpOff().then(function(){toast("푸시 알림을 껐어");settings();});}else{wpEnable().then(function(){toast("푸시 알림을 켰어! 친구가 찌르면 바로 알려줄게");settings();}).catch(function(e){toast(e.message);settings();});}};
 var pkb=el.querySelector("#pkb");if(pkb)pkb.onclick=function(){S.pokeOff=!S.pokeOff;save();nativeSync();if(!S.pokeOff&&window.Store&&Store.askNotif)Store.askNotif();toast(S.pokeOff?"찌르기 알림을 껐어":"친구가 찌르면 바로 알려줄게");settings();};
 var npm=el.querySelector("#nperm");if(npm)npm.onclick=function(){try{Store.askNotif();}catch(e){}setTimeout(settings,1500);};
 var rmh=el.querySelector("#rmh");if(rmh)rmh.onchange=function(){var v=+this.value;S.remind=v?{on:true,h:v}:{on:false,h:S.remind.h};save();nativeSync();if(v&&window.Store&&Store.askNotif)Store.askNotif();toast(v?"매일 "+v+"시에 확인할게 🔔":"알림 껐어");};
}
/* ---- 레슨 ---- */
function start(uid){regen();var practice=String(uid).indexOf("ty:")===0||uid==="wrong"||String(uid).indexOf("wnote")===0||String(uid).indexOf("new")===0;
 if(!practice&&!infOn()&&S.hearts<=0){toast("하트가 없어! 오답 복습으로 충전하자");return;}
 var pool=poolOf(uid);if(!pool.length){toast(String(uid).indexOf("new")===0?"이 범위는 다 풀어 봤어 👍":uid==="wrong"||String(uid).indexOf("wnote")===0?"복습할 틀린 문제가 없어 👍 (다 정복!)":uid==="due"?"오늘 복습할 문제는 다 했어 👍":"아직 문제가 없어");return;}
 if(uid==="due"&&!pool.length){toast("오늘 복습할 문제는 다 했어 👍");return;}
 var q=shuf(pickFresh(pool,Math.min(10,pool.length)));
 L={uid:uid,practice:practice,q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:S.combo||0};render();}
/* 2.14.2.t10 개념학습 뒤로 가기: 진행(하트·점수)은 그대로 두고, 이 레슨에서 지나온 카드·문제를 정답·해설과 함께 앞뒤로 넘겨 봄 */
function cgAns(x){if(x.t==="mcq"&&x.o)return String(x.o[x.a]);if(x.t==="ox")return x.a?"⭕ 맞는 말":"❌ 틀린 말";if(x.pairs)return x.pairs.map(function(p){return p[0]+" — "+p[1];}).join("\n");if(x.pick)return "";return typeof x.a==="string"||typeof x.a==="number"?String(x.a):"";}
function cgBack(j){var seen=[],ids={};for(var k=0;k<L.i;k++){var y=L.q[k];if(y&&!ids[y.id]){ids[y.id]=1;seen.push(y);}}if(!seen.length)return;var at=Math.max(0,Math.min(seen.length-1,j>=seen.length?seen.length-1:j));
 var sh=$('<div class="sheet"><div class="sh-in cgbk"><div class="cgbkh"><button class="mini-btn" id="bp">◀ 이전</button><span class="small" id="bn"></span><button class="mini-btn" id="bx">다음 ▶</button></div><div id="bb" class="cgbkb"></div><button class="btn" id="bc">계속 풀기</button><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);
 function draw(){var y=seen[at],b=sh.querySelector("#bb");sh.querySelector("#bn").textContent=(at+1)+" / "+seen.length;sh.querySelector("#bp").disabled=at<=0;sh.querySelector("#bx").disabled=at>=seen.length-1;
  if(y.t==="learn"&&y.dt)b.innerHTML=cardHtml(y);else{var a=cgAns(y);b.innerHTML='<div class="qt" style="white-space:pre-line">'+esc(String(y.q||""))+'</div>'+(a?'<div class="cgbka"><small>정답</small><div style="white-space:pre-line">'+esc(a)+'</div></div>':'')+'<div class="fe" style="white-space:pre-line">'+esc(explain(y)||"")+'</div>';}
  try{if(window.emoConv)emoConv(b);}catch(e){}}
 sh.querySelector("#bp").onclick=function(){at--;draw();};sh.querySelector("#bx").onclick=function(){at++;draw();};
 function cl(){sh.remove();}sh.querySelector("#bc").onclick=cl;sh.querySelector("#cx").onclick=cl;sh.onclick=function(e){if(e.target===sh)cl();};draw();}
/* 2.14.2.t14 레슨 이어하기: 레슨 중간에 나가거나 앱이 꺼져도 같은 노드를 다시 열면 '이어서 할래?' (3일, 같은 버전) */
var RSMK="nd_rsm";function rsmGet(){try{var r=JSON.parse(localStorage.getItem(RSMK)||"null");if(!r||r.v!==APP_VER||Date.now()-r.t>3*864e5)return null;return r;}catch(e){return null;}}
function rsmClear(){try{localStorage.removeItem(RSMK);}catch(e){}}
function rsmSave(){if(!L||!L.key||L.exam||L.jump||L.practice||!L.done)return;try{localStorage.setItem(RSMK,JSON.stringify({v:APP_VER,t:Date.now(),k:L.key,n:L.node,L:{uid:L.uid,key:L.key,node:L.node,ntype:L.ntype,practice:false,q:L.q,i:L.i,total:L.total,done:L.done,xp:L.xp,retry:L.retry,combo:L.combo}}));}catch(e){}}
function rsmAsk(key,i){if(window._rsmSkip){window._rsmSkip=0;return false;}var r=rsmGet();if(!r||r.k!==key||r.n!==i||!r.L||!r.L.q||r.L.i>=r.L.q.length)return false;
 var sh=$('<div class="sheet"><div class="sh-in" style="align-items:center;text-align:center"><img src="img/finny_happy.png" alt="" style="width:96px;height:96px;object-fit:contain" onerror="this.style.display=\'none\'"><div class="qt" style="margin:0">이어서 할래?</div><div class="small">지난번에 이 레슨을 <b>'+r.L.done+' / '+r.L.total+'</b>까지 풀었어</div><button class="btn" id="rsy" style="width:100%">이어서 하기</button><button class="btn ghost" id="rsn" style="width:100%;margin-top:0">처음부터</button></div></div>');
 document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
 sh.querySelector("#rsy").onclick=function(){sh.remove();L=r.L;L.state=null;L.t0=0;L.combo=S.combo||0;render();};
 sh.querySelector("#rsn").onclick=function(){sh.remove();rsmClear();window._rsmSkip=1;startNode(key,i);};return true;}
function render(){fxApply();if(L)L.exOv=null;if(L&&!L.t0){L.t0=Date.now();var dq0=quests();L.dq0={d:dq0.d,p:Object.assign({},dq0.p),done:Object.assign({},dq0.done)};}rsmSave();var DU=!!(L&&L.exam&&L.exam.duel);if(DU)L.qT=Date.now();if(!DU&&cxDropCur())return;var x=L.q[L.i];if(x&&x.gen){var g0=x;x=L.q[L.i]=genYearQ(g0,L.exam?L.exam.units:(g0.span||null));for(var gt=0;gt<6&&cxCheck(x)===2;gt++)x=L.q[L.i]=genYearQ(g0,L.exam?L.exam.units:(g0.span||null));}else if(x&&!x._i){/* 2.15.1 같은 레슨 안에서 다시 나올 때(틀린 문제) 같은 형태로: 처음 낸 모습을 고정 */var x0=x;x=instQ(x);if(x===x0)x=Object.assign({},x0);/* 2.16.0: 변형이 범위 밖 개념 때문에 통째로 빠져야 하면(원래 문제는 손보면 되는데) 원래 문제를 손봐서 냄 */if(!DU&&x!==x0&&cxCheck(x)===2&&cxCheck(x0)===1)x=Object.assign(cxTrim(x0),{_i:1});x._i=1;L.q[L.i]=x;}if(!DU&&x&&cxCheck(x)===1)x=L.q[L.i]=Object.assign(cxTrim(x),{_i:1});L.state="ask";L.sel=null;
 var pct=Math.round(L.done/L.total*100);
 var cgK=L.key&&/^c:/.test(L.key)&&!L.exam,cgB=cgK&&L.i>0;var h='<div class="lesson"><div class="lhead"><button class="x" id="qx">✕</button>'+(cgK?'<button class="x qback" id="qback" aria-label="앞에서 본 것 다시 보기"'+(cgB?'':' disabled')+'>◀</button>':'')+''+progHTML(pct)+''+(L.exam?'':'<button class="hintb" id="hint">'+hintLbl()+'</button>')+'<span class="hearts">'+(L.exam?'⏱ <b id="tmr">'+fmtT(L.exam.end-Date.now())+'</b>':L.jump?jumpLives():L.practice||infOn()?icon("infinity","ti"):icon("heart","ti")+S.hearts)+'</span></div><div class="qa" id="qa"></div>'+(L.exam||L.jump?'':'<button class="oorlink" id="cxb">📌 시험 범위 밖이면 빼기</button>')+'<div class="foot" id="ft"><div class="in"><button class="btn" id="chk" disabled>확인</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));
 progAnim();
 (function(){var pi=document.querySelector(".lhead .prog i");if(pi&&L._pp!=null&&L._pp!==pct){void pi.offsetWidth;requestAnimationFrame(function(){pi.style.width=pct+"%";});}L._pp=pct;})();
 document.getElementById("qx").onclick=quit;if(cgB)document.getElementById("qback").onclick=function(){cgBack(L.i-1);};
 var qa=document.getElementById("qa");
 var tagN={fill:"이름 쓰기",mcq:"고르기",ox:"O / X",order:"순서 배열",match:"짝 맞추기",cloze:"빈칸 채우기",type:"빈칸 직접 쓰기",spot:"틀린 곳 찾기",tl:"연표 끼워 넣기",bogi:"보기 고르기",calc:"계산하기",sort:"분류하기",build:"단어 조립",drag:"드래그 분류",learn:"✨ 새 개념",slot:x.kind==="map"?"개념 지도 채우기":x.kind==="sent"?"문장 완성":"비교표 채우기"}[x.t];if(x.big||(unitOf(x.u)||{}).td)tagN="🧭 큰 그림 · "+tagN;if(x.src)tagN=x.sq?"사료 구분":"사료 읽기";if(x.tb&&x.t==="mcq")tagN="자료 해석";if(x.lv===2)tagN=icon("adv","qi")+" 심화 · "+tagN;if(x.lv===3)tagN="💀 극난도 · "+tagN;
 if(x.lrn)tagN="읽기 카드";if(x.lh)tagN="흐름 카드";if(x.pick)tagN="이름 붙이기";if(x.flk||x.flq)tagN="내가 붙인 흐름";if(x.nw)tagN='<span class="nwtag">✨ 새 개념</span> · '+tagN;
 if(x.lk)tagN="🔗 연결고리 · "+tagN;if(L.retry[x.id])tagN="🔁 다시 도전 · "+tagN;else if(x._wr)tagN="🔁 지난번에 틀린 문제 · "+tagN;
 if(!x.ctx&&typeof x.q==="string"&&(x.scg||x.sf||x.cg)){var cm0=x.q.match(/^\[([^\]\n]{1,30})\]\s*/);if(cm0){x.ctx=cm0[1];x.q=x.q.slice(cm0[0].length);}}/* 2.17.1.t15 문제 앞 [표 이름]은 문제 글에서 빼고 태그 줄 칩으로 */
 qa.appendChild($('<div><span class="tag">'+tagN+'</span>'+(x.ctx?' <span class="tag qctx">'+esc(x.ctx)+'</span>':'')+' <span class="tag ctag" id="ctag" style="background:#fff4e0;color:#c2410c'+(L.combo>=3?'':';display:none')+'">🔥 <b>'+L.combo+'</b>연속</span></div>'));
 if(x.lk)qa.appendChild($('<div class="lkban"><span class="lki">🔗</span><span><b>연결고리</b>'+(typeof x.lk==="string"?'방금 배운 「'+esc(x.lk)+'」에서 이어지는 일':'앞에서 배운 개념들이 어떻게 이어질까?')+'</span></div>'));
 if(x.nw&&!L.retry[x.id]&&!x.lrn)qa.appendChild($('<div class="nwh">'+(x.cg?(x.kn&&L.q.slice(0,L.i).some(function(z){return z.t==="learn";})?'처음 보는 개념이야! 앞에서 배운 개념을 지워 가며 골라 봐 👆':!L.q.slice(0,L.i).some(function(z){return z.t==="learn";})&&!(L.node>0)?'처음이라 몰라도 괜찮아! 감으로 골라 봐 👆':'처음 보는 개념이야! 감으로 골라 보고, 해설을 읽으면서 익히자 👆'):'처음 보는 개념이야! 몰라도 괜찮아. 점선 친 말을 누르면 뜻이 나와 👆')+'</div>'));
 var cxbt=document.getElementById("cxb");if(cxbt&&(x.t==="learn"||x.lrn||x.pick||x.ovc||x.flq||x.flw||/^v\d$/.test(x.u||"")))cxbt.style.display="none";else if(cxbt)cxbt.style.display="";if(cxbt)cxbt.onclick=function(){if(L.state!=="ask")return;cxSheet(x,function(){if(L&&L.state==="ask"&&cxCheck(L.q[L.i])>=1)render();});};var chk=document.getElementById("chk");chk.onclick=check;L.hinted=0;if(!tutDone("q")&&S.tut&&!L.exam&&document.getElementById("cxb"))setTimeout(function(){spotRun("q");},250);var hb=document.getElementById("hint");if(hb){hb.onclick=useHint;if(["mcq","cloze","fill","type","bogi","calc","sort","drag","build"].indexOf(x.t)<0||L.jump)hb.disabled=true;}
 if(x.u==="s30")setTimeout(function(){glossify(qa);},0);else if(UNIT_OF[x.u]==="hk")setTimeout(function(){hkGlossify(qa,x,false);},0);
 if(x.t==="learn"){learnCard(x,qa,chk);return;}
 if(x.tb&&x.t!=="bogi"&&x.t!=="calc"&&x.t!=="mcq")qa.appendChild($(tbHTML(x.tb)));
 if(x.t==="fill"||x.t==="type"){if(x.t==="type"){var tp=String(x.q).split("___");qa.appendChild($('<div class="qt cloze">'+esc(tp[0])+'<span class="blank" id="blank">　？　</span>'+esc(tp[1]||"")+'</div>'));}else qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));qa.appendChild($('<div class="akind">✍️ 정답 종류: <b>'+aKind(x)+'</b></div>'));
  var inp=$('<input class="inp" placeholder="정답 입력" autocomplete="off" autocorrect="off" spellcheck="false">');qa.appendChild(inp);qa.appendChild($('<div class="hint">띄어쓰기·가운뎃점은 상관없어. 글자는 정확히!</div>'));
  var comp=false;inp.addEventListener("compositionstart",function(){comp=true;});inp.addEventListener("compositionend",function(){comp=false;upd();});
  function upd(){chk.disabled=!inp.value.trim();}inp.addEventListener("input",upd);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"&&!comp&&!e.isComposing&&inp.value.trim()){e.preventDefault();check();}});
  L.inp=inp;setTimeout(function(){try{inp.focus();}catch(e){}},200);}
 else if(x.t==="mcq"){if(x.ftl)qa.appendChild($(flTL(x.ftl)));if(x.tlv)qa.appendChild($(tlvSVG(x.tlv)));if(x.talk)qa.appendChild($('<div class="qtalk">'+x.talk.map(function(t,k){return '<div class="tk'+(k%2?' r':'')+'"><img src="img/'+['finny_happy','finny_cheer','finny_read','finny_wave'][t[0]%4]+'.png" alt=""><div class="tb">'+esc(t[1])+'</div></div>';}).join('')+'</div>'));if(x.img)qa.appendChild($('<div class="qimg"><img src="'+x.img+'" alt="문제 그림"></div>'));if(x.imgs)qa.appendChild($('<div class="qimgs">'+x.imgs.map(function(m){return '<figure><img src="'+m[0]+'" alt=""><figcaption>'+m[1]+'</figcaption></figure>';}).join('')+'</div>'));if(x.p)qa.appendChild($('<div class="srcbox">'+esc(x.p)+'</div>'));if(x.dg&&typeof dgHTML==="function")qa.appendChild($('<div class="qdgw">'+dgHTML(x.dg)+'</div>'));if(x._hd)qa.appendChild($(heatDia(x._hd)));if(x.svg)qa.appendChild($('<div class="qsvgw">'+is2Graph(x.svg)+'</div>'));if(x.tb)qa.appendChild($(tbHTML(x.tb)));qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));if(x.map)qa.appendChild($('<div class="kmw">'+kmapSVG(x.map)+'</div>'));
  (x.mq?x.o.map(function(_,k){return k;}):shuf(x.o.map(function(_,k){return k;}))).forEach(function(k,j){var b=$('<button class="opt'+(x.mq?'':' onm')+'">'+(x.mq?'':'<span class="onum" aria-hidden="true">'+(j+1)+'</span>')+esc(x.o[k])+'</button>');b.onclick=function(){if(L.state!=="ask")return;qa.querySelectorAll(".opt").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=k;chk.disabled=false;};qa.appendChild(b);});if(x.pick)pickEtc(x,qa,chk);if(x.map)qa.querySelectorAll(".kmpt").forEach(function(g){g.onclick=function(){var ob=[].slice.call(qa.querySelectorAll(".opt")).filter(function(z){return z.textContent===g.getAttribute("data-lab");})[0];if(ob)ob.click();qa.querySelectorAll(".kmpt").forEach(function(z){z.classList.toggle("on",z===g);});};});}
 else if(x.t==="ox"){qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));
  var row=$('<div class="ox"></div>');[[true,"⭕"],[false,"❌"]].filter(function(p){return !x.lrn||p[0];}).forEach(function(p){var b=$('<button class="opt">'+p[1]+'</button>');b.onclick=function(){if(L.state!=="ask")return;row.querySelectorAll(".opt").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=p[0];chk.disabled=false;};row.appendChild(b);});qa.appendChild(row);}
 else if(x.t==="match"){qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));L.mm=0;L.mdone=0;L.msel=null;
  var grid=$('<div class="mgrid"><div class="mcol" id="ml"></div><div class="mcol" id="mr"></div></div>');qa.appendChild(grid);
  shuf(x.pairs.map(function(_,k){return k;})).forEach(function(k){var b=$('<button class="mchip'+(String(x.pairs[k][0]).length>20?" long":"")+'">'+esc(x.pairs[k][0])+'</button>');b.dataset.k=k;b.dataset.s="L";grid.querySelector("#ml").appendChild(b);});
  shuf(x.pairs.map(function(_,k){return k;})).forEach(function(k){var b=$('<button class="mchip'+(String(x.pairs[k][1]).length>20?" long":"")+'">'+esc(x.pairs[k][1])+'</button>');b.dataset.k=k;b.dataset.s="R";grid.querySelector("#mr").appendChild(b);});
  grid.querySelectorAll(".mchip").forEach(function(b){b.onclick=function(){if(L.state!=="ask"||b.classList.contains("mok"))return;
   if(!L.msel||L.msel.dataset.s===b.dataset.s){if(L.msel)L.msel.classList.remove("msel");L.msel=b;b.classList.add("msel");return;}
   var a1=L.msel;a1.classList.remove("msel");L.msel=null;
   if(a1.dataset.k===b.dataset.k){a1.classList.add("mok");b.classList.add("mok");L.mdone++;play("correct");if(L.mdone===x.pairs.length){chk.disabled=false;check();}}
   else{L.mm++;[a1,b].forEach(function(z){z.classList.add("mbad");setTimeout(function(){z.classList.remove("mbad");},450);});}};});
  chk.textContent="짝을 모두 맞춰";}
 else if(x.t==="slot"){var sans=[];function scell(t){return String(t).split(/(\[\[.+?\]\])/).map(function(p){var m=p.match(/^\[\[(.+)\]\]$/);if(!m)return esc(p);var k=sans.length;sans.push(m[1]);return '<button class="slb" data-s="'+k+'"></button>';}).join("");}
  var body;if(x.kind==="sent"){body='<div class="qt slsent">'+scell(x.s)+'</div>';}else if(x.kind==="tbl"){body='<div class="sltw"><table class="sltb"><tr>'+x.h.map(function(t){return '<th>'+esc(t)+'</th>';}).join("")+'</tr>'+x.r.map(function(r){return '<tr>'+r.map(function(c,k){return k===0?'<th>'+scell(c)+'</th>':'<td>'+scell(c)+'</td>';}).join("")+'</tr>';}).join("")+'</table></div>';}
  else{var ch={};x.n.forEach(function(n){(ch[n[2]||""]=ch[n[2]||""]||[]).push(n);});function tree(p,d){return (ch[p]||[]).map(function(n){return '<div class="smn d'+Math.min(d,3)+'"><div class="smt">'+scell(n[1])+'</div>'+((ch[n[0]]||[]).length?'<div class="smc">'+tree(n[0],d+1)+'</div>':'')+'</div>';}).join("");}body='<div class="smap">'+tree("",0)+'</div>';}
  qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));var sw=$('<div class="slw">'+body+'</div>');qa.appendChild(sw);
  L.slv=sans.map(function(){return null;});L.sla=0;L.sans=sans;var slots=sw.querySelectorAll(".slb");
  var cards=shuf(sans.concat((x.o||[]).filter(function(o){return sans.indexOf(o)<0;})));var row=$('<div class="chips slcs"></div>');
  function paint(){slots.forEach(function(b,k){var v=L.slv[k];b.textContent=v==null?"　":v;b.classList.toggle("filled",v!=null);b.classList.toggle("act",k===L.sla&&L.state==="ask");});row.querySelectorAll(".cchip2").forEach(function(c){c.disabled=L.state!=="ask"||c.getAttribute("data-used")==="1";c.classList.toggle("gone",c.getAttribute("data-used")==="1");});chk.disabled=L.slv.some(function(v){return v==null;});}
  function nextEmpty(){for(var k=0;k<L.slv.length;k++)if(L.slv[k]==null)return k;return -1;}
  cards.forEach(function(o,ci){var c=$('<button class="cchip2" data-ci="'+ci+'">'+esc(o)+'</button>');c.onclick=function(){if(L.state!=="ask")return;var k=L.slv[L.sla]==null?L.sla:nextEmpty();if(k<0)return;L.slv[k]=o;L.slu=L.slu||{};L.slu[k]=ci;c.setAttribute("data-used","1");var n=nextEmpty();L.sla=n<0?k:n;paint();flyIn(c,slots[k],o);};row.appendChild(c);});
  slots.forEach(function(b,k){b.onclick=function(){if(L.state!=="ask")return;if(L.slv[k]!=null){var ci=(L.slu||{})[k];var c=row.querySelector('[data-ci="'+ci+'"]');if(c)c.removeAttribute("data-used");L.slv[k]=null;}L.sla=k;paint();};});
  qa.appendChild(row);L.slpaint=paint;L.slu={};paint();}
 else if(x.t==="cloze"){var parts=String(x.q).split("___");
  /* 2.17.1.t15 빈칸 바로 뒤 '은(는)' 같은 조사 괄호: 고르기 전엔 흐리게, 카드를 고르면 받침에 맞는 조사로 */
  var JPHA=[["은(는)","은"],["이(가)","이"],["을(를)","을"],["과(와)","과"],["와(과)","과"],["(으)로","로"],["(이)라고","이라고"],["(이)다","이다"]],p1=String(parts[1]||""),jq=/^['’]/.test(p1)?p1.charAt(0):"",jph=null;if(jq)p1=p1.slice(1);JPHA.forEach(function(z){if(!jph&&p1.indexOf(z[0])===0)jph=z;});if(jq&&!jph)p1=jq+p1;
  var sent=$('<div class="qt cloze">'+esc(parts[0])+'<span class="blank" id="blank">　　　</span>'+(jph?esc(jq)+'<span class="bjo" id="bjo">'+esc(jph[0])+'</span>'+esc(p1.slice(jph[0].length)):esc(p1))+'</div>');qa.appendChild(sent);
  function bjoSet(o){var e=sent.querySelector("#bjo");if(!e||!jph||!window.SC2||!SC2.josa)return;try{e.textContent=SC2.josa(o,jph[1]).slice(String(o).length);e.classList.add("on");}catch(er){}}
  var row=$('<div class="chips"></div>');shuf(x.o).forEach(function(o){var b=$('<button class="cchip2">'+esc(o)+'</button>');b.onclick=function(){if(L.state!=="ask")return;row.querySelectorAll(".cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=o;sent.querySelector("#blank").textContent=o;sent.querySelector("#blank").classList.add("filled");chk.disabled=false;flyIn(b,sent.querySelector("#blank"),o);bjoSet(o);};row.appendChild(b);});
  qa.appendChild(row);}
 else if(x.t==="spot"){qa.appendChild($('<div class="qt">틀린 부분을 탭해 봐</div>'));
  var sp=$('<div class="spot"></div>');x.tk.forEach(function(t,k){var b=$('<button class="stok">'+esc(t)+'</button>');b.onclick=function(){if(L.state!=="ask")return;sp.querySelectorAll(".stok").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");L.sel=k;chk.disabled=false;};sp.appendChild(b);});qa.appendChild(sp);}
 else if(x.t==="tl"){qa.appendChild($('<div class="qt"><b>'+esc(x.tg)+'</b>은(는) 어디에 들어갈까?</div>'));
  var tl=$('<div class="tline"></div>');for(var g=0;g<=x.ev.length;g++){(function(g){var b=$('<button class="tgap">＋ 여기</button>');b.onclick=function(){if(L.state!=="ask")return;tl.querySelectorAll(".tgap").forEach(function(z){z.classList.remove("sel");z.textContent="＋ 여기";});b.classList.add("sel");b.textContent=x.tg;L.sel=g;chk.disabled=false;};tl.appendChild(b);})(g);if(g<x.ev.length)tl.appendChild($('<div class="tev">'+esc(x.ev[g])+'</div>'));}
  qa.appendChild(tl);qa.appendChild($('<div class="hint">위가 먼저, 아래가 나중이야</div>'));}
 else if(x.t==="bogi"){if(x.img)qa.appendChild($('<div class="qimg"><img src="'+x.img+'" alt="문제 그림"></div>'));if(x.p)qa.appendChild($('<div class="srcbox">'+esc(x.p).replace(/\n/g,"<br>")+'</div>'));if(x.dg&&typeof dgHTML==="function")qa.appendChild($('<div class="qdgw">'+dgHTML(x.dg)+'</div>'));if(x._hd)qa.appendChild($(heatDia(x._hd)));if(x.svg&&typeof is2Graph==="function")qa.appendChild($('<div class="qsvgw">'+is2Graph(x.svg)+'</div>'));if(x.map)qa.appendChild($('<div class="kmw">'+kmapSVG(x.map)+'</div>'));if(x.tb)qa.appendChild($(tbHTML(x.tb)));
  qa.appendChild($('<div class="qt">'+esc(x.q)+(/골라/.test(x.q)?'':' <span class="small">· 옳은 것을 모두 골라</span>')+'</div>'));L.bsel={};L.bnone=0;
  var bx=$('<div class="bogi"></div>');x.st.forEach(function(t,k){var b=$('<button class="bgi"><b>'+BG[k]+'.</b> '+esc(t)+'</button>');b.onclick=function(){if(L.state!=="ask")return;if(L.bsel[k])delete L.bsel[k];else L.bsel[k]=1;b.classList.toggle("sel",!!L.bsel[k]);L.bnone=0;var bn0=document.querySelector(".bgi.bnone");if(bn0)bn0.classList.remove("sel");chk.disabled=!Object.keys(L.bsel).length;};bx.appendChild(b);});var bn=$('<button class="bgi bnone">옳은 것 없음</button>');bn.onclick=function(){if(L.state!=="ask")return;L.bnone=!L.bnone;L.bsel={};document.querySelectorAll(".bgi").forEach(function(e){e.classList.remove("sel");});bn.classList.toggle("sel",!!L.bnone);chk.disabled=!L.bnone;};bx.appendChild(bn);qa.appendChild(bx);}
 else if(x.t==="calc"){if(x.p)qa.appendChild($('<div class="srcbox">'+esc(x.p)+'</div>'));if(x.tb)qa.appendChild($(tbHTML(x.tb)));qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));if(x._calc&&x._calc.k==="heatbud")qa.appendChild($(heatDia(x._calc)));
  var row=$('<div class="calcrow"></div>');var inp=$('<input class="inp" inputmode="'+(x.a<0?"text":"decimal")+'" placeholder="'+(x.a<0?"숫자 입력 (음수면 − 붙이기)":"숫자만 입력")+'" autocomplete="off">');row.appendChild(inp);if(x.un)row.appendChild($('<span class="cun">'+esc(x.un)+'</span>'));qa.appendChild(row);
  qa.appendChild($('<div class="hint">쉼표는 넣어도 되고 안 넣어도 돼</div>'));inp.addEventListener("input",function(){chk.disabled=!inp.value.trim();});
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"&&inp.value.trim()){e.preventDefault();check();}});L.inp=inp;setTimeout(function(){try{inp.focus();}catch(e){}},200);}
 else if(x.t==="build"){buildQ(x,qa,chk);}
 else if(x.t==="drag"){dragQ(x,qa,chk);}
 else if(x.t==="sort"){qa.appendChild($('<div class="qt">'+esc(x.q)+' <span class="small">· 하나씩 어디에 속하는지 골라</span></div>'));L.ssel=x.it.map(function(){return -1;});L.sord=shuf(x.it.map(function(_,k){return k;}));
  var sw=$('<div class="srt"></div>');L.sord.forEach(function(k){var r=$('<div class="srow"><div class="stx">'+esc(x.it[k])+'</div><div class="sbt"></div></div>');r.dataset.k=k;
   x.cat.forEach(function(c,ci){var b=$('<button class="scat">'+esc(c)+'</button>');b.onclick=function(){if(L.state!=="ask")return;L.ssel[k]=ci;r.querySelectorAll(".scat").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");chk.disabled=L.ssel.indexOf(-1)>=0;};r.querySelector(".sbt").appendChild(b);});sw.appendChild(r);});qa.appendChild(sw);}
 else if(x.t==="order"){qa.appendChild($('<div class="qt">'+esc(x.q)+' <span class="small">· '+(x.oh||'먼저 일어난 것부터 탭!')+'</span></div>'));
  var idx=x.it.map(function(_,k){return k;}),b=shuf(idx),tries=0;while(b.join()===idx.join()&&tries++<5)b=shuf(idx);
  L.bank=b;L.placed=[];qa.appendChild($('<div class="lbl">내 배열 (탭하면 빠짐)</div>'));L.az=$('<div class="zone"></div>');qa.appendChild(L.az);
  qa.appendChild($('<div class="lbl">카드</div>'));L.bz=$('<div class="zone bank"></div>');qa.appendChild(L.bz);drawOrder();}}
function drawOrder(){var x=L.q[L.i];L.az.innerHTML="";L.bz.innerHTML="";
 if(!L.placed.length)L.az.appendChild($('<div class="empty">여기에 순서대로 쌓여</div>'));
 L.placed.forEach(function(k,p){var c=$('<button class="chip"><b>'+(p+1)+'</b>'+esc(x.it[k])+'</button>');c.onclick=function(){if(L.state!=="ask")return;L.placed.splice(p,1);L.bank.push(k);drawOrder();};L.az.appendChild(c);});
 L.bank.forEach(function(k,p){var c=$('<button class="chip">'+esc(x.it[k])+'</button>');c.onclick=function(){if(L.state!=="ask")return;L.bank.splice(p,1);L.placed.push(k);drawOrder();};L.bz.appendChild(c);});
 if(!L.bank.length)L.bz.appendChild($('<div class="empty">다 넣었어! 확인 눌러</div>'));
 document.getElementById("chk").disabled=L.bank.length>0;}
function check(){if(L.state!=="ask")return;var x=L.q[L.i],ok=false,ans="";
 if(x.t==="fill"||x.t==="type"){ok=[x.a].concat(x.alt||[]).map(norm).indexOf(norm(L.inp.value))>=0;ans=x.a;L.inp.blur();}
 else if(x.t==="mcq"){if(L.sel===null)return;if(x.pick){if(x.o[L.sel]===PICK_ETC){var nv=L.pkin?L.pkin.value.trim().slice(0,30):"";if(!nv)return;x.o=x.o.slice();x.o[L.sel]=nv;if(L.pkin)L.pkin.blur();}x.a=L.sel;S.flowNm=S.flowNm||{};S.flowNm[x.flw]=x.o[L.sel];S.flowAt=Date.now();save();x.e="좋아! 이 흐름을 앞으로 '"+x.o[L.sel]+"'(이)라고 부를게.\n개념학습에서 이 이름으로 다시 만날 거야. (학습 탭 '🧭 흐름 이름 바꾸기'에서 언제든 바꿀 수 있어)";}ok=x.pick?true:L.sel===x.a;ans=x.o[x.a];}
 else if(x.t==="cloze"){if(L.sel===null)return;ok=L.sel===x.a;ans=x.a;}
 if((x.t==="mcq"||x.t==="cloze")&&!ok&&!L.exam&&((x.t==="mcq"&&(/때문에/.test(x.q)||x.g)&&(unitOf(x.u)||{}).ov)||(x.cg&&cdC(x.u)))){var sb=document.querySelector(x.t==="cloze"?".cchip2.sel":".opt.sel");if(sb){sb.classList.remove("sel");sb.classList.add("gone");sb.disabled=true;var bl=document.getElementById("blank");if(bl&&x.t==="cloze"){bl.textContent="　　　";bl.classList.remove("filled");}}play("wrong");L.sel=null;L.retry[x.id]=1;var ck=document.getElementById("chk");if(ck)ck.disabled=true;toast("그렇게 되진 않았어. 남은 것 중에서 다시 골라 봐");return;}
 else if(x.t==="ox"){if(L.sel===null)return;ok=L.sel===x.a;ans=x.a?"⭕":"❌";}
 else if(x.t==="match"){if(L.mdone<x.pairs.length)return;ok=L.mm===0;ans=x.pairs.map(function(p){return esc(p[0])+" ↔ "+esc(p[1]);}).join("<br>");}
 else if(x.t==="cloze"){if(L.sel===null)return;ok=L.sel===x.a;ans=x.a;}
 else if(x.t==="slot"){if(!L.slv||L.slv.some(function(v){return v==null;}))return;ok=L.slv.every(function(v,k){return v===L.sans[k];});document.querySelectorAll(".slb").forEach(function(b,k){b.classList.remove("act");b.classList.add(L.slv[k]===L.sans[k]?"ok":"ng");if(L.slv[k]!==L.sans[k])b.textContent=L.slv[k]+" → "+L.sans[k];});document.querySelectorAll(".slcs .cchip2").forEach(function(c){c.disabled=true;});ans=ok?L.sans.join(" · "):x.kind==="sent"?L.sans.join(" · "):"표·지도 안 빨간 칸의 → 뒤";}
 else if(x.t==="spot"){if(L.sel===null)return;var al=(x.alt||[]).filter(function(a){return a[0]===L.sel;})[0];ok=L.sel===x.w||!!al;var tks=document.querySelectorAll(".stok");tks[al?L.sel:x.w].classList.add("ok");if(!ok)tks[L.sel].classList.add("ng");
  /* 2.12.1.t7: 복수 정답이면 고른 쪽 기준으로 고친 문장·해설을 보여 줌 */
  function fixd(k,w){return x.tk.map(function(t,j){return j===k?w:t;}).join(" ");}
  if(al){ans=esc(x.tk[al[0]])+" → <b>"+esc(al[1])+"</b><br><span class=\"small\">(네가 고친 곳도 정답!)</span>";L.exOv={x:x,t:"✅ 네가 고친 문장: "+fixd(al[0],al[1])+"\n\n다른 정답: '"+x.tk[x.w]+"' → '"+x.fix+"'\n= "+fixd(x.w,x.fix)};}
  else{ans=esc(x.tk[x.w])+" → <b>"+esc(x.fix)+"</b>"+(x.alt||[]).map(function(a){return "<br>또는 "+esc(x.tk[a[0]])+" → <b>"+esc(a[1])+"</b>";}).join("");
   if((x.alt||[]).length)L.exOv={x:x,t:"옳은 문장: "+fixd(x.w,x.fix)+(x.alt||[]).map(function(a){return "\n또는 '"+x.tk[a[0]]+"' → '"+a[1]+"'로 고쳐도 맞아: "+fixd(a[0],a[1]);}).join("")+(x.e0?"\n\n"+x.e0:"")};}}
 else if(x.t==="tl"){if(L.sel===null)return;ok=L.sel===x.pos;var ev=x.ev.slice();ev.splice(x.pos,0,"<b>"+esc(x.tg)+"</b>");ans=ev.map(function(e,k){return (k+1)+". "+(e.indexOf("<b>")===0?e:esc(e));}).join("<br>");}
 else if(x.t==="bogi"){var ks=Object.keys(L.bsel).map(Number).sort();if(!ks.length&&!L.bnone)return;ok=L.bnone?!x.a.length:ks.join()===x.a.slice().sort().join();
  document.querySelectorAll(".bgi:not(.bnone)").forEach(function(b,k){var c=x.a.indexOf(k)>=0;b.classList.add(c?"ok":(L.bsel[k]?"ng":"no"));});var bnb=document.querySelector(".bgi.bnone");if(bnb)bnb.classList.add(!x.a.length?"ok":(L.bnone?"ng":"no"));ans=x.a.length?x.a.slice().sort().map(function(k){return BG[k];}).join(", "):"옳은 것 없음";}
 else if(x.t==="calc"){var v=parseNum(L.inp.value);ok=!isNaN(v)&&Math.abs(v-x.a)<=(x.tol||1e-9);ans=fmtNum(x.a)+(x.un||"");L.inp.blur();}
 else if(x.t==="learn"){nextLearn();return;}
 else if(x.t==="build"){if(!L.bp.length)return;ok=L.bp.map(function(k){return L.btk[k];}).join("|")===x.a.join("|")||(x.alt||[]).some(function(a){return L.bp.map(function(k){return L.btk[k];}).join("|")===a.join("|");});ans=x.a.join(" ");document.querySelectorAll(".bline .chip").forEach(function(c){c.classList.add(ok?"ok":"ng");});}
 else if(x.t==="drag"){if(L.dpos.indexOf(-1)>=0)return;ok=L.dpos.every(function(c,k){return c===x.c[k];});document.querySelectorAll(".dbin .dchip").forEach(function(c){var k=+c.dataset.k;c.classList.add(L.dpos[k]===x.c[k]?"ok":"ng");});
  ans=x.cat.map(function(c,ci){return "<b>"+esc(c)+"</b>: "+x.it.filter(function(_,k){return x.c[k]===ci;}).map(esc).join(", ");}).join("<br>");}
 else if(x.t==="sort"){if(L.ssel.indexOf(-1)>=0)return;ok=L.ssel.every(function(c,k){return c===x.c[k];});
  document.querySelectorAll(".srow").forEach(function(r){var k=+r.dataset.k;r.classList.add(L.ssel[k]===x.c[k]?"ok":"ng");});
  ans=x.cat.map(function(c,ci){return "<b>"+esc(c)+"</b>: "+x.it.filter(function(_,k){return x.c[k]===ci;}).map(esc).join(", ");}).join("<br>");}
 else if(x.t==="order"){if(L.bank.length)return;ok=L.placed.every(function(k,p){return k===p;});
  L.az.querySelectorAll(".chip").forEach(function(c,p){c.classList.add(L.placed[p]===p?"ok":"ng");});
  ans=x.it.map(function(s,k){return (k+1)+". "+esc(s);}).join("<br>");}
 if(L.exam){examAnswer(x,ok,ans,x.t==="order"||x.t==="match"||x.t==="spot"||x.t==="tl"||x.t==="sort"||x.t==="drag");return;}
 L.state="fb";L.undo=null;L.log=L.log||[];L.log.push([x.id,ok?1:0]);
 (function(){var pc=progCells(),g=document.querySelector(".lhead .pcells");if(!pc||!g)return;var b=g.querySelectorAll(".pc")[pc.cur];if(!b)return;var st=pc.c[pc.cur];b.className="pc"+(st?" c-"+st:"")+" c-now c-hit";})();
 finMood(ok);(function(){var sb=document.querySelector(".opt.sel,.cchip2.sel");if(!sb)return;sb.classList.add(ok?"hit":"miss");if(ok)fxSpark(sb);if(ok&&fxLv()===0&&(L.hitN=(L.hitN||0)+1)<=5)sb.classList.add("shine");})();if(UNIT_OF[x.u]==="hk"&&!L.exam)setTimeout(function(){hkGlossify(document.querySelector(".qa"),x,true);},0);var r=rec(x.id);r.seen++;CVV++;
 if(ok){play("correct");L.combo++;L.maxc=Math.max(L.maxc||0,L.combo);comboTag();if(!L.exam&&!L.retry[x.id]&&fxLv()<2)xpFloat(2);if(!L.exam){S.combo=L.combo;if(L.combo>(st().bestCombo||0))st().bestCombo=L.combo;comboPop(L.combo);}evt("correct");if(["type","spot","tl","bogi","calc","sort","drag","build"].indexOf(x.t)>=0||x.src)evt("newtype");if(!L.retry[x.id]){L.xp+=2;r.b=Math.min(5,r.b+1);if(r.w>0){r.fx=(r.fx||0)+1;if(r.fx===2)evAdd("fix");};}else{r.b=Math.max(r.b,1);}r.due=dayNum(today())+IV[r.b];L.done++;}
 else{L.undo={x:x,w:r.w,b:r.b,fx:r.fx,due:r.due,h:S.hearts,hts:S.hts,cb:L.combo,scb:S.combo,pushed:!L.jump&&(!L.exam||!L.retry[x.id]),prv:L.retry[x.id],jp:!!L.jump};play("wrong");L.combo=0;comboTag();if(!L.exam)S.combo=0;r.w++;r.b=0;r.fx=0;r.due=dayNum(today());if(!L.practice&&!infOn()){if(S.hearts===5)S.hts=Date.now();S.hearts=Math.max(0,S.hearts-1);}fxHeart();
  if(L.jump){L.jump.lives--;L.done++;}else if(L.exam){if(!L.retry[x.id]){L.retry[x.id]=1;L.q.push(x);}else{L.done++;}}else{/* 2.15.1 맞힐 때까지 계속 뒤로(희성) */L.retry[x.id]=(L.retry[x.id]||0)+1;L.q.push(x);}}
 save();
 var ft=document.getElementById("ft");ft.className="foot "+(ok?"okf":"ngf");
 var multi=x.t==="order"||x.t==="match"||x.t==="spot"||x.t==="tl"||x.t==="sort"||x.t==="drag";var msg=ok?'<div class="fb ok"><span class="stp" aria-hidden="true">✓</span>'+(x.pick?'이름 붙였어!':x.t==="learn"?'알겠어!':'정답! 🔥')+'</div>':'<div class="fb ng"><span class="stp" aria-hidden="true">✕</span>'+(x.t==="match"?"오답! 짝을 "+L.mm+"번 틀렸어":"오답! 정답: "+(multi?"":esc(ans)))+'</div>'+(multi?'<div class="fe">'+ans+'</div>':'');
 var hs=document.querySelector(".hearts");if(hs&&L.jump)hs.innerHTML=jumpLives();else if(hs&&!L.practice)hs.innerHTML=(infOn()?icon("infinity","ti"):icon("heart","ti")+heartLabel());
 (document.querySelector(".prog i")||{style:{}}).style.width=Math.round(L.done/L.total*100)+"%";
 var out=L.jump?L.jump.lives<0:(!L.practice&&!infOn()&&S.hearts<=0);
 var memo=!ok&&!S.memoOff&&!L.exam&&!x.gen?'<input class="inp memo" id="memo" maxlength="60" placeholder="✏️ 왜 틀렸는지 한 줄 메모 (선택)" value="'+esc((S.memo||{})[x.id]||"")+'">':'';
 ft.innerHTML='<div class="in"><div class="repw rtop">'+(L.exam||L.jump?'':'<button class="rep" id="cxb2">📌 범위 밖 개념</button>')+'<button class="rep" id="rep">🚩 문제 신고</button></div>'+msg+(explain(x)?'<div class="fe fex">💡 '+esc(explain(x))+'</div>':'')+(edOK(x)?'<button class="rep edb" id="edb">🔍 자세한 해설 보기</button>':'')+memo+'<button class="btn '+(ok?((x.pick||x.t==="learn")?"":"ok"):"")+'" id="nx">'+(out?(L.jump?"건너뛰기 실패…":"하트 소진…"):nxLbl())+'</button></div>';
 document.getElementById("rep").onclick=function(){reportSheet(x);};var eb=document.getElementById("edb");if(eb)eb.onclick=function(){edSheet(x);};feBig(ft,x);var cb2=document.getElementById("cxb2");if(cb2)cb2.onclick=function(){cxSheet(x);};if(x.t==="type"){var bk=document.getElementById("blank");if(bk){bk.textContent=x.a;bk.classList.add("filled");}}
 var mi=document.getElementById("memo");if(mi){var sv=function(){var v=mi.value.trim();if(!S.memo)S.memo={};if(v)S.memo[x.id]=v;else delete S.memo[x.id];save();};mi.onchange=sv;mi.onblur=sv;mi.onkeydown=function(e){if(e.key==="Enter"){mi.blur();}};}
 document.getElementById("nx").onclick=function(){if(mi){var v=mi.value.trim();if(!S.memo)S.memo={};if(v)S.memo[x.id]=v;else delete S.memo[x.id];save();}if(out&&!L.repd){if(L.jump)jumpEnd(false);else fail();return;}L.repd=0;L.i++;if(L.i>=L.q.length)finish();else render();};}
function streakUp(){var t=today();if(S.last===t)return false;var y=S.last?dayNum(t)-dayNum(S.last):99;S.streak=(y===1)?S.streak+1:1;S.last=t;return true;}
function finish(){if(L&&L.key&&!L.exam)rsmClear();if(L&&L.jump){jumpEnd(true);return;}var perfect=Object.keys(L.retry).length===0;var gain=L.xp+10+(perfect?5:0)+(L.ntype==="trophy"?15:0);if(dblOn())gain*=2;L.dbl=dblOn();
 if(L.node!==undefined){if(!S.path)S.path={};S.path[L.key]=Math.max(pathDone(L.key),L.node+1);markLast(L.key,L.node);advSkip(L.key);if(L.ntype==="trophy"&&!isAdv(L.key)&&buildPath(L.key+"+").length)setTimeout(function(){toast("🔥 심화 단계가 열렸어!");},900);if(L.ntype==="trophy"&&isAdv(L.key)&&!isX(L.key)&&buildPath(baseId(L.key)+"!").length)setTimeout(function(){toast("💀 극난도 단계가 열렸어!");},900);}
 var gemGain=5+(perfect?5:0)+(L.ntype==="trophy"?20:0);S.gems=(S.gems||0)+gemGain;var dr=dropAdd();
 weekRoll();S.xp+=gain;S.wk.xp+=gain;addCX(gain);if(S.daily.d!==today())S.daily={d:today(),xp:0};var dx0=S.daily.xp;S.daily.xp+=gain;var up=streakUp();if(L.practice)S.hearts=Math.min(5,S.hearts+1);save();
 play("complete");syncUp();
 var s0=st();s0.lessons=(s0.lessons||0)+1;if(L.key&&isAdv(String(L.key))&&!isCg(String(L.key)))s0.adv=(s0.adv||0)+1;if(perfect)s0.perfects=(s0.perfects||0)+1;if(L.uid==="wrong"||L.uid==="due"||String(L.uid).indexOf("wnote")===0||L.ntype==="review"){s0.reviews=(s0.reviews||0)+1;evt("review");}
 evt("lesson");evAdd("ls");if(perfect){evt("perfect");evAdd("pf");}if(kst()==="2026-12-25")evAdd("xmas");evt("xp",gain);checkBadges();
 var shareT={title:perfect?"올킬! 💯":"레슨 완료!",lines:["⭐ +"+gain+" XP","🔥 "+S.streak+"일 연속"],mood:perfect?"cheer":"happy"};
 var acc=Math.round(L.total/(L.total+Object.keys(L.retry).length)*100);
 /* 2.16.1.t3 결과 화면: XP 올라가기 · 오늘 목표 막대 · 이번 레슨으로 오른 퀘스트 · 다음 레슨 바로 */
 var gx=goalXP(),g0=Math.min(100,Math.round(dx0/gx*100)),g1=Math.min(100,Math.round(S.daily.xp/gx*100)),gHit=dx0<gx&&S.daily.xp>=gx;
 var sec=L.t0?Math.round((Date.now()-L.t0)/1000):0,dq=quests(),q0=L.dq0&&L.dq0.d===dq.d?L.dq0:{p:{},done:{}};
 var qH=dq.q.map(function(id){var q=qdef(id);if(!q)return "";var a=Math.min(q.n,q0.p[id]||0),b=Math.min(q.n,dq.p[id]||0),nw=dq.done[id]&&!q0.done[id];
  return '<div class="rqr'+(dq.done[id]?" ok":"")+(nw?" nw":"")+'"><span class="rqt">'+(dq.done[id]?"✅ ":"")+esc(q.t)+'</span><span class="rqb"><i data-w="'+Math.round(b/q.n*100)+'" style="width:'+Math.round(a/q.n*100)+'%"></i></span><span class="rqn">'+(nw?'<b>완료! 🎁</b>':b+"/"+q.n)+'</span></div>';}).join("");
 var lg=L.log||[],seen={},ord=[];lg.forEach(function(a){if(!(a[0] in seen)){seen[a[0]]={f:a[1],e:a[1]};ord.push(a[0]);}else seen[a[0]].e=a[1];});
 var chH=ord.length>1?'<div class="rchips" aria-label="문제별 결과">'+ord.slice(0,40).map(function(id){var v=seen[id],di=' data-q="'+esc(String(id))+'"';return v.f?'<button class="rc ok"'+di+' aria-label="한 번에 맞힘 · 문제 다시 보기">✓</button>':v.e?'<button class="rc fx"'+di+' aria-label="다시 풀어 맞힘 · 문제 다시 보기">↻</button>':'<button class="rc ng"'+di+' aria-label="틀림 · 문제 다시 보기">✕</button>';}).join("")+'</div><div class="rchint">칸을 누르면 그 문제를 다시 볼 수 있어</div>':'';
 var qmap={};L.q.forEach(function(q){if(q&&q.id!=null&&!qmap[q.id])qmap[q.id]=q;});
 var near=S.daily.xp<gx&&gx-S.daily.xp<=15?'<div class="rnear">'+(gx-S.daily.xp)+' XP만 더 하면 오늘 목표 달성!</div>':'';
 var fm=fxMin(),restOK=S.restDay!==today()&&fm>=((function(){var i=ddayInfo();return i&&!i.over&&i.d<=7;})()?60:30);
 var isPath=L.node!==undefined&&!L.exam,canNext=isPath&&(!S.tut||tutDone("after1")),nx=canNext?nextUp():null,again=!isPath&&!L.exam&&L.uid&&/^(due|wrong|all|new|ty:)/.test(String(L.uid))?L.uid:null;
 if(again&&!poolOf(again).length)again=null;
 var h='<div class="lesson rsl"><div class="done"><div class="rhd">'+rfFin(perfect)+'<div class="rht"><h2>'+(perfect?"올킬! 완벽해 🏆":"레슨 완료! 🎉")+'</h2><div class="bubble solo" id="rpr">'+praiseHTML(perfect)+'</div></div></div>'+
 '<div class="rxrow"><div class="rxp"><span class="rxn" id="rxn">+0</span><span class="rxl">XP</span>'+(L.dbl?'<span class="rxd">⚡2배</span>':'')+'</div><div class="rxc">'+chH+'</div></div>'+'<div class="rst"><div><b>'+acc+'%</b><small>정확도</small></div><div><b>'+(sec&&sec<3600?fmtT(sec*1000):"–")+'</b><small>걸린 시간</small></div><div><b>🔥'+(L.maxc||0)+'</b><small>최고 콤보</small></div><div><b>💎+'+gemGain+'</b><small>보석</small></div></div>'+
 '<div class="rbox"><div class="rgl"><span>🎯 오늘의 목표</span><b id="rgv">'+dx0+' / '+gx+' XP</b></div><div class="rgb'+(g1>=100?" full":"")+'"><i id="rgi" style="width:'+g0+'%"></i></div><div class="rgd" id="rgd" style="display:none">오늘 목표 달성! 🎉</div>'+near+dropRow(dr)+
 (qH?'<div class="rgl rql"><span>📋 일일 퀘스트</span></div>'+qH:'')+'</div>'+
 '<div class="weekbox rwk"><span class="small">이번 주 <b>'+S.wk.xp+' XP</b></span> <span id="rk" class="small">'+(online()?"친구 순위 확인 중…":"")+'</span></div>'+
 (up&&S.streak>1?'<p class="small" style="margin-top:6px">🔥 '+S.streak+'일 연속 학습!</p>':'')+(L.practice?'<p class="small">오답 복습 보너스: ❤️ +1</p>':'')+'</div><div class="foot"><div class="in">'+
 (nx?'<button class="btn rnext" id="nxl"><span>'+(nx.done?"섞어서 복습 ▶":"다음 레슨 ▶")+'</span><small>'+esc(nx.done?"단원을 다 끝냈어!":nextLbl(nx))+'</small></button><button class="btn ghost" id="hm">지도로</button>':
  again?'<button class="btn rnext" id="nxl"><span>한 판 더 ▶</span><small>같은 방식으로 10문제 더</small></button><button class="btn ghost" id="hm">그만할래</button>':'<button class="btn" id="hm">계속</button>')+
 '<button class="linkbtn" id="shr">📸 결과 자랑하기</button>'+(restOK?'<button class="rrest" id="rrs">☕ '+Math.floor(fm)+'분째 공부 중이야. 잠깐 쉬었다 할래?</button>':'')+'</div></div></div>';
 app.innerHTML="";app.appendChild($(h));setTimeout(function(){dropAnim(dr);},1100);if(dr.b){var dpw=function(k){if(k>150)return;if(document.querySelector(".sheet")){setTimeout(function(){dpw(k+1);},800);return;}dropPick();};setTimeout(function(){dpw(0);},1100+Math.min(dr.n,30)*120+900);}praiseType();var go=function(f){return up?function(){streakScreen(Math.max(0,S.streak-1),f);}:f;};
 document.getElementById("hm").onclick=go(home);var nb=document.getElementById("nxl");if(nb)nb.onclick=go(nx?playNext:function(){start(again);});
 document.getElementById("shr").onclick=function(){shareT.lines.splice(1,0,"🎯 정확도 "+acc+"%");shareCard(shareT);};
 document.querySelectorAll(".rchips .rc").forEach(function(b){b.onclick=function(ev){ev.stopPropagation();var q=qmap[b.getAttribute("data-q")];if(q)rcSheet(q);};});
 var rb=document.getElementById("rrs");if(rb)rb.onclick=function(){S.restDay=today();save();FXT.t0=Date.now();TAB="home";home();toast("눈 좀 쉬고 와! 홈의 '이어서 학습하기'로 바로 이어서 할 수 있어");};
 if(isPath)JUSTDONE={k:L.key,i:L.node};
 var full=S.rsDay!==today();S.rsDay=today();rsAnim(gain,g1,S.daily.xp,gx,gHit,full&&fxLv()<2);
 L=null;markStudy();askNotifOnce();
 if(!loggedIn()&&hasServer())setTimeout(loginPrompt,full?4200:2200);
 if(online())pushXP().then(friendsLoad).then(function(rows){var el=document.getElementById("rk");if(!el||!rows)return;
  var rk=rows.filter(function(r){return r.status==="me"||r.status==="friend";}).sort(function(a,b){return b.xp-a.xp;});
  if(rk.length<=1){el.innerHTML="리그 탭에서 친구를 추가해 봐 👥";return;}
  var i=rk.findIndex(function(r){return r.status==="me";});
  el.innerHTML='친구 중 <b>'+(i+1)+'위</b> / '+rk.length+'명'+(i>0?' · '+esc(rk[i-1].name)+'까지 '+(rk[i-1].xp-rk[i].xp+1)+' XP':' 👑');}).catch(function(){var el=document.getElementById("rk");if(el)el.textContent="서버 연결 실패 (기록은 저장됨)";});}
/* 2.16.1.t4 결과 화면 문제 칸 누르면 그 문제·정답·해설 다시 보기 */
function rcSheet(x){var a=x.t==="mcq"&&x.o?x.o[x.a]:x.t==="ox"?(x.a?"⭕ 맞는 문장":"❌ 틀린 문장"):(typeof x.a==="string"||typeof x.a==="number")?String(x.a):"";
 var sh=$('<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct" style="margin-bottom:8px">📝 문제 다시 보기</div><div class="rcq">'+esc(String(x.q||"").replace(/___/g,"＿＿"))+'</div>'+(a?'<div class="rca"><b>정답</b> '+esc(a)+'</div>':'')+'<div class="febody">💡 '+esc(explain(x)||"")+'</div><button class="btn" style="margin-top:14px">닫기</button></div></div>');
 document.body.appendChild(sh);var cl=function(){sh.remove();};sh.querySelector(".shx").onclick=cl;sh.querySelector(".btn").onclick=cl;sh.onclick=function(e){if(e.target===sh)cl();};}
function rsAnim(gain,g1,dx,gx,hit,full){var t0=performance.now(),D=full?900:400,G=full?250:120,done=false,ins=document.querySelector(".rsl .foot .in");
 if(ins){ins.style.opacity="0";ins.style.transition="opacity .2s";}
 function fin(){if(done)return;done=true;var e=document.getElementById("rxn");if(e){e.textContent="+"+gain;e.classList.add("bump");}
  var i=document.getElementById("rgi"),v=document.getElementById("rgv");if(i){i.style.width=g1+"%";if(v)v.textContent=dx+" / "+gx+" XP";}
  setTimeout(function(){document.querySelectorAll(".rqr i[data-w]").forEach(function(q,k){setTimeout(function(){q.style.width=q.getAttribute("data-w")+"%";},k*120);});},G);
  if(hit)setTimeout(function(){var d=document.getElementById("rgd");if(d){d.style.display="";play("yay");}},G+600);
  setTimeout(function(){if(ins)ins.style.opacity="1";},G*2+(full?300:100));}
 function stp(t){var e=document.getElementById("rxn");if(!e||done)return;var k=Math.min(1,(t-t0)/D);e.textContent="+"+Math.round(gain*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(stp);else setTimeout(fin,G);}requestAnimationFrame(stp);
 var dn=document.querySelector(".rsl .done");if(dn)dn.addEventListener("click",function(){fin();},{once:true});}
/* 2.16.1.t3 정답 때 '+2 XP'가 확인 버튼 쪽에서 떠오름 */
function xpFloat(n){var f=document.querySelector(".opt.sel,.cchip2.sel")||document.querySelector(".lhead .prog");var e=$('<div class="xpfl">+'+n+' XP</div>');document.body.appendChild(e);
 var r=f?f.getBoundingClientRect():{top:120,bottom:120};e.style.top=Math.max(60,Math.min(innerHeight-260,(f&&f.classList.contains("prog")?r.bottom+6:r.top-6)))+"px";setTimeout(function(){e.remove();},1000);}
function fail(){var h='<div class="lesson"><div class="done"><img class="mascot" src="img/finny_sad.png" alt="피니"><h2>하트를 다 썼어 💔</h2><div class="bubble solo">'+pick(FIN.fail)+'</div><p class="small">틀린 문제는 오답 복습에 들어갔어.<br>오답 복습은 하트 없이 풀 수 있고, 끝내면 ❤️+1!</p></div><div class="foot"><div class="in"><button class="btn" id="buy">💎 300으로 하트 가득 충전 (보유 '+S.gems+')</button><button class="btn blue" id="pr" style="margin-top:10px">오답 복습 하러 가기</button><button class="btn ghost" id="hm">홈으로</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));var lastL=L;L=null;document.getElementById("pr").onclick=function(){start("wrong");};var bb=document.getElementById("buy");if(S.gems<300)bb.disabled=true;bb.onclick=function(){S.gems-=300;S.hearts=5;S.hts=Date.now();save();syncUp();play("correct");toast("💖 하트 가득! 이어서 하자");if(lastL){L=lastL;L.i++;if(L.i>=L.q.length)finish();else render();}else home();};document.getElementById("hm").onclick=home;}
function quit(){if(!L)return;if(L.done===0){home();return;}if(document.querySelector(".qsheet"))return;
 var sh=$('<div class="sheet qsheet"><div class="sh-in" style="align-items:center;text-align:center"><img src="img/finny_sad.png" alt="" style="width:110px;height:110px;object-fit:contain"><div class="qt" style="margin:0">정말 '+(L.exam&&L.exam.duel?'대결을':L.exam?'실전 모드를':'레슨을')+' 그만둘까?</div><div class="small">'+(L.exam&&L.exam.duel?'지금 나가면 지금까지 맞힌 개수로 제출돼. 안 푼 문제는 틀린 걸로 쳐.':(!L.exam&&!L.practice&&!L.jump&&L.key?'지금 나가도 다음에 이 레슨을 열면 이어서 할 수 있어.':'지금 나가면 이 '+(L.exam?'실전 모드는 채점 안 되고':'레슨은 완료로 안 쳐지고')+' 처음부터 다시 해야 돼.'))+'</div><button class="btn" id="qk" style="width:100%">계속하기</button><button class="btn ghost" id="qq" style="width:100%;margin-top:0">그만두기</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#qk").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};sh.querySelector("#qq").onclick=function(){sh.remove();if(L&&L.exam&&L.exam.duel){examFinish();return;}home();};}
/* ===== 2.0 ===== */
function fmtDay(d){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function applyFreeze(){if(!S.last||!S.streak)return;var gap=dayNum(today())-dayNum(S.last);if(gap<2)return;var miss=gap-1;
 if((S.freeze||0)>=miss){S.freeze-=miss;var y=new Date();y.setDate(y.getDate()-1);S.last=fmtDay(y);syncUp();setTimeout(function(){toast("🧊 프리즈 "+miss+"개로 "+S.streak+"일 연속을 지켰어!");},500);}}
function streakSheet(){var on=S.last===today();
 var h='<div class="sheet"><div class="sh-in" style="text-align:center"><div class="pop">'+icon("flame","big"+(on?"":" off"))+'</div><div class="nct" style="color:#ea580c">'+S.streak+'일 연속 학습</div><div class="small">'+(on?"오늘 불꽃 켜짐 🔥":"오늘 레슨 하나 하면 불꽃이 켜져")+'</div>'+
 '<div class="fzrow">'+[0,1].map(function(i){return '<span class="fzslot'+(i<S.freeze?" on":"")+'">'+icon("freeze","si")+'</span>';}).join("")+'</div><div class="small">스트릭 프리즈 '+S.freeze+' / 2 · 하루 빠지면 자동으로 1개 사용</div>'+
 (S.freeze<2?'<button class="btn blue" id="fzb" style="margin-top:12px">'+icon("gem","ti")+'100으로 프리즈 사기</button>':'')+'<button class="shx" id="cx" aria-label="닫기">✕</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 var b=sh.querySelector("#fzb");if(b)b.onclick=function(){if(S.gems<100){toast("보석이 부족해 💎");return;}S.gems-=100;S.freeze=Math.min(2,S.freeze+1);save();syncUp();play("correct");toast("🧊 프리즈 장착! ("+S.freeze+"/2)");sh.remove();refresh();};}
/* ---- 푸시 알림: APK=FCM(Store.pushReg), 웹앱=웹 푸시(VAPID, 서비스워커) ---- */
function wpSupported(){return !window.Store&&"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;}
function wpOn(){try{return wpSupported()&&Notification.permission==="granted"&&!!S.wpOn;}catch(e){return false;}}
function wpState(){if(!wpSupported())return /iPhone|iPad/.test(navigator.userAgent)?"아이폰은 홈 화면에 추가한 앱에서만 켤 수 있어 (iOS 16.4 이상)":"이 브라우저는 푸시 알림을 지원하지 않아";if(!loggedIn())return "로그인하면 켤 수 있어";if(Notification.permission==="denied")return "브라우저 설정에서 알림을 허용해 줘";return "친구가 찌르면 앱을 닫아도 바로 알려줘";}
function b64u2buf(b){b=(b+"====".slice(b.length%4||4)).replace(/-/g,"+").replace(/_/g,"/");var r=atob(b),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a;}
function buf2b64u(b){var a=new Uint8Array(b),s="";for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
function wpSubscribe(){return rpc("push_config",{}).then(function(c){if(!c||!c.pub)throw new Error("푸시 알림은 아직 준비 중이야");
  return navigator.serviceWorker.ready.then(function(reg){return reg.pushManager.getSubscription().then(function(sub){return sub||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u2buf(c.pub)});});});})
 .then(function(sub){return rpc("push_register",{p_token:S.acc.token,p_kind:"web",p_endpoint:sub.endpoint,p_p256dh:buf2b64u(sub.getKey("p256dh")),p_auth:buf2b64u(sub.getKey("auth")),p_ua:navigator.userAgent.slice(0,120)});});}
function wpEnable(){if(!wpSupported())return Promise.reject(new Error(wpState()));if(!loggedIn())return Promise.reject(new Error("로그인하면 켤 수 있어"));
 return Notification.requestPermission().then(function(p){if(p!=="granted")throw new Error("알림을 허용해야 켤 수 있어");return wpSubscribe();}).then(function(){S.wpOn=1;save();});}
function wpOff(){S.wpOn=0;save();if(!wpSupported())return Promise.resolve();
 return navigator.serviceWorker.ready.then(function(reg){return reg.pushManager.getSubscription();}).then(function(sub){if(!sub)return;var ep=sub.endpoint;return sub.unsubscribe().then(function(){if(loggedIn())return rpc("push_unregister",{p_token:S.acc.token,p_endpoint:ep});});}).catch(function(){});}
function pushInit(){try{if(!loggedIn())return;
  if(window.Store&&Store.pushReg){if(Date.now()-(S.pushAt||0)>6*36e5){S.pushAt=Date.now();save();Store.pushReg();}return;}
  if(wpOn()&&Date.now()-(S.pushAt||0)>6*36e5){S.pushAt=Date.now();save();wpSubscribe().catch(function(){});}}catch(e){}}
function nativeSync(){try{if(window.Store&&Store.setReminder){Store.setReminder(!!S.remind.on,S.remind.h||21,0);Store.setPoke(loggedIn()&&!S.pokeOff);}}catch(e){}pushInit();}
function askNotifOnce(){if(S.askedNotif)return;S.askedNotif=1;save();try{if(window.Store&&Store.askNotif)Store.askNotif();}catch(e){}}
function markStudy(){if(online())rpc("mark_study",{p_token:S.acc.token}).catch(function(){});}
function pollPokes(){if(!online())return;rpc("poll_pokes",{p_token:S.acc.token}).then(function(r){if(r&&r.length){r.forEach(function(p,k){nfAdd("s","pk"+Date.now()+"_"+k,"👉 "+p.from_name+"님이 너를 찔렀어","같이 공부하자!");});play("correct");toast("👉 "+r[r.length-1].from_name+(r.length>1?" 외 "+(r.length-1)+"명이":"가")+" 너를 찔렀어! 같이 공부하자");}}).catch(function(){});}
function loginPrompt(n){n=n||0;if(L||loggedIn()||S.lpDay===today())return;if(document.querySelector(".sheet")||document.querySelector(".sks")||document.getElementById("spov")){if(n<40)setTimeout(function(){loginPrompt(n+1);},1500);return;}S.lpDay=today();save();
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">잠깐! 기록이 이 폰에만 있어</div>'+
 '<div class="bubble solo" style="text-align:left">가입하면<br>'+icon("gem","ti")+' <b>보석 300개</b> 바로 지급<br>☁️ 기록 서버 백업 (폰 바꿔도 OK)<br>👥 친구 리그 · 🔥 친구 스트릭 · 👉 찌르기</div>'+
 '<button class="btn" id="lgo">30초 만에 가입하기</button><button class="btn ghost" id="lgl">이미 계정 있어 (로그인)</button><button class="linkbtn" id="cx">나중에</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelector("#lgo").onclick=function(){sh.remove();authScreen("signup");};sh.querySelector("#lgl").onclick=function(){sh.remove();authScreen("login");};}
/* 2.12.1.t8 신고한 문제: 이번 레슨에서 넘어가고 오답으로 치지 않음(하트·오답 기록·다시 풀기 되돌림). 같은 버전 동안은 복습·실전 풀에서도 뺌(업데이트로 고쳐지면 다시 나옴) */
function repSkip(x){S.repd=S.repd||{};S.repd[x.id]=APP_VER;SKIDC=null;var u=L&&L.undo;
 if(u&&u.x===x&&L.q[L.i]===x){var r=rec(x.id);r.w=u.w;r.b=u.b;r.fx=u.fx;r.due=u.due;if(!u.jp){S.hearts=u.h;S.hts=u.hts;}L.combo=u.cb;S.combo=u.scb;comboTag();
  if(u.pushed){var k=L.q.lastIndexOf(x);if(k>L.i)L.q.splice(k,1);if(u.prv)L.retry[x.id]=u.prv;else delete L.retry[x.id];L.done++;}else if(u.jp&&L.jump)L.jump.lives++;
  L.undo=null;L.repd=1;save();var hs=document.querySelector(".hearts");if(hs&&L.jump)hs.innerHTML=jumpLives();else if(hs&&!L.practice)hs.innerHTML=(infOn()?icon("infinity","ti"):icon("heart","ti")+heartLabel());
  var pg=document.querySelector(".prog i");if(pg)pg.style.width=Math.round(L.done/Math.max(1,L.total)*100)+"%";
  var ft=document.getElementById("ft");if(ft){ft.className="foot";var fb=ft.querySelector(".fb");if(fb){fb.className="fb";fb.textContent="🚩 신고했어 · 이 문제는 오답으로 안 칠게";}var nx=document.getElementById("nx");if(nx){nx.classList.remove("red");nx.textContent="계속";}}
  toast("신고 고마워! 확인하고 고칠게 🐬");}
 else{save();toast("신고 고마워! 이 문제는 당분간 안 나오게 할게 🐬");}}
var REP_R=["정답이 틀렸어","해설이 이상해","문제가 애매해","오타가 있어","기타"];
function reportSheet(x){var sel=null;
 var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">🚩 문제 신고</div><div class="small" style="margin-bottom:8px">'+esc(String(x.q).slice(0,80))+'</div><div class="chips" id="rr">'+REP_R.map(function(r){return '<button class="cchip2">'+r+'</button>';}).join("")+'</div>'+
 '<textarea class="inp" id="rm" maxlength="140" rows="3" placeholder="뭐가 이상한지 적어 주면 고치기 쉬워 (선택)"></textarea><button class="btn" id="rs" disabled>보내기</button><button class="shx" id="cx" aria-label="취소">✕</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelectorAll("#rr .cchip2").forEach(function(b){b.onclick=function(){sh.querySelectorAll("#rr .cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");sel=b.textContent;sh.querySelector("#rs").disabled=false;};});
 var rbusy=false;sh.querySelector("#rs").onclick=function(){if(rbusy)return;if(!hasServer()){toast("서버 연결이 없어");return;}rbusy=true;this.disabled=true;var rb=this;
  rpc("report_item",{p_token:loggedIn()?S.acc.token:null,p_target:String(x.id).slice(0,80),p_reason:sel,p_msg:(sh.querySelector("#rm").value.trim()+" ‖ "+String(x.q)).slice(0,300),p_ver:APP_VER})
  .then(function(){sh.remove();repSkip(x);}).catch(function(e){rbusy=false;rb.disabled=false;toast(e.message);});};}
function setAvatar(file){var fr=new FileReader();fr.onload=function(){cropSheet(fr.result,function(d){rpc("set_avatar",{p_token:S.acc.token,p_data:d}).then(function(){S.acc.avatar=d;save();toast("프로필 사진 바꿨어 📸");if(TAB==="me")myProfile();else settings();}).catch(function(e){toast(e.message);});});};fr.readAsDataURL(file);}
function setAvatarOld(file){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement("canvas"),n=128;c.width=n;c.height=n;var g=c.getContext("2d"),m=Math.min(im.width,im.height);
  g.fillStyle="#fff";g.fillRect(0,0,n,n);g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,n,n);var q=0.82,d=c.toDataURL("image/jpeg",q);while(d.length>38000&&q>0.3){q-=0.15;d=c.toDataURL("image/jpeg",q);}
  rpc("set_avatar",{p_token:S.acc.token,p_data:d}).then(function(){S.acc.avatar=d;save();toast("프로필 사진 바꿨어 📸");if(TAB==="me")myProfile();else settings();}).catch(function(e){toast(e.message);});};im.onerror=function(){toast("사진을 못 읽었어");};im.src=fr.result;};fr.readAsDataURL(file);}
/* 친구 스트릭 */
function fsView(lb,friends){var box=lb.querySelector("#fsl");if(!box)return;
 /* 2.15.1.t8 친구 스트릭 = 슬롯 5칸(희성: 아래에 친구 목록 늘어놓지 말고 슬롯에 추가) */
 rpc("fs_list",{p_token:S.acc.token}).then(function(rows){rows=rows||[];var used=rows.length;lb.querySelector("#fsn").textContent=used+" / 5";
  var JW=function(n){var c=String(n).charCodeAt(String(n).length-1);return c>=44032&&c<=55203&&(c-44032)%28?"과":"와";};
  var redo=function(){fsView(lb,friends);};
  var h='<div class="fsslots">';
  rows.forEach(function(r,i){var both=r.status==="active"&&r.me_today&&r.other_today,cls=r.status==="active"?(both?" on":""):" wait";
   var sub=r.status==="active"?'<span class="fsn2">'+icon("flame","ti"+(both?"":" off"))+(r.alive?r.cnt:0)+'</span>':r.status==="incoming"?'<span class="fsn2 inv">초대 왔어</span>':'<span class="fsn2 inv">대기 중</span>';
   h+='<button class="fsslot'+cls+'" data-fsk="'+i+'">'+avHTML(r.avatar,r.name)+(r.status==="active"&&!r.other_today?'<i class="fsdot"></i>':'')+'<span class="fsnm">'+esc(r.name)+'</span>'+sub+'</button>';});
  for(var e=used;e<5;e++)h+='<button class="fsslot empty"'+(e===used?' data-fsadd="1"':' disabled')+'><span class="fsplus">＋</span><span class="fsnm">'+(e===used?"친구 추가":"빈 칸")+'</span></button>';
  h+='</div>';if(!rows.length)h+='<div class="small" style="padding:2px 2px 6px">둘 다 하루에 레슨 1개 이상 하면 불꽃이 이어져. ＋를 눌러 친구를 넣어 봐!</div>';
  box.innerHTML=h;
  var sheet=function(inner){var sh=$('<div class="sheet"><div class="sh-in fssh"><button class="shx" aria-label="닫기">✕</button>'+inner+'</div></div>');document.body.appendChild(sh);sh.querySelector(".shx").onclick=function(){sh.remove();};sh.onclick=function(ev){if(ev.target===sh)sh.remove();};return sh;};
  var addB=box.querySelector("[data-fsadd]");if(addB)addB.onclick=function(){var ids={};rows.forEach(function(r){ids[r.other]=1;});var cand=friends.filter(function(f){return !ids[f.player_id];});
   var sh=sheet('<div class="nct">🔥 친구 스트릭에 넣을 친구</div>'+(cand.length?cand.map(function(f){return '<button class="row fspick" data-fsi="'+f.player_id+'">'+avHTML(f.avatar,f.name)+'<span class="nm">'+esc(f.name)+'<span class="uid">@'+esc(f.username||"")+'</span></span><span class="mini-btn ok">초대</span></button>';}).join(""):'<div class="small" style="padding:10px 2px">넣을 수 있는 친구가 없어. 위에서 친구를 먼저 추가해 봐.</div>'));
   sh.querySelectorAll("[data-fsi]").forEach(function(b){b.onclick=function(){b.disabled=true;rpc("fs_invite",{p_token:S.acc.token,p_other:b.getAttribute("data-fsi")}).then(function(r){toast(r==="active"?"🔥 친구 스트릭 시작!":"초대를 보냈어 📨");sh.remove();redo();}).catch(function(e){b.disabled=false;toast(e.message);});};});};
  box.querySelectorAll("[data-fsk]").forEach(function(b){b.onclick=function(){var r=rows[+b.getAttribute("data-fsk")];if(!r)return;var nm=esc(r.name),act;
   if(r.status==="active"){var c=r.alive?r.cnt:0;
    act=sheet('<div class="fshd">'+avHTML(r.avatar,r.name)+'<div><b>'+nm+'</b><div class="small">'+icon("flame","ti")+' '+c+'일째 · 나 '+(r.me_today?"✅":"⬜")+' · 친구 '+(r.other_today?"✅":"⬜")+'</div></div></div>'+
     (!r.other_today?'<button class="btn" id="fsp">👉 콕 찌르기</button>':'')+'<button class="btn ghost" id="fspf">프로필 보기</button><button class="btn ghost danger" id="fse">스트릭 끝내기</button>');
    var pk=act.querySelector("#fsp");if(pk)pk.onclick=function(){pk.disabled=true;rpc("poke",{p_token:S.acc.token,p_to:r.other}).then(function(){toast("👉 "+r.name+"를 찔렀어!");}).catch(function(e){pk.disabled=false;toast(e.message);});};
    act.querySelector("#fspf").onclick=function(){act.remove();profileSheet(r.other);};
    act.querySelector("#fse").onclick=function(){act.remove();confirmBox(r.name+JW(r.name)+"의 친구 스트릭"+(c?" 🔥"+c+"일":"")+"을 끝낼까? 다시 하려면 처음부터 시작해야 해.",function(){rpc("fs_respond",{p_token:S.acc.token,p_other:r.other,p_accept:false}).then(function(){toast("친구 스트릭을 끝냈어");redo();}).catch(function(e){toast(e.message);});});};}
   else if(r.status==="incoming"){act=sheet('<div class="fshd">'+avHTML(r.avatar,r.name)+'<div><b>'+nm+'</b><div class="small">친구 스트릭을 같이 하자고 초대했어</div></div></div><button class="btn" id="fsa">🔥 같이 시작하기</button><button class="btn ghost" id="fsr">거절</button>');
    act.querySelector("#fsa").onclick=function(){act.remove();rpc("fs_respond",{p_token:S.acc.token,p_other:r.other,p_accept:true}).then(function(){toast("🔥 친구 스트릭 시작!");redo();}).catch(function(e){toast(e.message);});};
    act.querySelector("#fsr").onclick=function(){act.remove();rpc("fs_respond",{p_token:S.acc.token,p_other:r.other,p_accept:false}).then(redo).catch(function(e){toast(e.message);});};}
   else{act=sheet('<div class="fshd">'+avHTML(r.avatar,r.name)+'<div><b>'+nm+'</b><div class="small">친구가 수락하면 시작돼</div></div></div><button class="btn ghost" id="fsr">초대 취소</button>');
    act.querySelector("#fsr").onclick=function(){act.remove();rpc("fs_respond",{p_token:S.acc.token,p_other:r.other,p_accept:false}).then(redo).catch(function(e){toast(e.message);});};}};});
 }).catch(function(e){box.innerHTML='<div class="small">'+esc(e.message)+'</div>';});}
/* 실전 모드 */
function fmtT(ms){ms=Math.max(0,ms);var t=Math.ceil(ms/1000);return Math.floor(t/60)+":"+("0"+t%60).slice(-2);}
var EX_N={3:6,5:10,10:20,30:50};
function examSheet(){var units=course().units.filter(function(u){return !isIntro(u.id);}).map(function(u){return u.id;}),pick=units.filter(inRange),min=10;
 var h='<div class="sheet"><div class="sh-in"><div class="qt">⏱ 실전 모드</div><div class="lbl">시간</div><div class="chips" id="et">'+[3,5,10,30].map(function(m){return '<button class="cchip2'+(m===min?" sel":"")+'" data-m="'+m+'">'+m+'분 · '+EX_N[m]+'문제</button>';}).join("")+'</div>'+
 '<div class="lbl">범위 <button class="linkbtn" id="eall" style="margin:0;padding:0 6px">전체 선택/해제</button></div><div class="chips" id="eu">'+course().units.filter(function(u){return !isIntro(u.id);}).map(function(u){return '<button class="cchip2'+(inRange(u.id)?' sel':'')+'" data-u="'+u.id+'">'+esc(u.name.replace(/^주제 /,""))+'</button>';}).join("")+'</div>'+
 '<div class="small" style="margin:8px 0">하트 안 줄어 · 문제마다 정답 안 보여줌 · 시간 끝나면 자동 채점</div><button class="btn" id="ego">시작!</button><button class="shx" id="cx" aria-label="취소">✕</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelectorAll("#et .cchip2").forEach(function(b){b.onclick=function(){sh.querySelectorAll("#et .cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");min=+b.getAttribute("data-m");};});
 function sync(){pick=[];sh.querySelectorAll("#eu .cchip2.sel").forEach(function(z){pick.push(z.getAttribute("data-u"));});sh.querySelector("#ego").disabled=!pick.length;}
 sh.querySelectorAll("#eu .cchip2").forEach(function(b){b.onclick=function(){b.classList.toggle("sel");sync();};});
 sh.querySelector("#eall").onclick=function(){var all=sh.querySelectorAll("#eu .cchip2.sel").length===units.length;sh.querySelectorAll("#eu .cchip2").forEach(function(z){z.classList.toggle("sel",!all);});sync();};
 sh.querySelector("#ego").onclick=function(){sh.remove();examStart(pick,min);};}
function examStart(units,min){var pool=BANK.filter(function(x){return units.indexOf(x.u)>=0&&x.t!=="match"&&!isIntro(x.u);});if(!pool.length){toast("문제가 없어");return;}
 var q=shuf(pickFresh(pool.filter(function(x){return !x.gen;}),EX_N[min]));var gq=pool.filter(function(x){return x.gen;});if(gq.length){var ng=Math.max(1,Math.round(q.length/6));gq=shuf(gq).slice(0,ng);q=q.slice(0,Math.max(1,q.length-gq.length)).concat(gq);q=shuf(q);}
 L={uid:"exam",practice:true,exam:{end:Date.now()+min*60000,min:min,units:units,res:[],t0:Date.now()},q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:0};render();
 var iv=setInterval(function(){if(!L||!L.exam){clearInterval(iv);return;}var left=L.exam.end-Date.now(),el=document.getElementById("tmr");if(el){el.textContent=fmtT(left);el.parentNode.classList.toggle("hurry",left<30000);}
  if(left<=0){clearInterval(iv);toast("⏰ 시간 끝!");examFinish();}},250);}
function examAnswer(x,ok,ans,html){var r=rec(x.id);r.seen++;CVV++;noteSeen(x.id);noteSeen(x.id);if(ok){r.b=Math.min(5,r.b+1);if(r.w>0){r.fx=(r.fx||0)+1;if(r.fx===2)evAdd("fix");};r.due=dayNum(today())+IV[r.b];}else{r.w++;r.b=0;r.fx=0;r.due=dayNum(today());}save();
 L.exam.res.push({x:x,ok:ok,ans:ans,html:html,ms:L.qT?Date.now()-L.qT:0});L.done++;L.state="fb";
 var ft=document.getElementById("ft");ft.innerHTML='<div class="in"><div class="fb" style="color:#6b7280">기록했어 ✍️</div></div>';
 setTimeout(function(){if(!L||!L.exam)return;L.i++;if(L.i>=L.q.length)examFinish();else render();},350);}
function examFinish(){if(!L||!L.exam)return;if(L.exam.duel)return duelFinish();var E=L.exam,n=L.q.length,res=E.res,c=res.filter(function(r){return r.ok;}).length,un=n-res.length,sc=Math.round(c/n*100);
 var used=Math.min(E.min*60000,Date.now()-E.t0),gain=c*2+(sc>=80?10:0),gem=sc>=80?10:sc>=60?5:0;if(dblOn())gain*=2;
 weekRoll();S.xp+=gain;S.wk.xp+=gain;addCX(gain);if(S.daily.d!==today())S.daily={d:today(),xp:0};S.daily.xp+=gain;S.gems+=gem;var upx=streakUp();save();syncUp();play("complete");L=null;
 var s1=st();s1.exams=(s1.exams||0)+1;evt("exam");evt("xp",gain);if(E.min>=10)s1.exBest=Math.max(s1.exBest||0,sc);if(E.min>=5&&sc>=90){s1.ex90n=(s1.ex90n||0)+1;evAdd("ex90");}s1.exMin=(s1.exMin||0)+(E.min||0);checkBadges();
 var grade=sc>=90?"완벽에 가까워 🏆":sc>=70?"좋아! 조금만 더 🔥":sc>=50?"반은 왔다 💪":"오답 정리 각이다 📒";
 var h='<div class="lesson"><div class="done" style="padding-bottom:120px"><img class="mascot pop" src="img/finny_'+(sc>=70?"cheer":sc>=50?"happy":"sad")+'.png" alt=""><h2>실전 '+sc+'점</h2><div class="bubble solo">'+grade+'</div><div class="cards">'+
 '<div class="card"><div class="k" style="background:#15803d">정답</div><div class="v">'+c+' / '+n+'</div></div><div class="card"><div class="k" style="background:#4f46e5">시간</div><div class="v">'+fmtT(used)+'</div></div><div class="card"><div class="k" style="background:#b45309">XP</div><div class="v">+'+gain+'</div></div></div>'+
 (gem?'<p class="small">'+icon("gem","ti")+'+'+gem+' 보너스</p>':'')+(un?'<p class="small">못 푼 문제 '+un+'개는 오답 처리</p>':'');
 var wrong=res.filter(function(r){return !r.ok;});
 if(wrong.length){h+='<div class="lbl" style="text-align:left">❌ 틀린 문제 '+wrong.length+'개</div>';wrong.forEach(function(r){var x=r.x,qq=x.t==="tl"?"'"+x.tg+"' 위치":x.q;
  h+='<div class="exw"><div class="exq">'+(x.p?'<span class="small">[사료] </span>':'')+esc(qq)+'</div><div class="exa">정답: '+(r.html?r.ans:esc(r.ans))+'</div>'+(x.e?'<div class="small">💡 '+esc(x.e)+'</div>':'')+'</div>';});}
 h+='</div><div class="foot"><div class="in"><button class="btn" id="again">한 번 더</button><button class="linkbtn" id="shr">📸 점수 자랑하기</button><button class="btn ghost" id="hm">홈으로</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));var skw=function(f){return upx?function(){upx=false;streakScreen(Math.max(0,S.streak-1),f);}:f;};document.getElementById("hm").onclick=skw(home);document.getElementById("again").onclick=skw(function(){examStart(E.units,E.min);});document.getElementById("shr").onclick=function(){shareCard({title:"실전 "+sc+"점!",lines:["✅ "+c+" / "+n+" 정답","⏱ "+E.min+"분 실전 모드"],mood:sc>=70?"cheer":"happy"});};markStudy();askNotifOnce();if(online())pushXP().catch(function(){});}
/* ===== 2.1 ===== */
var ADMIN="huiseong0630";
function isAdmin(){return loggedIn()&&String(S.acc.username).toLowerCase()===ADMIN;}
function st(){if(!S.st)S.st={};return S.st;}
/* --- 다크 모드 --- */
function sysDark(){try{if(window.Store&&Store.sysDark)return !!Store.sysDark();return !!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);}catch(e){return false;}}
function darkNow(){return S.darkAuto?sysDark():!!S.dark;}
function applyDark(){if(window.applyFont)applyFont(S.font);var d=darkNow();document.documentElement.classList.toggle("dark",d);try{if(window.Store&&Store.bars)Store.bars(d);}catch(e){}}
try{if(window.matchMedia)matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){if(S.darkAuto)applyDark();});}catch(e){}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&S.darkAuto)applyDark();});
/* --- D-day --- */
function dOf(str){var p=String(str||"").split("-");return new Date(+p[0],p[1]-1,+p[2]);}
function ddayInfo(){if(!S.dday||!S.dday.date)return null;var n=new Date();n.setHours(0,0,0,0);var d=Math.round((dOf(S.dday.date)-n)/864e5),e=S.dday.end?Math.round((dOf(S.dday.end)-n)/864e5):d;return {d:d,e:e,during:d<=0&&e>=0,over:e<0,name:S.dday.name||"기말고사"};}
function ddLbl(i){return i.over?"시험 끝":i.during?(i.e>0?"시험 중 · "+(i.e+1)+"일 남음":"마지막 날"):i.d===0?"D-DAY":"D-"+i.d;}
function ddayHTML(){var i=ddayInfo();if(!i)return '<button class="ddbtn add" id="dd">📅 시험 기간 정하고 D-day 띄우기</button>';
 var tip=i.over?"시험 끝! 고생했어 🎉":i.during?"오늘도 힘내! 피니가 응원할게 🐬":i.d<=7?"⏱ 실전 모드로 마무리하자":i.d<=21?"🔁 간격 복습 꾸준히!":"🗺️ 진도 쭉쭉";
 return '<button class="ddbtn'+(!i.over&&i.d<=7?" hot":"")+'" id="dd"><span class="ddl">'+ddLbl(i)+'</span><span class="ddn">'+esc(i.name)+'<br><small>'+tip+'</small></span></button>';}
function ddaySheet(){var cur=S.dday||{};var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">📅 시험 기간</div><div class="lbl">이름</div><input class="inp" id="dn" maxlength="14" value="'+esc(cur.name||(course().name+" 기말"))+'"><div class="lbl">시작하는 날</div><input class="inp" id="dt" type="date" value="'+esc(cur.date||"")+'"><div class="lbl">끝나는 날</div><input class="inp" id="de" type="date" value="'+esc(cur.end||cur.date||"")+'">'+
 '<button class="btn" id="ok">저장</button>'+(cur.date?'<button class="btn ghost" id="rm">시험 기간 지우기</button>':'')+'<button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};
 sh.querySelector("#dt").onchange=function(){var e=sh.querySelector("#de");if(!e.value||e.value<this.value)e.value=this.value;};
 sh.querySelector("#ok").onclick=function(){var d=sh.querySelector("#dt").value,e=sh.querySelector("#de").value||d;if(!/^\d{4}-\d{2}-\d{2}$/.test(d)){toast("시작하는 날을 골라줘");return;}if(e<d){toast("끝나는 날이 시작보다 빨라");return;}S.dday={name:sh.querySelector("#dn").value.trim()||"시험",date:d,end:e};save();syncUp();sh.remove();refresh();};
 var rm=sh.querySelector("#rm");if(rm)rm.onclick=function(){S.dday=null;save();syncUp();sh.remove();refresh();};}
function rangeReset(){var t=Date.now();S.oor={};S.pgR=null;S.pgRh=null;S.skipL={};S.rngReset=t;if(S.oorC)Object.keys(S.oorC).forEach(function(k){if(S.oorC[k]%2)S.oorC[k]=t*2;});CXV++;SKIDC=null;save();syncUp();}
function examDone(){var i=ddayInfo();if(!i||!i.over||S.dday.fin)return;if(document.querySelector(".sheet")||document.getElementById("spov")){setTimeout(examDone,1500);return;}
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_cheer.png" alt=""><div class="nct" style="color:var(--ink)">'+esc(i.name)+' 끝! 수고했어 🎉</div><div class="bubble solo">정말 고생 많았어. 다음 시험 준비할 땐 시험 범위를 새로 정하면 돼.</div><button class="btn" id="rr">시험 범위 초기화</button><button class="btn ghost" id="nx">다음 시험 기간 정하기</button><button class="linkbtn" id="cx">나중에</button></div></div>');
 document.body.appendChild(sh);function fin(){S.dday.fin=1;save();syncUp();sh.remove();}play("yay");
 sh.querySelector("#rr").onclick=function(){rangeReset();fin();toast("시험 범위를 처음 상태로 돌렸어");refresh();};
 sh.querySelector("#nx").onclick=function(){fin();S.dday=null;save();ddaySheet();};sh.querySelector("#cx").onclick=fin;}
/* --- 단원 숙련도 --- */
var LV_T=[0,0.15,0.35,0.55,0.75,0.92];
function mastery(uid){var it=BANK.filter(function(x){return x.u===uid;});if(!it.length)return {lv:0,pct:0};var m=0;it.forEach(function(x){var r=S.items[x.id];if(r&&r.b>=2)m++;});var p=m/it.length,lv=0;for(var i=0;i<LV_T.length;i++)if(p>=LV_T[i]&&(i>0||m>0))lv=i;return {lv:lv,pct:Math.round(p*100)};}
function lvHTML(uid){var m=mastery(uid);return '<span class="lvb">'+icon("medal","ti")+'Lv.'+m.lv+' <small>'+m.pct+'%</small></span>';}
/* --- 오답노트 --- */
function wrongNote(filter){filter=filter||"all";
 var units=course().units,items=BANK.filter(function(x){var r=S.items[x.id]; return UNIT_OF[x.u]===S.course&&!isIntro(x.u)&&r&&r.w>0;}).sort(function(a,b){return (S.items[b.id].w-S.items[a.id].w);});
 var shown=filter==="all"?items:items.filter(function(x){return x.u===filter;});
 var h=topbar()+'<div class="home"><div class="pagehd"><button class="back" id="bk">←</button><b>📒 오답노트</b><span class="small">'+items.length+'문제</span></div>'+
 '<div class="chips" id="wf"><button class="cchip2'+(filter==="all"?" sel":"")+'" data-f="all">전체</button>'+units.filter(function(u){return items.some(function(x){return x.u===u.id;});}).map(function(u){return '<button class="cchip2'+(filter===u.id?" sel":"")+'" data-f="'+u.id+'">'+esc(u.name.replace(/^주제 /,"").split(" · ")[0])+'</button>';}).join("")+'</div>';
 if(!shown.length)h+='<div class="goal small">틀린 문제가 없어! 깔끔 그 자체 ✨</div>';
 shown.slice(0,80).forEach(function(x){var r=S.items[x.id];h+='<div class="wn"><div class="wnq">'+(x.p?'<div class="srcbox sm">'+esc(x.p)+'</div>':'')+esc(qText(x))+'</div><div class="wna">정답: <b>'+esc(ansText(x))+'</b></div>'+(x.e?'<div class="small">💡 '+esc(x.e)+'</div>':'')+((S.memo||{})[x.id]?'<div class="wmemo">✏️ 내 메모: '+esc(S.memo[x.id])+'</div>':'')+'<div class="wnm">❌ '+r.w+'번 틀림'+(((r.fx||0)>=2?' · ✅ 정복 완료':' · 🔁 정복까지 '+(2-(r.fx||0))+'번 더 맞히기'))+'</div></div>';});
 h+='<button class="btn" id="wr" style="margin-top:6px">'+icon("review","ti")+' 오답만 다시 풀기</button></div>';
 var el=mount(h);el.querySelector("#bk").onclick=home;el.querySelector("#wr").onclick=function(){start(filter==="all"?"wnote":"wnote:"+filter);};
 el.querySelectorAll("#wf .cchip2").forEach(function(b){b.onclick=function(){wrongNote(b.getAttribute("data-f"));};});}
function qText(x){if(x.gen)return "📅 연도 순서 문제 (매번 랜덤)";if(x.t==="bogi")return x.q+" "+x.st.map(function(t,k){return BG[k]+". "+t;}).join(" / ");if(x.tb)return x.q+" [자료: "+x.tb.map(function(r){return r.join(" ");}).join(" / ")+"]";if(x.t==="tl")return "'"+x.tg+"'의 위치 · "+x.ev.join(" → ");if(x.t==="spot")return "틀린 곳: "+x.q;if(x.t==="match")return x.q;return x.q;}
function ansText(x){if(x.gen)return "다시 풀어서 확인";if(x.t==="build")return x.a.join(" ");if(x.t==="drag")return x.cat.map(function(c,ci){return c+": "+x.it.filter(function(_,k){return x.c[k]===ci;}).join(", ");}).join(" / ");if(x.t==="bogi")return x.a.slice().sort().map(function(k){return BG[k];}).join(", ");if(x.t==="calc")return fmtNum(x.a)+(x.un||"");if(x.t==="sort")return x.cat.map(function(c,ci){return c+": "+x.it.filter(function(_,k){return x.c[k]===ci;}).join(", ");}).join(" / ");if(x.t==="mcq")return x.o[x.a];if(x.t==="ox")return x.a?"O":"X";if(x.t==="order")return x.it.join(" → ");if(x.t==="match")return x.pairs.map(function(p){return p[0]+"="+p[1];}).join(", ");if(x.t==="spot")return x.tk[x.w]+" → "+x.fix;if(x.t==="tl"){var e=x.ev.slice();e.splice(x.pos,0,"["+x.tg+"]");return e.join(" → ");}return x.a;}
/* --- v2.3 신유형 도우미 --- */
var BG=["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ"];
function parseNum(v){v=String(v).replace(/[−–]/g,"-").replace(/[,\s원%개명배억만]/g,"").replace(/[^\d.\-]/g,"");return v===""?NaN:Number(v);}
function fmtNum(n){var a=Math.abs(n),s=String(Math.round(a*1000)/1000).split(".");s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return (n<0?"-":"")+s.join(".");}
function tbHTML(tb){return '<div class="dtw"><table class="dtb">'+tb.map(function(r,i){return '<tr>'+r.map(function(c,j){var t=(i===0||j===0)?"th":"td";return '<'+t+'>'+esc(String(c))+'</'+t+'>';}).join("")+'</tr>';}).join("")+'</table></div>';}
/* --- 함정 카드 --- */
function trapCards(i){i=i||0;var list=TRAPS.filter(function(t){return UNIT_OF[t.u]===S.course;});if(!list.length){toast("이 과목은 아직 함정 카드가 없어");return;}
 i=(i+list.length)%list.length;var c=list[i];if(!S.trapSeen)S.trapSeen={};S.trapSeen[S.course+":"+i]=1;save();checkBadges();
 var un=(course().units.filter(function(u){return u.id===c.u;})[0]||{}).name||"";
 var h=topbar()+'<div class="home"><div class="pagehd"><button class="back" id="bk">←</button><b>🪤 함정 카드</b><span class="small">'+(i+1)+' / '+list.length+'</span></div>'+
 '<div class="trap"><div class="small">'+esc(un)+'</div><div class="trt">'+esc(c.t)+'</div><div class="trvs"><div class="trs a"><b>'+esc(c.a[0])+'</b><span>'+esc(c.a[1])+'</span></div><div class="vs">VS</div><div class="trs b"><b>'+esc(c.b[0])+'</b><span>'+esc(c.b[1])+'</span></div></div>'+
 '<div class="trk" id="trk">👆 눌러서 외우는 법 보기</div></div><div class="trnav"><button class="btn ghost" id="pv">← 이전</button><button class="btn" id="nx">다음 →</button></div></div>';
 var el=mount(h);el.querySelector("#bk").onclick=home;el.querySelector("#pv").onclick=function(){trapCards(i-1);};el.querySelector("#nx").onclick=function(){trapCards(i+1);};
 var k=el.querySelector("#trk");k.onclick=function(){k.innerHTML="🔑 "+esc(c.k);k.classList.add("on");};}
/* --- 일일 퀘스트 --- */
var QPOOL=[{id:"l2",t:"레슨 2개 끝내기",n:2,ev:"lesson"},{id:"pf",t:"올킬 1번 하기",n:1,ev:"perfect"},{id:"xp40",t:"XP 40 모으기",n:40,ev:"xp"},{id:"ex",t:"실전 모드 1판",n:1,ev:"exam"},{id:"c15",t:"문제 15개 맞히기",n:15,ev:"correct"},{id:"rv",t:"간격·오답 복습 1번",n:1,ev:"review"},{id:"nt",t:"새 유형 문제 5개 맞히기",n:5,ev:"newtype"}];
function quests(){var t=today();if(!S.dq||S.dq.d!==t){var h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;var p=QPOOL.slice(),pick=[];while(pick.length<3){var k=h%p.length;pick.push(p.splice(k,1)[0].id);h=Math.floor(h/7)+13;}S.dq={d:t,q:pick,p:{},done:{},all:0};}return S.dq;}
function qdef(id){return QPOOL.filter(function(q){return q.id===id;})[0];}
function evt(ev,n){var dq=quests();n=n||1;wevt(ev,n);if(ev==="correct")st().correct=(st().correct||0)+n;var got=[];dq.q.forEach(function(id){var q=qdef(id);if(q.ev!==ev||dq.done[id])return;dq.p[id]=(dq.p[id]||0)+n;if(dq.p[id]>=q.n){dq.done[id]=1;if(!dq.ch)dq.ch={};dq.ch[id]=1;got.push(q.t);evAdd("q",1);}});
 if(got.length){var all=dq.q.every(function(id){return dq.done[id];});var msg="✅ 퀘스트 완료: "+got[0]+" · 🎁 상자 획득!"+(evState()==="on"?" · ❄️ 1칸!":"");if(all&&!dq.all){dq.all=1;evAdd("qall",1);if(!dq.ch)dq.ch={};dq.ch._all=1;msg+=" · 🎉 올클! 큰 상자까지!";st().qdays=(st().qdays||0)+1;checkBadges();}setTimeout(function(){toast(msg);},1200);}
 save();}
function questHTML(){var dq=quests(),ch=dq.ch||{};var h='<div class="quest"><div class="qh"><b>🎯 오늘의 퀘스트</b><span class="small">깨면 🎁 상자 · 올클하면 큰 상자</span></div>';
 dq.q.forEach(function(id){var q=qdef(id),p=Math.min(q.n,dq.p[id]||0),ok=dq.done[id];h+='<div class="qi'+(ok?" ok":"")+'"><span>'+(ok?"✅":"⬜")+' '+q.t+'</span>'+(ok&&ch[id]===1?'<button class="qchest" data-qc="'+id+'">'+icon("chest","qci")+'열기</button>':'<span class="qbar"><i style="width:'+Math.round(p/q.n*100)+'%"></i></span><span class="small">'+(ok?"완료":p+'/'+q.n)+'</span>')+'</div>';});
 if(ch._all===1)h+='<button class="qchest big" data-qc="_all">'+icon("chest","qci")+'올클 보너스 큰 상자 열기</button>';
 return h+'</div>';}
var CHEST_BIG=[{w:20,g:60},{w:12,g:120,r:"대박"},{w:12,g:40,x:40},{w:10,h:5,g:30,r:"레어"},{w:10,inf:1,g:30},{w:4,fz:1,r:"레어"},{w:3,g:300,r:"초레어"},{w:12,dbl:1,g:30}];
function questChest(id){var dq=quests();if(!dq.ch||dq.ch[id]!==1)return;dq.ch[id]=2;var big=id==="_all",pool=big?CHEST_BIG:CHEST,t=0,r,rw=pool[0];pool.forEach(function(c){t+=c.w;});r=Math.random()*t;for(var k=0;k<pool.length;k++){r-=pool[k].w;if(r<0){rw=pool[k];break;}}
 var parts=[];weekRoll();if(S.daily.d!==today())S.daily={d:today(),xp:0};
 if(rw.g){S.gems+=rw.g;parts.push("💎 +"+rw.g);}
 if(rw.x){S.xp+=rw.x;S.wk.xp+=rw.x;addCX(rw.x);S.daily.xp+=rw.x;parts.push("⭐ "+rw.x+" XP");}
 if(rw.h){S.hearts=Math.min(5,S.hearts+rw.h);parts.push(rw.h>=5?"💖 하트 가득":"❤️ +"+rw.h);}
 if(rw.fz){if((S.freeze||0)<2){S.freeze=(S.freeze||0)+1;parts.push("🧊 스트릭 프리즈 +1");}else{S.gems+=100;parts.push("💎 +100 (프리즈 가득)");}}
 if(rw.dbl){dblGive(1);parts.push("⚡ XP 더블러 +1");}
 if(rw.inf){var mins=rollInf();addInf(mins*60000);parts.push("♾️ 무한 하트 +"+fmtLeft(mins*60000));}
 save();syncUp();
 chestScreen({ic:big?"chest_adv":"chest",title:big?"🎉 올클 보너스 큰 상자":"🎯 퀘스트 상자",rare:rw.r,parts:parts,rw:rw,msg:big?"오늘 퀘스트 올클! 최고야 🐬":"퀘스트 보상이야! 내일도 기대해",done:function(){var y=window.scrollY;refresh();window.scrollTo(0,y);}});if(online())pushXP().catch(function(){});}
/* --- 배지 --- */
var BADGES=[{id:"first",ic:"🐣",n:"레슨러",u:"레슨 완료",t:[10,50,150,400,1000]},{id:"pf1",ic:"💯",n:"올킬",u:"한 번도 안 틀린 레슨",t:[5,25,80,200,500]},{id:"pf10",ic:"🏅",n:"정답 수집가",u:"맞힌 문제",t:[200,1000,3000,8000,20000]},{id:"s3",ic:"🔥",n:"불씨",u:"공부한 날",t:[10,30,75,150,300]},{id:"s7",ic:"🔥",n:"불꽃",u:"최고 연속 기록(일)",t:[10,21,45,90,180]},{id:"s30",ic:"☄️",n:"혜성",u:"하루 최고 XP",t:[200,400,700,1000,1500]},{id:"ex90",ic:"🎯",n:"실전 강자",u:"실전 90점 이상(5분 이상)",t:[2,8,20,45,90]},{id:"ex30",ic:"⏱",n:"마라토너",u:"실전 모드 누적 시간(분)",t:[60,180,360,720,1200]},{id:"xp1k",ic:"⭐",n:"XP 부자",u:"누적 XP",t:[2000,6000,15000,30000,60000]},{id:"xp5k",ic:"🌟",n:"리그 스타",u:"한 주 최고 XP",t:[500,1200,2500,4500,7000]},{id:"rv5",ic:"🔁",n:"복습러",u:"복습 완료",t:[20,80,200,500,1000]},{id:"traps",ic:"🪤",n:"함정 감별사",u:"본 함정 카드",t:[10,20,30,40,48]},{id:"lv5",ic:"👑",n:"단원 마스터",u:"Lv.5 찍은 단원",t:[3,6,10,15,22]},{id:"quest7",ic:"📅",n:"퀘스트 개근",u:"퀘스트 올클한 날",t:[5,15,40,80,150]},{id:"owl",ic:"🦉",n:"올빼미",u:"밤 11시 넘어 공부한 날",t:[5,15,35,70,120]},{id:"bird",ic:"🐦",n:"아침형",u:"아침 8시 전 공부한 날",t:[5,15,35,70,120]}];
var BLV_N=["","브론즈","실버","골드","다이아","마스터"];
function bVal(id){var s=st();switch(id){case "first":return s.lessons||0;case "pf1":return s.perfects||0;case "pf10":return s.correct||0;case "s3":return s.days||0;case "s7":return Math.max(s.best||0,S.streak||0);case "s30":return Math.max(s.bestDay||0,(S.daily&&S.daily.xp)||0);case "ex90":return s.ex90n||0;case "ex30":return s.exMin||0;case "xp1k":return S.xp||0;case "xp5k":return Math.max(s.bestWk||0,(S.wk&&S.wk.xp)||0);case "rv5":return s.reviews||0;case "traps":return Object.keys(S.trapSeen||{}).length;case "lv5":var n=0;COURSES.forEach(function(c){if(c.units)c.units.forEach(function(u){try{if(mastery(u.id).lv>=5)n++;}catch(e){}});});return n;case "quest7":return s.qdays||0;case "owl":return s.owl||0;case "bird":return s.bird||0;}return 0;}
function bLv(b,v){var l=0;for(var k=0;k<b.t.length;k++)if(v>=b.t[k])l=k+1;return l;}
function bStored(bs,id){var x=(bs||{})[id];return typeof x==="number"?x:(x?1:0);}
function award(id,lv){if(!S.badges)S.badges={};lv=lv||1;if(bStored(S.badges,id)>=lv)return;S.badges[id]=lv;save();syncUp();var b=BADGES.filter(function(x){return x.id===id;})[0];if(b)setTimeout(function(){whenFree(function(){play("yay");var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small">'+(lv>1?"⬆️ 배지 레벨 업!":"🏆 새 배지 획득!")+'</div><div class="bgw lv'+lv+'"><img class="bgot pop" src="img/bd/'+b.id+'.png" alt=""></div><div class="nct" style="color:var(--ink)">'+b.n+' <span class="blv lv'+lv+'">Lv.'+lv+' '+BLV_N[lv]+'</span></div><div class="small">'+b.u+' '+b.t[lv-1]+' 달성'+(lv<b.t.length?' · 다음 레벨까지 '+b.t[lv]:' · 최고 레벨!')+'</div>'+(function(){var o=cosNew(b.id,lv);return o.length?'<div class="cosnew">🎁 해금: '+o.map(esc).join(", ")+'</div>':'';})()+'<button class="btn" style="margin-top:14px">좋아!</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();};});},2200);}
function checkBadges(){setTimeout(function(){try{finCheck();}catch(e){}try{finLvCheck();}catch(e){}try{lvCheck();}catch(e){}},0);var s=st(),hr=new Date().getHours(),td=today();
 if(S.bver!==3){S.bver=3;if(!S.badges)S.badges={};BADGES.forEach(function(b){var old=bStored(S.badges,b.id),l=bLv(b,bVal(b.id));S.badges[b.id]=Math.max(l,old?1:0);if(!S.badges[b.id])delete S.badges[b.id];});}
 if(S.last===td&&s.dayD!==td){s.dayD=td;s.days=(s.days||0)+1;}
 if(S.last===td&&hr>=23&&s.owlD!==td){s.owlD=td;s.owl=(s.owl||0)+1;}
 if(S.last===td&&hr<8&&hr>=4&&s.birdD!==td){s.birdD=td;s.bird=(s.bird||0)+1;}
 if(S.last===td&&hr<4)s.late=1;if(S.last===td)evAdd("day");
 s.best=Math.max(s.best||0,S.streak||0);s.bestDay=Math.max(s.bestDay||0,(S.daily&&S.daily.xp)||0);s.bestWk=Math.max(s.bestWk||0,(S.wk&&S.wk.xp)||0);
 var up=[];BADGES.forEach(function(b){var l=bLv(b,bVal(b.id));if(l>bStored(S.badges,b.id))up.push([b.id,l]);});
 if(up.length){var top=up[up.length-1];up.forEach(function(x){if(!S.badges)S.badges={};S.badges[x[0]]=x[1];});S.badges[top[0]]=top[1]-1;award(top[0],top[1]);}else save();}
function badgeGrid(bs,mine){bs=bs||{};return '<div class="bgrid">'+BADGES.map(function(b){var lv=bStored(bs,b.id),bar="";
  if(mine){var v=bVal(b.id),nx=b.t[Math.min(lv,b.t.length-1)],pv=lv?b.t[lv-1]:0,mx=lv>=b.t.length,p=mx?100:Math.max(0,Math.min(100,Math.round((v-pv)/(nx-pv)*100)));bar='<div class="bpb"><i style="width:'+p+'%"></i></div><div class="bpv">'+(mx?"MAX":Math.min(v,nx)+" / "+nx)+'</div>';}
  return '<div class="bdg'+(lv?" on lv"+lv:"")+'" data-b="'+b.id+'"><img class="bimg" src="img/bd/'+b.id+'.png" alt="'+b.ic+'"><div class="bn">'+b.n+'</div>'+(lv?'<span class="blv lv'+lv+'">Lv.'+lv+'</span>':'<span class="blv">잠김</span>')+bar+'</div>';}).join("")+'</div>';}
/* --- 배지 보상: 테두리·칭호·배너 --- */
var TITLES={first:["성실한 학습자","레슨 중독자"],pf1:["완벽주의자","올킬 머신"],pf10:["정답 사냥꾼","걸어다니는 정답지"],s3:["꾸준러","365 공부러"],s7:["불꽃 유지러","꺼지지 않는 불꽃"],s30:["하루 폭주족","혜성처럼 등장"],ex90:["실전 강자","시험 저격수"],ex30:["마라토너","철인 수험생"],xp1k:["XP 수집가","XP 재벌"],xp5k:["리그 다크호스","리그의 별"],rv5:["복습러","복습의 신"],traps:["함정 탐지기","함정 감별사"],lv5:["단원 정복자","전 단원 마스터"],quest7:["퀘스트러","퀘스트 개근상"],owl:["올빼미","밤의 지배자"],bird:["얼리버드","새벽의 전설"]};
var FRAMES=[{id:"",n:"없음"},{id:"bronze",n:"브론즈 링",sum:5},{id:"silver",n:"실버 링",sum:15},{id:"fdex",n:"피니 친구 링",fin:10},{id:"ice",n:"얼음 링",ev:1}];
var BANNERS=[{id:"",n:"기본"},{id:"sky",n:"맑은 하늘",sum:3},{id:"finsea",n:"피니 바다",fin:33},{id:"ice",n:"얼음 배너",ev:1}];
var BGS=[{id:"",n:"기본"}];
(function(){BADGES.forEach(function(b){FRAMES.push({id:"r_"+b.id,n:b.n+" 링",b:b.id,lv:3,img:"img/fr/b_"+b.id+".png"});BANNERS.push({id:"bn_"+b.id,n:b.n+" 배너",b:b.id,lv:2,img:"img/bn/"+b.id+".png"});BGS.push({id:"bg_"+b.id,n:b.n+" 배경",b:b.id,lv:5,img:"img/bg/"+b.id+".png"});});})();
/* 2.14.2.t9 배너 줄 아이디·칭호 글자색 [밝은 모드, 다크 모드] — tools/bn_textcolor.py로 배너마다 대비 4.5 이상 되게 고름 */
var BNUID={"bn_bird":["#4b5563","#eef1f5"],"bn_ex30":["#4b5563","#eef1f5"],"bn_ex90":["#4b5563","#eef1f5"],"bn_first":["#4b5563","#eef1f5"],"ice":["#4b5563","#eef1f5"],"bn_lv5":["#4b5563","#eef1f5"],"bn_owl":["#1f2937","#eef1f5"],"bn_pf1":["#374151","#eef1f5"],"bn_pf10":["#4b5563","#eef1f5"],"bn_quest7":["#4b5563","#eef1f5"],"bn_rv5":["#4b5563","#eef1f5"],"bn_s3":["#4b5563","#eef1f5"],"bn_s30":["#1f2937","#d4d9e1"],"bn_s7":["#4b5563","#eef1f5"],"bn_traps":["#4b5563","#eef1f5"],"bn_xp1k":["#4b5563","#eef1f5"],"bn_xp5k":["#4b5563","#eef1f5"]};
function bnUidSty(id){var c=BNUID[id];return c?";--bnul:"+c[0]+";--bnud:"+c[1]:"";}
function bnImg(id){return id&&id.indexOf("bn_")===0?"img/bn/"+id.slice(3)+".png":id==="ice"?"img/bn/ice.png":"";}
function bgImg(id){return id&&id.indexOf("bg_")===0?"img/bg/"+id.slice(3)+".png":"";}
function frImg(id){if(!id)return "";if(id.indexOf("r_")===0)return "img/fr/b_"+id.slice(2)+".png";return FRIMG[id]?"img/fr/"+id+".png":"";}
function badgeCount(bs){bs=bs||{};return BADGES.filter(function(b){return bStored(bs,b.id)>0;}).length;}
function lvSum(bs){bs=bs||{};var n=0;BADGES.forEach(function(b){n+=bStored(bs,b.id);});return n;}
function cosOk(it,bs){if(it.ev)return evOwn(BANNERS.indexOf(it)>=0?"bn":"f",it.id);if(it.fin)return Object.keys(S.fin||{}).length>=it.fin;if(!it.sum&&!it.b)return true;if(it.sum)return lvSum(bs)>=it.sum;return bStored(bs,it.b)>=it.lv;}
function cosNeed(it){if(it.ev)return "12월 이벤트 한정";if(it.fin)return "피니 도감 "+it.fin+"마리";if(it.sum)return "배지 레벨 합계 "+it.sum;var b=BADGES.filter(function(x){return x.id===it.b;})[0];return b.n+" Lv."+it.lv;}
function titleList(bs){var out=[];var X={wk1:"주간 챔피언",wk2:"주간 준우승",wk3:"주간 3위",fin:"피니 마스터",ice:"꽁꽁 얼어붙은",adm:"관리자"};Object.keys(X).forEach(function(k){var has=k==="adm"?isAdmin():k==="fin"?Object.keys(S.fin||{}).length>=33:k==="ice"?evOwn("t","x_ice"):!!(S.xtitles||{})[k];out.push({id:"x_"+k,n:X[k],sp:1,has:has,need:k==="adm"?"관리자 전용":k==="fin"?"피니 도감 완성":k==="ice"?"12월 이벤트 한정":"주간 리그 "+X[k].replace("주간 ","")});});BADGES.forEach(function(b){var t=TITLES[b.id];if(!t)return;out.push({id:b.id+"2",n:t[0],b:b.id,lv:1});out.push({id:b.id+"4",n:t[1],b:b.id,lv:4});});return out;}
function myCos(){var c=(S.badges&&S.badges._cos)||{};return c;}
function setCos(k,v){if(!S.badges)S.badges={};var c=S.badges._cos||{};c[k]=v;c.at=Date.now();S.badges._cos=c;save();syncUp();pushCos();}
function pushCos(){if(!online())return;var c=myCos();if(!c.at)return;rpc("set_cos",{p_token:S.acc.token,p_cos:c}).catch(function(){});}
function titleName(id){if(!id)return "";var t=titleList({}).filter(function(x){return x.id===id;})[0];return t?t.n:"";}
var FRIMG={ice:1,gold:1,dia:1,fire:1,night:1,crown:1,finny:1,fdex:1};
var RINGK={"r_bird": 1.432, "r_ex30": 1.379, "r_ex90": 1.311, "r_first": 1.429, "r_lv5": 1.383, "r_owl": 1.268, "r_pf1": 1.329, "r_pf10": 1.297, "r_quest7": 1.39, "r_rv5": 1.29, "r_s3": 1.47, "r_s30": 1.181, "r_s7": 1.418, "r_traps": 1.331, "r_xp1k": 1.303, "r_xp5k": 1.425, "bolt": 1.309, "bubble": 1.29, "candy": 1.395, "crown": 1.569, "dia": 1.295, "fdex": 1.247, "finny": 1.4, "fire": 1.446, "gold": 1.264, "heart": 1.266, "ice": 1.249, "leaf": 1.245, "music": 1.304, "night": 1.258, "planet": 1.239, "sakura": 1.276};
function frSty(id){var k=(RINGK[id]||1.6)*92;return ' style="width:'+k+'%;height:'+k+'%;left:'+((100-k)/2)+'%;top:'+((100-k)/2)+'%"';}
function frameAv(src,name,cls,c){c=c||{};return '<span class="fr fr-'+(c.f||"none")+(frImg(c.f)?" img":"")+' '+(cls||"")+'">'+(frImg(c.f)?'<img class="frimg" src="'+frImg(c.f)+'"'+frSty(c.f)+' alt="">':'')+avHTML(src,name,cls)+(c.lv&&String(cls||"").indexOf("xl")>=0?'<span class="avlv lt'+lvTier(c.lv)+'" title="레벨">'+(+c.lv)+'</span>':'')+(frImg(c.f)?'':c.f==="crown"?'<span class="frdec">👑</span>':c.f==="finny"?'<img class="frfin" src="img/finny_wave.png" alt="">':c.f==="fire"?'<span class="frdec fd2">🔥</span>':c.f==="night"?'<span class="frdec fd3">🌙</span>':c.f==="fdex"?'<img class="frfin" src="img/fin/x_star.png" alt="">':'')+'</span>';}
function pfHead(src,name,sub,c){c=c||{};var tn=titleName(c.t);return '<div class="pfhd pfrow'+(BNUID[c.bn]?' hasbnu':'')+'"'+(BNUID[c.bn]?' style="'+bnUidSty(c.bn).slice(1)+'"':'')+'><div class="pfban bn-'+(c.bn||"none")+'"'+(bnImg(c.bn)?' style="background:url('+bnImg(c.bn)+') center/cover"':'')+'></div>'+frameAv(src,name,"xl",c)+'<div class="pfinfo"><div class="pfnm"><div class="nct" style="color:var(--ink)">'+esc(name)+'</div>'+(tn?'<div class="ttl">'+esc(tn)+'</div>':'')+'</div><div class="small">'+sub+'</div></div>'+(/^img\/(fin\/[\w-]+|finny_\w+)\.png$/.test(c.fin||"")?'<img class="pffin" src="'+c.fin+'" alt="대표 피니">':'')+'</div>';}
function cosNew(id,lv){var o=[],t=TITLES[id];if(t&&lv===1)o.push("칭호 '"+t[0]+"'");if(t&&lv===4)o.push("칭호 '"+t[1]+"'");FRAMES.concat(BANNERS,BGS).forEach(function(it){if(it.b===id&&it.lv===lv)o.push(it.n);});var bb=S.badges||{},s1=lvSum(bb),s0=s1-1;FRAMES.concat(BANNERS).forEach(function(it){if(it.sum&&s0<it.sum&&s1>=it.sum)o.push(it.n);});return o;}
/* ===== 2.10 사용자 레벨: XP가 쌓이면 레벨 업, 레벨마다 필요한 XP는 점점 늘고 레벨업 미션도 깨야 올라감 =====
   S.ulv = 지금 레벨, S.lvm = {lv, ms:[[통계 키, 목표, 시작 값]]} (미션 시작 때 통계 값을 기준으로 증가분을 셈) */
var LV_MAX=150;
/* 레벨 구간 색: 1~4 · 5~9 · 10~19 · 20~49 · 50~99 · 100~ */
function lvTier(L){L=+L||1;return L>=100?5:L>=50?4:L>=20?3:L>=10?2:L>=5?1:0;}
/* 2.16.0(희성: 레벨 기준 낮게, 30레벨부터 점점 어렵게) */
/* 희성: 서버에 있는 레슨을 다 두 번씩 돌리면 60레벨(전 경로 1회 올킬 약 3.26만 XP → 두 번 6.5만, 60레벨 누적 5.93만) */function lvNeed(L){return Math.max(20,Math.round(12*Math.pow(L,1.2)*(L>=30?Math.pow(L/29,0.8):1)/10)*10);}
function lvBase(L){var t=0;for(var k=1;k<L;k++)t+=lvNeed(k);return t;}
function lvByXp(x){var L=1;while(L<LV_MAX&&x>=lvBase(L+1))L++;return L;}
var LVM={lessons:["레슨 끝내기","개",function(L){return 2+Math.floor(L/3);}],correct:["문제 맞히기","개",function(L){return 20+L*4;}],perfects:["올킬(안 틀리고 끝내기)","번",function(L){return 1+Math.floor(L/8);}],
 reviews:["복습하기","번",function(L){return 1+Math.floor(L/6);}],days:["공부한 날","일",function(L){return 1+Math.floor(L/12);}],adv:["심화·극난도 레슨","개",function(L){return 1+Math.floor(L/10);}]};
/* 미션 목표: 30레벨 전에는 낮게(×0.6), 30부터 점점 늘어 100레벨 무렵 ×2.5 */
function lvMt(k,L){var f=L<30?0.6:Math.min(2.5,0.6*Math.pow(L/29,1.2));return Math.max(1,Math.round(LVM[k][2](L)*f));}
var LVM_ORD=["lessons","correct","reviews","perfects","lessons","correct","adv","days"];
function lvMs(L){var a=[LVM_ORD[L%LVM_ORD.length]];if(L>=10){var b=LVM_ORD[(L*3+1)%LVM_ORD.length];if(b!==a[0])a.push(b);}if(L>=30&&a.indexOf("adv")<0)a.push("adv");return a;}
function lvInit(){fdInit();/* 2.16.1.t21: 도감 NEW 기준을 켤 때 잡음(전엔 도감을 처음 열 때 잡아서, 그 전에 받은 새 피니가 NEW 없이 본 걸로 처리됨) */if(isAdmin()&&!S.admT){S.admT=1;try{setCos("t","x_adm");}catch(e){}}if(S.ulv===undefined||S.ulv===null){S.ulv=lvByXp(S.xp||0);S.lvm=null;}/* 2.16.0: 그때까지 모은 XP만큼의 레벨은 미션을 깬 걸로 침(S.lvX = 그 시점 XP, 동기화 최댓값) */if(typeof S.lvX!=="number")S.lvX=S.xp||0;var Lx=lvByXp(S.lvX);if(Lx>S.ulv){S.ulv=Lx;S.lvm=null;}var mcN=mainCourse()||"";if((myCos().mc||"")!==mcN&&S.badges){if(!S.badges._cos)S.badges._cos={};S.badges._cos.mc=mcN;S.badges._cos.at=Date.now();save();try{pushCos();}catch(e){}}if(myCos().lv!==S.ulv&&typeof setCos==="function"){var cc=S.badges&&S.badges._cos;if(!cc){if(!S.badges)S.badges={};S.badges._cos={};}S.badges._cos.lv=S.ulv;S.badges._cos.at=Date.now();save();try{pushCos();}catch(e){}}if(!S.lvm||S.lvm.lv!==S.ulv){var s=st();S.lvm={lv:S.ulv,ms:lvMs(S.ulv).map(function(k){return [k,lvMt(k,S.ulv),s[k]||0];})};}}
function lvMsProg(m){var v=(st()[m[0]]||0)-m[2];return Math.max(0,Math.min(m[1],v));}
function lvState(){lvInit();var L=S.ulv,b0=lvBase(L),b1=lvBase(L+1),x=S.xp||0,ms=S.lvm.ms.map(function(m){return {k:m[0],n:LVM[m[0]][0],u:LVM[m[0]][1],t:m[1],v:lvMsProg(m)};});
 return {L:L,cur:Math.max(0,x-b0),need:b1-b0,pct:Math.min(100,Math.round(Math.max(0,x-b0)/(b1-b0)*100)),xpOk:x>=b1,ms:ms,msOk:ms.every(function(m){return m.v>=m.t;}),max:L>=LV_MAX};}
function lvReward(L){return 10+L*2;}
function lvCheck(){var s=lvState();if(s.max||!s.xpOk||!s.msOk)return;var L=S.ulv+1,g=lvReward(L);S.ulv=L;S.lvm=null;S.gems+=g;lvInit();save();syncUp();
 whenFree(function(){play("yay");var n=lvState();var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small">레벨 업!</div><div class="lvbig lvi pop lt'+lvTier(L)+'" title="레벨 '+L+'">'+L+'</div>'+(lvTier(L)!==lvTier(L-1)?'<div class="small"><b>레벨 배지 색이 바뀌었어!</b></div>':'')+'<div class="nct" style="color:var(--ink)">💎 +'+g+'</div><div class="small" style="margin:8px 0 2px">다음 레벨까지 '+(n.need)+' XP</div>'+lvMsHTML(n)+'<button class="btn" style="margin-top:12px">좋아!</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();lvCheck();if(TAB==="home")home();else if(TAB==="me")myProfile();};});}
function lvMsHTML(s){return '<div class="lvms">'+s.ms.map(function(m){var ok=m.v>=m.t;return '<div class="lvm'+(ok?" ok":"")+'"><span>🎯 '+esc(m.n)+' '+m.t+m.u+'</span><b>'+(ok?"✅":m.v+' / '+m.t)+'</b></div>';}).join("")+'</div>';}
function lvCard(id){var s=lvState();return '<button class="lvcard" id="'+id+'"><div class="lvtop"><span class="ulvb lvi lt'+lvTier(s.L)+'" title="레벨 '+s.L+'">'+s.L+'</span><span class="small">'+(s.max?'최고 레벨!':s.xpOk?(s.msOk?'레벨 업 준비 완료!':'XP는 다 모았어 · 미션을 깨면 레벨 업'):'다음 레벨까지 '+(s.need-s.cur)+' XP')+'</span></div><div class="bar"><i style="width:'+s.pct+'%"></i></div>'+(s.max?'':lvMsHTML(s))+'</button>';}
function lvSheet(){var s=lvState(),rows=[];for(var L=s.L+1;L<=Math.min(LV_MAX,s.L+5);L++)rows.push('<div class="lvrow"><b>Lv.'+L+'</b><span>누적 '+lvBase(L)+' XP</span><span>'+lvMs(L-1).map(function(k){return LVM[k][0]+' '+lvMt(k,L-1)+LVM[k][1];}).join(" · ")+'</span><span>💎'+lvReward(L)+'</span></div>');
 var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">⭐ 내 레벨</div>'+lvCard("lvx")+'<div class="small" style="margin:10px 2px 6px">레벨이 오를수록 필요한 XP가 늘고 미션도 어려워져. XP를 다 모으고 레벨업 미션까지 깨야 다음 레벨로 올라가.</div><div class="lvtbl">'+rows.join("")+'</div><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};}
/* ===== 2.10 피니 레벨: 단원 피니는 일반 경로 완주 Lv.1 → 심화 완주 Lv.2 → 극난도 완주 Lv.3 ===== */
function pathFull(key){var nd=buildPath(key);return nd.length>0&&pathDone(key)>=nd.length;}
function finMax(id){if(!UNIT_OF[id])return 1;return 1+(buildPath(id+"+").length?1:0)+(buildPath(id+"!").length?1:0);}
function finLvCalc(id){if(!UNIT_OF[id])return (S.fin||{})[id]?1:0;var l=(pathFull(id)||(S.fin||{})[id])?1:0;if(!l)return 0;if(buildPath(id+"+").length&&pathFull(id+"+")){l=2;if(buildPath(id+"!").length&&pathFull(id+"!"))l=3;}return l;}
function finLv(id){return Math.max(finLvCalc(id),(S.finLv||{})[id]||0);}
function finStars(id){var l=finLv(id),m=finMax(id),s="";for(var k=1;k<=m;k++)s+='<i class="'+(k<=l?"on":"")+'">★</i>';return '<span class="fstar">'+s+'</span>';}
function finLvCheck(){if(!S.finLv)S.finLv={};var up=[];finAll().forEach(function(f){if(!UNIT_OF[f.id])return;var l=finLvCalc(f.id),o=S.finLv[f.id]||0;if(l>o){S.finLv[f.id]=l;if(l>=2&&o>=1)up.push([f,l]);}});if(!up.length)return;save();syncUp();
 setTimeout(function(){whenFree(function(){play("yay");var f=up[0][0],l=up[0][1];var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small">🐬 피니 레벨 업!</div><img class="fing pop fl'+l+'" src="'+f.img+'" alt=""><div class="nct" style="color:var(--ink)">'+esc(f.n)+' Lv.'+l+'</div>'+finStars(f.id)+'<div class="small">'+(l===2?'심화 과정을 완주했어!':'극난도 과정까지 완주했어!')+(up.length>1?' (외 '+(up.length-1)+'마리)':'')+'</div><button class="btn" style="margin-top:12px">좋아!</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();};});},3400);}
function finInfo(f){var g=S.fin||{},got=!!g[f.id],unit=!!UNIT_OF[f.id],l=finLv(f.id),m=finMax(f.id),c=unit?COURSES.filter(function(x){return x.id===UNIT_OF[f.id];})[0]:null;
 var desc=unit?esc(c.name.replace(/ ?기말| ?중간/,""))+' · '+esc(f.n)+' 단원을 함께 공부하는 피니야':(f.cat==="ev"?'이벤트 기간에만 만날 수 있는 한정판 피니야':'특별한 조건을 달성하면 나타나는 피니야');
 var why=got?'✅ '+f.need+'(으)로 '+g[f.id]+'에 만났어':'🔒 얻는 방법: '+f.need;
 var steps=unit?[[1,'일반 경로 완주',f.id],[2,'심화 경로 완주',f.id+"+"],[3,'극난도 경로 완주',f.id+"!"]].filter(function(z){return z[0]===1||buildPath(z[2]).length;}).map(function(z){var ok=l>=z[0];return '<div class="lvm'+(ok?" ok":"")+'"><span>Lv.'+z[0]+' · '+z[1]+'</span><b>'+(ok?"✅":Math.min(pathDone(z[2]),buildPath(z[2]).length)+' / '+buildPath(z[2]).length)+'</b></div>';}).join(""):'';
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="fing'+(got?" fl"+l:"")+'" src="'+f.img+'" alt=""'+(got?'':' style="filter:grayscale(1) brightness(.35)"')+'><div class="nct" style="color:var(--ink)">'+(got?esc(f.n):"???")+(got&&unit?' <span class="blv lv'+(l+1)+'">Lv.'+l+'</span>':'')+'</div>'+(unit?finStars(f.id):'')+'<div class="small" style="margin:6px 0">'+desc+'</div><div class="small"><b>'+why+'</b></div>'+(unit?'<div class="lvms" style="text-align:left;margin-top:10px">'+steps+'</div>':'')+(got?'<button class="btn blue" id="fhome" style="margin-top:12px">'+(S.homeFin===f.img?'🏠 지금 홈 피니야 (기본으로 돌리기)':'🏠 홈 화면 피니로 설정')+'</button>':'')+(got?'<button class="btn ghost" id="fpro" style="margin-top:8px">'+(myCos().fin===f.img?'👤 지금 프로필 대표 피니야 (빼기)':'👤 프로필 대표 피니로 설정')+'</button>':'')+'<button class="shx" aria-label="닫기">✕</button></div></div>');
 var fp=sh.querySelector('#fpro');if(fp)fp.onclick=function(e){e.stopPropagation();S.badges=S.badges||{};var c=S.badges._cos=S.badges._cos||{};c.fin=c.fin===f.img?null:f.img;c.at=Date.now();save();if(loggedIn())pushCos();toast(c.fin?'👤 프로필 대표 피니로 정했어 · 친구들도 볼 수 있어':'대표 피니를 뺐어');sh.remove();if(TAB==="me")myProfile();};var fh=sh.querySelector('#fhome');if(fh)fh.onclick=function(e){e.stopPropagation();S.homeFin=S.homeFin===f.img?null:f.img;save();toast(S.homeFin?'🏠 홈 화면 피니를 바꿨어':'기본 피니로 돌렸어');sh.remove();};document.body.appendChild(sh);sh.querySelector(".shx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};}
/* ===== 2.10 꾸미기 아이템 설명: 눌러서 무엇인지·왜 받았는지(어떻게 받는지) 보기 ===== */
var COS_DESC={f:"프로필 사진 둘레를 꾸미는 링이야.",t:"이름 아래에 붙는 칭호야. 친구·리그에도 보여.",bn:"프로필 맨 위를 채우는 배너야.",bg:"프로필 카드 뒤 전체 배경이야."};
function cosWhy(it,tab){var bs=S.badges||{},ok=tab==="t"?(it.sp?it.has:(!it.b||bStored(bs,it.b)>=it.lv)):cosOk(it,bs),r="",p="";
 if(!it.id)return {ok:true,r:"처음부터 쓸 수 있는 기본 모양이야."};
 if(it.ev){var cp=EVENT.cps.filter(function(x){return x.bn===it.id&&tab==="bn"||x.f===it.id&&tab==="f"||x.tt===it.id&&tab==="t";})[0];r="12월 이벤트 '"+EVENT.name+"'"+(cp?" "+cp.t+"("+cp.at+"칸) 쉼터 보상":" 보상");p="지금 "+ev().pos+"칸";}
 else if(tab==="t"&&it.sp){r=it.need+" 달성 보상";}
 else if(it.fin){r="피니 도감 "+it.fin+"마리 모으기 보상";p="지금 "+Object.keys(S.fin||{}).length+"마리";}
 else if(it.sum){r="배지 레벨 합계 "+it.sum+" 달성 보상";p="지금 "+lvSum(bs);}
 else if(it.b){var b=BADGES.filter(function(x){return x.id===it.b;})[0];r="배지 '"+b.n+"' Lv."+it.lv+"("+BLV_N[it.lv]+") 보상 · "+b.u+" "+b.t[it.lv-1]+" 달성";p="지금 "+bVal(it.b);}
 return {ok:ok,r:r,p:p};}
function cosInfo(it,tab,after){var w=cosWhy(it,tab),c=myCos(),on=(c[tab]||"")===(it.id||"");
 var vis=tab==="f"?'<div class="pfhd cosiv">'+frameAv(loggedIn()?S.acc.avatar:null,loggedIn()?S.acc.name:"피","xl",{f:it.id||""})+'</div>':tab==="bn"?'<span class="bnp big bn-'+(it.id||"none")+'"'+(bnImg(it.id)?' style="background:url('+bnImg(it.id)+') center/cover"':'')+'></span>':tab==="bg"?'<span class="bgp big"'+(it.img?' style="background:url('+it.img+') center/cover"':'')+'></span>':'<div class="ttl" style="font-size:18px">'+esc(it.n)+'</div>';
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center">'+vis+'<div class="nct" style="color:var(--ink)">'+esc(it.n)+'</div><div class="small">'+COS_DESC[tab]+'</div><div class="small" style="margin-top:8px"><b>'+(w.ok?"✅ 이렇게 받았어: ":"🔒 얻는 방법: ")+esc(w.r)+'</b>'+(w.p&&!w.ok?'<br>'+esc(w.p):'')+'</div>'+
  (w.ok?(on?'<button class="btn ghost" style="margin-top:12px" disabled>✅ 사용 중</button>':'<button class="btn" id="cap" style="margin-top:12px">적용하기</button>'):'')+'<button class="shx" id="cxi" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);var ap=sh.querySelector("#cap");if(ap)ap.onclick=function(){setCos(tab,it.id||"");sh.remove();toast("적용했어");if(after)after(true);};sh.querySelector("#cxi").onclick=function(){sh.remove();if(after)after(false);};}
function cosFind(tab,id){var lists={f:FRAMES,bn:BANNERS,bg:BGS,t:[{id:"",n:"없음"}].concat(titleList(S.badges||{}))};return lists[tab].filter(function(x){return (x.id||"")===(id||"");})[0];}
function cosSheet(tab,prev){tab=tab||"f";var bs=S.badges||{},c=myCos(),pv=prev||{f:c.f||"",t:c.t||"",bn:c.bn||"",bg:c.bg||""};
 var lists={f:FRAMES,t:[{id:"",n:"없음"}].concat(titleList(bs).filter(function(x){return x.id!=="x_adm"||isAdmin();})),bn:BANNERS,bg:BGS};
 function okOf(it,key){return key==="t"?(it.sp?it.has:(!it.b||bStored(bs,it.b)>=it.lv)):cosOk(it,bs);}
 function needOf(it,key){return key==="t"?(it.sp?it.need:BADGES.filter(function(x){return x.id===it.b;})[0].n+" Lv."+it.lv):cosNeed(it);}
 var name=loggedIn()?S.acc.name:"게스트";
 var h='<div class="sheet"><div class="sh-in cossh"><div class="qt">🎨 프로필 꾸미기</div><div class="cosprev"'+(bgImg(pv.bg)?' style="background:url('+bgImg(pv.bg)+') center/cover"':'')+'><div class="pfcard">'+pfHead(loggedIn()?S.acc.avatar:null,name,"미리보기",pv)+'</div></div>'+
  '<div class="seg costab">'+[["f","링"],["t","칭호"],["bn","배너"],["bg","배경"]].map(function(t){return '<button data-tab="'+t[0]+'" class="'+(tab===t[0]?"on":"")+'">'+t[1]+'</button>';}).join("")+'</div>'+
  '<div class="small" style="margin:4px 2px 8px">배지 레벨 합계 <b>'+lvSum(bs)+'</b> · 눌러서 미리 보고, 설명·받은 이유 확인 후 적용해</div><div class="cosg">'+
  lists[tab].map(function(it){var ok=okOf(it,tab),on=(c[tab]||"")===(it.id||""),pre=(pv[tab]||"")===(it.id||"");
   var vis=tab==="f"?'<span class="fr fr-'+(it.id||"none")+(frImg(it.id)?" img":"")+' sm">'+(frImg(it.id)?'<img class="frimg" src="'+frImg(it.id)+'"'+frSty(it.id)+' alt="">':'')+'<span class="av ph sm">피</span></span>':tab==="bn"?'<span class="bnp bn-'+(it.id||"none")+'"'+(bnImg(it.id)?' style="background:url('+bnImg(it.id)+') center/cover"':'')+'></span>':tab==="bg"?'<span class="bgp"'+(it.img?' style="background:url('+it.img+') center/cover"':'')+'></span>':'';
   return '<button class="cosi'+(on?" on":"")+(pre&&!on?" pre":"")+(ok?"":" lk")+'" data-v="'+(it.id||"")+'" data-ok="'+(ok?1:0)+'">'+vis+'<span class="cn">'+esc(it.n)+'</span>'+(ok?(on?'<span class="cl">✅ 사용 중</span>':''):'<span class="cl">🔒 '+esc(needOf(it,tab))+'</span>')+'</button>';}).join("")+'</div>'+
  '<button class="shx" id="cx" aria-label="닫기">✕</button></div></div>';
 var old=document.querySelector(".sheet.cosw");if(old)old.remove();var sh=$(h);sh.classList.add("cosw");document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();if(TAB==="me")myProfile();};
 sh.querySelectorAll("[data-tab]").forEach(function(b){b.onclick=function(){cosSheet(b.dataset.tab,pv);};});
 sh.querySelectorAll(".cosi").forEach(function(b){b.onclick=function(){var p2=JSON.parse(JSON.stringify(pv));p2[tab]=b.dataset.v;cosSheet(tab,p2);var it=cosFind(tab,b.dataset.v);if(it)cosInfo(it,tab,function(){cosSheet(tab,p2);});};});}
function badgeInfo(id){var b=BADGES.filter(function(x){return x.id===id;})[0];if(!b)return;var v=bVal(id),lv=bStored(S.badges,id);var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="bgw lv'+lv+'"><img class="bgot" src="img/bd/'+id+'.png" alt=""'+(lv?'':' style="filter:grayscale(1);opacity:.5"')+'></div><div class="nct" style="color:var(--ink)">'+b.n+(lv?' <span class="blv lv'+lv+'">Lv.'+lv+' '+BLV_N[lv]+'</span>':'')+'</div><div class="small">'+b.u+' · 지금 <b>'+v+'</b></div><div class="btiers">'+b.t.map(function(t,k){return '<div class="btr'+(v>=t?" ok":"")+'"><span class="blv lv'+(k+1)+'">Lv.'+(k+1)+'</span><span>'+b.u+' '+t+'</span><b>'+(v>=t?"✓":Math.round(Math.min(v,t)/t*100)+"%")+'</b></div>';}).join("")+'</div><button class="btn ghost" style="margin-top:12px">닫기</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();};}
function bindBadges(root){[].forEach.call((root||document).querySelectorAll(".bgrid.mine .bdg"),function(el){el.onclick=function(){badgeInfo(el.dataset.b);};});}
function mainCourseCard(){var cx=(S.wk&&S.wk.cx)||{},mc=mainCourse(),tot=0;Object.keys(cx).forEach(function(k){tot+=cx[k];});
 if(!mc||!tot)return '<div class="mccard"><div class="mch">⭐ 이번 주 주요 과목</div><div class="small">이번 주에 아직 공부한 과목이 없어. 레슨 하나 하면 바로 떠!</div></div>';
 var rows=COURSES.filter(function(c){return !c.soon&&cx[c.id];}).sort(function(a,b){return cx[b.id]-cx[a.id];});
 if(!rows.length)return '<div class="mccard"><div class="mch">⭐ 이번 주 주요 과목</div><div class="small">이번 주에 아직 공부한 과목이 없어. 레슨 하나 하면 바로 떠!</div></div>';var c=rows[0];return '<div class="mccard"><div class="mch">⭐ 이번 주 주요 과목</div><div class="mctop"><span class="mcic">'+c.ic+'</span><span class="mcnm"><b>'+esc(c.name)+'</b><small>이번 주 '+cx[c.id]+' XP · 전체의 '+Math.round(cx[c.id]/tot*100)+'%</small></span></div>'+
 (rows.length>1?'<div class="mcbar">'+rows.map(function(r,k){return '<i style="width:'+(cx[r.id]/tot*100)+'%;background:'+["#f59e0b","#3b8cff","#3fb950","#a855f7","#ef4444"][k%5]+'"></i>';}).join("")+'</div><div class="mcleg">'+rows.map(function(r,k){return '<span><i style="background:'+["#f59e0b","#3b8cff","#3fb950","#a855f7","#ef4444"][k%5]+'"></i>'+esc(r.name)+' '+cx[r.id]+'</span>';}).join("")+'</div>':'')+'</div>';}
function accHTML(){var acc;
 if(loggedIn())acc='<div class="goal"><b>👤 '+esc(S.acc.username)+'</b> <span class="small">로그인됨 · 기록 자동 백업</span>'+
  '<div class="avrow">'+avHTML(S.acc.avatar,S.acc.name,"big")+'<div><button class="mini-btn ok" id="avp">사진 바꾸기</button>'+(S.acc.avatar?'<button class="mini-btn" id="avd">삭제</button>':'')+'<div class="small" style="margin-top:4px">친구들한테만 보여</div></div><input type="file" id="avf" accept="image/*" style="display:none"></div>'+
  '<div class="lbl" style="margin-top:10px">닉네임</div><input class="inp" id="nm" maxlength="12" value="'+esc(S.acc.name)+'">'+
  
  '<button class="btn" id="sv" style="margin-top:12px">저장</button><button class="btn ghost" id="lo">로그아웃</button></div>';
 if(loggedIn())acc+=accEmailHTML();
 else acc='<div class="goal"><b>👤 로그인 안 됨</b><div class="small" style="margin:6px 0 10px">로그인하면 기록이 서버에 백업되고, 폰을 바꿔도 이어서 할 수 있어. 친구 리그도 로그인이 필요해.</div><button class="btn blue" id="li">로그인 / 회원가입</button></div>';
 return acc;}
function bindAcc(el){ var emb=el.querySelector("#emb");if(emb)emb.onclick=function(){emailSheet(function(){if(TAB==="me")myProfile();});};
 if(loggedIn()&&S.acc.hasEm===undefined&&hasServer())rpc("my_account",{p_token:S.acc.token}).then(function(r){if(!r||!loggedIn())return;S.acc.hasEm=!!r.has_email;S.acc.em=r.email||"";save();if(TAB==="me"&&PTAB==="set")myProfile();}).catch(function(){});
 var avp=el.querySelector("#avp");if(avp){var avf=el.querySelector("#avf");avp.onclick=function(){avf.click();};avf.onchange=function(){if(avf.files&&avf.files[0])setAvatar(avf.files[0]);};}
 var avd=el.querySelector("#avd");if(avd)avd.onclick=function(){rpc("set_avatar",{p_token:S.acc.token,p_data:null}).then(function(){S.acc.avatar=null;save();toast("사진을 지웠어");myProfile();}).catch(function(e){toast(e.message);});};
 var li=el.querySelector("#li");if(li)li.onclick=function(){authScreen("login");};
 var lo=el.querySelector("#lo");if(lo)lo.onclick=function(){var t=S.acc.token;try{if(window.Store&&Store.fcmToken&&Store.fcmToken())rpc("push_unregister",{p_token:t,p_endpoint:Store.fcmToken()}).catch(function(){});}catch(e){}if(wpOn())wpOff();rpc("logout",{p_token:t}).catch(function(){});S.acc=null;save();toast("로그아웃했어 (이 폰의 기록은 그대로)");myProfile();};
 var sv=el.querySelector("#sv");if(sv)sv.onclick=function(){var n=el.querySelector("#nm").value.trim(),g=S.acc.league||"";
  rpc("set_profile",{p_token:S.acc.token,p_name:n,p_league:g}).then(function(){S.acc.name=n;S.acc.league=g;save();toast("저장 완료");return pushXP();}).catch(function(e){toast(e.message);});};}
var PTAB="rec";
function myProfile(){TAB="me";var bs=S.badges||{},nb=badgeCount(bs),name=loggedIn()?S.acc.name:"게스트";
 var bgi=bgImg(myCos().bg),h=topbar()+'<div class="home pfpage'+(bgi?' hasbg':'')+'">'+(bgi?'<div class="pfbgfix" style="background-image:url('+bgi+')"></div>':'')+'<div class="pfcard">'+pfHead(loggedIn()?S.acc.avatar:null,name,loggedIn()?'@'+esc(S.acc.username):'로그인하면 친구들이 내 프로필을 볼 수 있어',(lvInit(),myCos()))+'<div class="pfbtns"><button class="mini-btn ok" id="cosb">🎨 꾸미기</button><button class="mini-btn ok" id="fdb">🐬 피니 도감 '+Object.keys(finGot()).length+'/'+finAll().length+'</button></div></div>'+
 '<div class="seg socseg pseg"><button data-pt="rec"'+(PTAB==="rec"?' class="on"':'')+'>📊 기록</button><button data-pt="bdg"'+(PTAB==="bdg"?' class="on"':'')+'>🏆 배지</button><button data-pt="mas"'+(PTAB==="mas"?' class="on"':'')+'>👑 숙련도</button><button data-pt="set"'+(PTAB==="set"?' class="on"':'')+'>⚙️ 프로필 설정</button></div>'+
 (PTAB==="rec"?lvCard("lvp")+'<div class="cards"><div class="card"><div class="k" style="background:#c2410c">스트릭</div><div class="v">🔥'+S.streak+'</div></div><div class="card"><div class="k" style="background:#b45309">총 XP</div><div class="v">'+S.xp+'</div></div><div class="card"><div class="k" style="background:#1d4ed8">이번 주</div><div class="v">'+S.wk.xp+'</div></div></div>'+
 '<div class="cards"><div class="card"><div class="k" style="background:#15803d">올킬</div><div class="v">'+(st().perfects||0)+'</div></div><div class="card"><div class="k" style="background:#4f46e5">레슨</div><div class="v">'+(st().lessons||0)+'</div></div><div class="card"><div class="k" style="background:#0369a1">프리즈</div><div class="v">🧊'+(S.freeze||0)+'</div></div></div>'+
 mainCourseCard():'')+
 (PTAB==="bdg"?'<div class="lbl">🏆 배지 '+nb+' / '+BADGES.length+' <span class="small">눌러서 레벨 조건 보기</span></div>'+badgeGrid(bs,1).replace('class="bgrid"','class="bgrid mine"'):'')+
 (PTAB==="set"?accHTML():'')+
 (PTAB==="mas"?'<div class="lbl">👑 단원 숙련도</div><div class="goal">'+course().units.map(function(u){var m=mastery(u.id);return '<div class="mrow"><span class="mnm">'+esc(u.name.replace(/^주제 /,""))+'</span><span class="qbar"><i style="width:'+m.pct+'%"></i></span><b>Lv.'+m.lv+'</b></div>';}).join("")+'</div>':'')+
 (loggedIn()||PTAB==="set"?'':'<button class="btn" id="lg">로그인하고 기록 지키기</button>')+'</div>';
 var el=mount(h);var lg=el.querySelector("#lg");if(lg)lg.onclick=function(){authScreen("login");};
 el.querySelectorAll("[data-pt]").forEach(function(b){b.onclick=function(){PTAB=b.getAttribute("data-pt");myProfile();};});bindAcc(el);bindBadges(el);el.querySelector("#cosb").onclick=function(){cosSheet();};el.querySelector("#fdb").onclick=function(){finDex();};var lvp=el.querySelector("#lvp");if(lvp)lvp.onclick=lvSheet;
 var cc=myCos(),pc=el.querySelector(".pfcard");[[".pfban","bn"],[".pfhd .fr","f"],[".pfhd .ttl","t"]].forEach(function(z){var e=pc&&pc.querySelector(z[0]);if(!e)return;e.style.cursor="pointer";e.onclick=function(){var it=cosFind(z[1],cc[z[1]]||"");if(it)cosInfo(it,z[1],function(ch){if(ch)myProfile();});};});if(cc.bg){var pg=el.querySelector(".pfpage");}}
function badgeSheet(){var n=badgeCount(S.badges);var sh=$('<div class="sheet"><div class="sh-in"><div class="qt">🏆 내 배지 '+n+' / '+BADGES.length+'</div>'+badgeGrid(S.badges,1).replace('class="bgrid"','class="bgrid mine"')+'<button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);bindBadges(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};}
/* --- 스트릭 마일스톤 --- */
var MS={3:{g:30},7:{g:70,fz:1},14:{g:100},30:{g:200,fz:1},50:{g:300},100:{g:500,fz:2}};
function milestone(){var m=MS[S.streak];if(!m)return;if(!S.ms)S.ms={};if(S.ms[S.streak])return;S.ms[S.streak]=today();S.gems+=m.g;nfAdd("e","ms"+S.streak,"🔥 "+S.streak+"일 연속 달성 보상","💎 +"+m.g+(m.fz?" · 프리즈 +"+m.fz:""));if(m.fz)S.freeze=Math.min(2,(S.freeze||0)+m.fz);save();syncUp();
 setTimeout(function(){var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="msn pop">🔥 '+S.streak+'</div><img class="mascot pop" src="img/finny_cheer.png" alt=""><div class="nct" style="color:#ea580c">'+S.streak+'일 연속 달성!</div><div class="bubble solo">대박… '+S.streak+'일 동안 하루도 안 빠졌어. 피니가 선물 줄게 🎁</div><div class="nct">'+icon("gem","ti")+'+'+m.g+(m.fz?' · '+icon("freeze","ti")+' 프리즈 +'+m.fz:'')+'</div><button class="btn" id="sh2">자랑하기</button><button class="btn ghost" id="cx">좋아!</button></div></div>');
  document.body.appendChild(sh);play("yay");sh.querySelector("#cx").onclick=function(){sh.remove();};sh.querySelector("#sh2").onclick=function(){sh.remove();shareCard({title:S.streak+"일 연속 학습!",lines:["🔥 "+S.streak+"일 동안 매일 공부","⭐ 누적 "+S.xp+" XP"],mood:"cheer"});};},1500);}
/* --- 공유 이미지 --- */
function shareCard(o){var c=document.createElement("canvas");c.width=1080;c.height=1350;var g=c.getContext("2d");var gr=g.createLinearGradient(0,0,0,1350);gr.addColorStop(0,"#3B8CFF");gr.addColorStop(1,"#6366F1");g.fillStyle=gr;g.fillRect(0,0,1080,1350);
 g.fillStyle="rgba(255,255,255,.12)";for(var i=0;i<14;i++){g.beginPath();g.arc((i*173)%1080,(i*311)%1350,40+(i*37)%90,0,7);g.fill();}
 function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
 g.fillStyle="#fff";rr(80,520,920,640,48);g.fill();
 if(o._noimg){g.font="260px sans-serif";g.textAlign="center";g.fillText("🐬",540,420);fin();}else{var im=new Image();im.onload=function(){g.drawImage(im,340,120,400,400);fin();};im.onerror=fin;im.src="img/finny_"+(o.mood||"cheer")+".png";}
 function fin(){g.textAlign="center";g.fillStyle="#1f2328";g.font="900 84px sans-serif";g.fillText(o.title,540,660);g.font="700 54px sans-serif";g.fillStyle="#374151";(o.lines||[]).forEach(function(l,k){g.fillText(l,540,790+k*90);});
  g.fillStyle="#fff";g.font="900 64px sans-serif";g.fillText("내신돌고래 🐬",540,1240);g.font="600 40px sans-serif";g.fillText("naesindolphin.co.kr",540,1300);
  var d;try{d=c.toDataURL("image/png");}catch(e){if(!o._noimg){o._noimg=1;shareCard(o);}return;}
  try{if(window.Store&&Store.shareImage&&Store.shareImage(d.split(",")[1]))return;}catch(e){}
  c.toBlob(function(b){var f=new File([b],"naesin-dolphin.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:"내신돌고래"}).catch(function(){});return;}
   var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="qt">📸 길게 눌러서 저장/공유</div><img src="'+d+'" style="width:100%;border-radius:16px"><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};},"image/png");}}
/* --- 힌트 --- */
function useHint(){if(!L||L.state!=="ask"||L.exam)return;var x=L.q[L.i];if(L.hinted){toast("힌트는 문제당 한 번!");return;}if(!(S.hintN>0)&&S.gems<30){toast("보석이 부족해 💎 (힌트 30개)");return;}
 if(x.t==="mcq"){var bs=[].slice.call(document.querySelectorAll(".opt")).filter(function(b){return b.textContent!==x.o[x.a]&&!b.disabled;});var b=bs[Math.floor(Math.random()*bs.length)];if(!b)return;b.disabled=true;b.classList.add("gone");if(b.classList.contains("sel")){b.classList.remove("sel");L.sel=null;document.getElementById("chk").disabled=true;}}
 else if(x.t==="cloze"){var cs=[].slice.call(document.querySelectorAll(".cchip2")).filter(function(b){return b.textContent!==x.a&&!b.disabled;});var c2=cs[Math.floor(Math.random()*cs.length)];if(!c2)return;c2.disabled=true;c2.classList.add("gone");}
 else if(x.t==="fill"||x.t==="type"){L.inp.placeholder="첫 글자: "+String(x.a).charAt(0)+"…";toast("💡 첫 글자는 '"+String(x.a).charAt(0)+"'");}
 else if(x.t==="bogi"){var k0=Math.floor(Math.random()*x.st.length);toast("💡 "+BG[k0]+"은(는) "+(x.a.indexOf(k0)>=0?"옳아 ⭕":"틀려 ❌"));}
 else if(x.t==="calc"){toast("💡 "+(x.hn||("답은 "+String(fmtNum(x.a)).length+"자리 표기야")));}
 else if(x.t==="sort"){var miss=[].slice.call(document.querySelectorAll(".srow")).filter(function(r){return L.ssel[+r.dataset.k]!==x.c[+r.dataset.k];});if(!miss.length){toast("이미 다 맞게 골랐어!");return;}var r0=miss[0],k1=+r0.dataset.k;r0.querySelectorAll(".scat")[x.c[k1]].click();toast("💡 하나 채워 줬어");}
 else if(x.t==="drag"){var mk=-1;for(var z=0;z<x.it.length;z++)if(L.dpos[z]!==x.c[z]){mk=z;break;}if(mk<0){toast("이미 다 맞게 넣었어!");return;}L.dpos[mk]=x.c[mk];drawDrag();toast("💡 하나 넣어 줬어");}
 else if(x.t==="build"){var want=x.a,got=L.bp.map(function(k){return L.btk[k];}),p0=0;while(p0<got.length&&got[p0]===want[p0])p0++;if(p0>=want.length){toast("이미 맞게 조립했어!");return;}L.bp=L.bp.slice(0,p0);var nk=-1;for(var z=0;z<L.btk.length;z++)if(L.btk[z]===want[p0]&&L.bp.indexOf(z)<0){nk=z;break;}if(nk>=0)L.bp.push(nk);drawBuild();toast("💡 앞부분을 맞춰 줬어");}
 else if(x.t==="ox"){toast("O/X는 힌트가 없어!");return;}
 else{toast("이 유형은 힌트가 없어");return;}
 L.hinted=1;if(S.hintN>0)S.hintN--;else S.gems-=30;save();var hb=document.getElementById("hint");if(hb){hb.innerHTML=hintLbl();hb.disabled=true;}}
// 2.16.1.t31 힌트 버튼 글자: 갖고 있으면 보유 개수, 없으면 보석 가격
function hintLbl(){var n=S.hintN||0;return n>0?'💡<b class="hn">×'+n+'</b>':'💡<span class="hp">'+icon("gem","ti")+'30</span>';}
/* --- 사진 크롭 --- */
function cropSheet(src,done){var im=new Image();im.onload=function(){var V=280,sc0=V/Math.min(im.width,im.height),z=1,ox=0,oy=0;
 var sh=$('<div class="sheet"><div class="sh-in" style="align-items:center"><div class="qt">✂️ 사진 맞추기</div><div class="small">드래그로 위치 · 슬라이더로 확대</div><div class="cropw"><canvas id="cv" width="'+V+'" height="'+V+'"></canvas><div class="cropmask"></div></div><input type="range" id="zm" min="1" max="4" step="0.01" value="1" style="width:260px"><button class="btn" id="ok">이걸로 할래</button><button class="shx" id="cx" aria-label="취소">✕</button></div></div>');
 document.body.appendChild(sh);var cv=sh.querySelector("#cv"),g=cv.getContext("2d");
 function clamp(){var s=sc0*z,w=im.width*s,h=im.height*s;ox=Math.min(0,Math.max(V-w,ox));oy=Math.min(0,Math.max(V-h,oy));}
 function draw(){clamp();var s=sc0*z;g.fillStyle="#fff";g.fillRect(0,0,V,V);g.drawImage(im,ox,oy,im.width*s,im.height*s);}
 ox=(V-im.width*sc0)/2;oy=(V-im.height*sc0)/2;draw();
 var drag=null;cv.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,ox:ox,oy:oy};cv.setPointerCapture(e.pointerId);});
 cv.addEventListener("pointermove",function(e){if(!drag)return;ox=drag.ox+e.clientX-drag.x;oy=drag.oy+e.clientY-drag.y;draw();});
 cv.addEventListener("pointerup",function(){drag=null;});
 sh.querySelector("#zm").oninput=function(){var nz=+this.value,c=V/2,s0=sc0*z,s1=sc0*nz;ox=c-(c-ox)*s1/s0;oy=c-(c-oy)*s1/s0;z=nz;draw();};
 sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelector("#ok").onclick=function(){var o=document.createElement("canvas");o.width=128;o.height=128;o.getContext("2d").drawImage(cv,0,0,V,V,0,0,128,128);var q=0.85,d=o.toDataURL("image/jpeg",q);while(d.length>38000&&q>0.3){q-=0.15;d=o.toDataURL("image/jpeg",q);}sh.remove();done(d);};};
 im.onerror=function(){toast("사진을 못 읽었어");};im.src=src;}
/* --- 친구 프로필 --- */
function profileSheet(pid){var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small" style="padding:30px">불러오는 중…</div></div></div>');document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};
 rpc("get_profile",{p_token:S.acc.token,p_other:pid}).then(function(p){var live=p.last===today()||p.last===(function(){var y=new Date();y.setDate(y.getDate()-1);return fmtDay(y);})();var stk=live?p.streak:0;
  var fb=bgImg(((p.badges||{})._cos||{}).bg);if(fb){sh.querySelector(".sh-in").style.background="url("+fb+") top center/cover";}sh.querySelector(".sh-in").innerHTML='<div class="pfcard">'+pfHead(p.avatar,p.name,'@'+esc(p.username)+' · '+esc(p.since)+' 가입',(p.badges||{})._cos)+'</div>'+
  '<div class="cards"><div class="card"><div class="k" style="background:#c2410c">스트릭</div><div class="v">🔥'+stk+'</div></div><div class="card"><div class="k" style="background:#b45309">총 XP</div><div class="v">'+p.xp+'</div></div><div class="card"><div class="k" style="background:#15803d">공부한 날</div><div class="v">'+p.days+'</div></div></div>'+
  (function(){var mc=((p.badges||{})._cos||{}).mc,co=mc&&COURSES.filter(function(c){return c.id===mc;})[0];return co?'<div class="goal small" style="text-align:left">⭐ 이번 주 주요 과목 <b>'+co.ic+' '+esc(co.name)+'</b></div>':'';})()+(p.fs?'<div class="goal small">🔥 우리 친구 스트릭 <b>'+p.fs+'일</b></div>':'')+'<div class="lbl" style="text-align:left">🏆 배지 '+badgeCount(p.badges)+' / '+BADGES.length+'</div>'+badgeGrid(p.badges)+
  (pid===S.acc.id?'':(!p.rel||p.rel==="friend")?'<button class="btn blue" id="pk">👉 찌르기</button>':p.rel==="outgoing"?'<button class="btn" disabled>친구 신청 보냈어</button>':p.rel==="incoming"?'<button class="btn" id="fra">🤝 친구 신청 받기</button>':'<button class="btn" id="frq">➕ 친구 신청</button>')+'<button class="shx" id="cx" aria-label="닫기">✕</button>';
  sh.querySelector("#cx").onclick=function(){sh.remove();};var frq=sh.querySelector("#frq")||sh.querySelector("#fra");if(frq)frq.onclick=function(){frq.disabled=true;rpc("friend_request",{p_token:S.acc.token,p_username:p.username}).then(function(r){toast(r==="accepted"?"🤝 "+p.name+"랑 친구가 됐어!":"친구 신청을 보냈어");frq.textContent=r==="accepted"?"친구가 됐어":"친구 신청 보냈어";}).catch(function(e){frq.disabled=false;toast(e.message);});};var pk=sh.querySelector("#pk");if(pk)pk.onclick=function(){rpc("poke",{p_token:S.acc.token,p_to:pid}).then(function(){toast("👉 "+p.name+"를 찔렀어!");pk.disabled=true;}).catch(function(e){toast(e.message);});};})
 .catch(function(e){sh.querySelector(".sh-in").innerHTML='<div class="goal">'+esc(e.message)+'</div><button class="shx" id="cx" aria-label="닫기">✕</button>';sh.querySelector("#cx").onclick=function(){sh.remove();};});}
/* --- 공지 --- */
function checkNotice(){if(!hasServer())return;rpc("app_notice",{}).then(function(n){if(!n||!n.id)return;nfAdd("n","nt"+n.id,n.title,n.body,{rd:S.noticeSeen===n.id});if(S.noticeSeen===n.id)return;whenFree(function(){
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="small">📢 공지</div><div class="nct" style="color:var(--ink)">'+esc(n.title)+'</div>'+(n.body?'<div class="bubble solo" style="text-align:left;white-space:pre-wrap">'+esc(n.body)+'</div>':'')+(n.reward&&n.reward.kind?'<div class="ntrw">🎁 모두에게 '+(GK[n.reward.kind]||{ic:""}).ic+' '+(GK[n.reward.kind]||{n:n.reward.kind}).n+' '+n.reward.amount+((GK[n.reward.kind]||{}).u||"")+'</div>':'')+'<button class="btn" id="cx">'+(n.reward&&n.reward.kind?(loggedIn()?"보상 받기":"확인 (로그인하면 받을 수 있어)"):"확인")+'</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){S.noticeSeen=n.id;nfRead("nt"+n.id);save();sh.remove();if(n.reward&&n.reward.kind&&loggedIn()&&!(S.ntc&&S.ntc[n.id]))rpc("claim_notice",{p_token:S.acc.token,p_id:n.id}).then(function(r){S.ntc=S.ntc||{};S.ntc[n.id]=1;save();if(r&&r.kind){applyGrant(r);save();syncUp();grantPopup([{kind:r.kind,amount:r.amount,note:"공지 보상"}]);}}).catch(function(){});};});}).catch(function(){});}
/* --- 관리자 --- */
function adminGrantUI(ab,mode){mode=mode||"one";var sel={};
 ab.innerHTML='<div class="seg" id="gmd" style="margin-bottom:8px"><button data-m="one" class="'+(mode==="one"?"on":"")+'">한 명</button><button data-m="pick" class="'+(mode==="pick"?"on":"")+'">골라서</button><button data-m="all" class="'+(mode==="all"?"on":"")+'">전체</button></div><div class="goal">'+
  (mode==="one"?'<div class="lbl">아이디</div><input class="inp" id="gu" autocapitalize="off">':mode==="pick"?'<div class="lbl">검색 (아이디·닉네임)</div><div class="amt"><input class="inp" id="gq" autocapitalize="off"><button class="mini-btn" id="gqs">찾기</button></div><div id="gql" class="gql"></div><div class="small" id="gqn">선택 0명</div>':'<div class="bubble solo">가입한 <b>모든 사람</b>에게 지급해. 앱을 켜면 팝업으로 떠.</div>')+
  '<div class="lbl">종류</div><div class="chips" id="gk">'+Object.keys(GK).map(function(k,i){return '<button class="cchip2'+(i===0?" sel":"")+'" data-k="'+k+'">'+GK[k].ic+' '+GK[k].n+(GK[k].u?'('+GK[k].u+')':'')+'</button>';}).join("")+'</div>'+
  '<div class="lbl">개수 <span class="small">마이너스(-)면 압수</span></div><div class="amt"><button class="mini-btn" id="sg">±</button><input class="inp" id="gn" type="number" value="100"></div><div class="lbl">메모 (받는 사람 팝업에 보임)</div><input class="inp" id="gm" maxlength="40" placeholder="예: 이벤트 보상"><button class="btn" id="gs" style="margin-top:10px">지급하기</button></div>';
 ab.querySelectorAll("#gmd [data-m]").forEach(function(b){b.onclick=function(){adminGrantUI(ab,b.dataset.m);};});
 var kind="gems";ab.querySelectorAll("#gk .cchip2").forEach(function(b){b.onclick=function(){ab.querySelectorAll("#gk .cchip2").forEach(function(z){z.classList.remove("sel");});b.classList.add("sel");kind=b.getAttribute("data-k");};});
 ab.querySelector("#sg").onclick=function(){var i=ab.querySelector("#gn");i.value=-(+i.value||0);};
 function cnt(){var q=ab.querySelector("#gqn");if(q)q.textContent="선택 "+Object.keys(sel).length+"명"+(Object.keys(sel).length?" · "+Object.keys(sel).map(function(u){return "@"+u;}).join(" "):"");}
 var qs=ab.querySelector("#gqs");if(qs)qs.onclick=function(){var q=ab.querySelector("#gq").value.trim(),l=ab.querySelector("#gql");l.innerHTML='<div class="small">찾는 중…</div>';
  rpc("admin_find_accounts",{p_token:S.acc.token,p_q:q}).then(function(r){l.innerHTML=(r||[]).map(function(a){return '<label class="tchk"><input type="checkbox" data-u="'+esc(a.username)+'"'+(sel[a.username]?" checked":"")+'><span>'+esc(a.name)+' <span class="small">@'+esc(a.username)+'</span></span></label>';}).join("")||'<div class="small">없어</div>';
   l.querySelectorAll("[data-u]").forEach(function(c){c.onchange=function(){if(c.checked)sel[c.dataset.u]=1;else delete sel[c.dataset.u];cnt();};});})
  .catch(function(e){l.innerHTML='<div class="small">'+esc(/function|404|schema/i.test(e.message)?"서버 업데이트(v30) 후에 쓸 수 있어":e.message)+'</div>';});};
 ab.querySelector("#gs").onclick=function(){var n=parseInt(ab.querySelector("#gn").value,10),note=ab.querySelector("#gm").value.trim(),m=GK[kind];if(!n){toast("개수(0 말고) 확인!");return;}
  if(mode==="one"){var u=ab.querySelector("#gu").value.trim().replace(/^@/,"");if(!u){toast("아이디를 넣어줘");return;}
   rpc("admin_grant2",{p_token:S.acc.token,p_username:u,p_kind:kind,p_amount:n,p_note:note}).then(function(){toast(m.ic+" "+m.n+" "+(n>0?"+":"")+n+" → @"+u+" 완료");}).catch(function(e){toast(e.message);});return;}
  var us=mode==="all"?null:Object.keys(sel);if(us&&!us.length){toast("받을 사람을 골라줘");return;}
  confirmBox(mode==="all"?"전체에게 "+m.n+" "+n+" 지급할까?":us.length+"명에게 "+m.n+" "+n+" 지급할까?",function(){
   rpc("admin_grant_bulk",{p_token:S.acc.token,p_usernames:us,p_kind:kind,p_amount:n,p_note:note}).then(function(c){toast(m.ic+" "+c+"명에게 지급 완료");}).catch(function(e){toast(/function|404|schema/i.test(e.message)?"서버 업데이트(v30) 후에 쓸 수 있어":e.message);});});};}
/* 2.17.2.t2: 닉네임 검열 — 아이디·닉네임으로 찾아서 '바른닉네임NN'(다음 번호)으로 바꿈 (server v38 admin_nick_fix) */
function adminNickUI(ab){ab.innerHTML='<div class="goal"><div class="small" style="margin-bottom:6px">이상한 닉네임을 <b>바른닉네임01, 02…</b> 다음 번호로 바꿔. 본인은 앱을 다시 켜면 바뀐 이름이 보여.</div><div class="lbl">검색 (아이디·닉네임, 비우면 최근 가입)</div><div class="amt"><input class="inp" id="nq" autocapitalize="off"><button class="mini-btn" id="nqs">찾기</button></div><div id="nql" class="gql"></div></div>';
 var l=ab.querySelector("#nql"),inp=ab.querySelector("#nq");
 function find(){l.innerHTML='<div class="small">찾는 중…</div>';rpc("admin_find_accounts",{p_token:S.acc.token,p_q:inp.value.trim().replace(/^@/,"")}).then(function(r){
   l.innerHTML=(r||[]).map(function(a){return '<div class="ntrow"><span>'+esc(a.name)+' <span class="small">@'+esc(a.username)+'</span></span><button class="mini-btn" data-nf="'+esc(a.username)+'" data-nm="'+esc(a.name)+'">바른닉네임으로</button></div>';}).join("")||'<div class="small">없어</div>';
   l.querySelectorAll("[data-nf]").forEach(function(b){b.onclick=function(){var u=b.dataset.nf;confirmBox("'"+b.dataset.nm+"'(@"+u+") 닉네임을 바른닉네임으로 바꿀까?",function(){
    rpc("admin_nick_fix",{p_token:S.acc.token,p_username:u}).then(function(nm){toast("@"+u+" → "+nm);find();}).catch(function(e){toast(/function|404|schema/i.test(e.message)?"서버 업데이트(v38) 후에 쓸 수 있어":e.message);});});};});})
  .catch(function(e){l.innerHTML='<div class="small">'+esc(e.message)+'</div>';});}
 ab.querySelector("#nqs").onclick=find;inp.onkeydown=function(e){if(e.key==="Enter")find();};find();}
function confirmBox(msg,ok){var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="nct" style="color:var(--ink)">'+esc(msg)+'</div><button class="btn" id="cy">응</button><button class="btn ghost" id="cn">아니</button></div></div>');document.body.appendChild(sh);sh.querySelector("#cy").onclick=function(){sh.remove();ok();};sh.querySelector("#cn").onclick=function(){sh.remove();};}

function couponSheet(){var sh=$('<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct" style="color:var(--ink)">🎁 쿠폰 입력</div><div class="small" style="margin:4px 0 10px">이벤트·공지에서 받은 쿠폰 코드를 넣어 줘</div><input class="inp" id="cpi" maxlength="24" placeholder="예: WINTER2026" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase;letter-spacing:1px"><div class="small" id="cpm" style="min-height:18px;margin-top:6px"></div><button class="btn" id="cpg" style="margin-top:6px">받기</button></div></div>');document.body.appendChild(sh);
 var close=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)close();};sh.querySelector(".shx").onclick=close;var inp=sh.querySelector("#cpi"),msg=sh.querySelector("#cpm"),go=sh.querySelector("#cpg");setTimeout(function(){try{inp.focus();}catch(e){}},50);
 if(!loggedIn()||!hasServer()){msg.textContent="로그인하면 쿠폰을 쓸 수 있어";go.textContent="로그인하러 가기";go.onclick=function(){close();authScreen("login");};return;}
 var busy=false;function send(){var c=inp.value.replace(/\s/g,"").toUpperCase();if(c.length<4){msg.textContent="코드를 다시 확인해 줘";return;}if(busy)return;busy=true;go.disabled=true;msg.textContent="확인하는 중…";
  rpc("redeem_coupon",{p_token:S.acc.token,p_code:c}).then(function(r){busy=false;go.disabled=false;var rw=(r&&r.rewards)||[];close();play("yay");
   var t=rw.map(function(g){var m=GK[g.kind]||{ic:"🎁",n:g.kind};return m.ic+" "+m.n+" "+g.amount+(m.u||"");}).join(" · ");toast("🎁 쿠폰 사용! "+t);claimGrants();})
  .catch(function(e){busy=false;go.disabled=false;msg.textContent=v31Err(e);});}
 go.onclick=send;inp.onkeydown=function(e){if(e.key==="Enter")send();};}
function adminCouponUI(ab){ab.innerHTML='<div class="goal"><div class="lbl">쿠폰 코드 (영문 대문자·숫자·한글·하이픈 4~20자)</div><input class="inp" id="cc" maxlength="20" style="text-transform:uppercase"><div class="lbl">보상 (최대 3개)</div>'+[0,1,2].map(function(i){return '<div class="amt"><select class="selbox" id="ck'+i+'"><option value="">'+(i?'없음':'선택')+'</option>'+Object.keys(GK).map(function(k){return '<option value="'+k+'"'+(!i&&k==="gems"?" selected":"")+'>'+GK[k].ic+' '+GK[k].n+(GK[k].u?'('+GK[k].u+')':'')+'</option>';}).join("")+'</select><input class="inp" id="ca'+i+'" type="number" value="'+(i?'':'300')+'" style="width:110px"></div>';}).join("")+'<div class="lbl">받을 때 보이는 문구</div><input class="inp" id="cn" maxlength="30" placeholder="예: 겨울방학 선물"><div class="lbl">선착순 인원 (비우면 제한 없음) · 기간(일, 비우면 무기한)</div><div class="amt"><input class="inp" id="cm" type="number" placeholder="인원" style="width:110px"><input class="inp" id="cd" type="number" placeholder="일" style="width:110px"></div><button class="btn" id="cs" style="margin-top:10px">쿠폰 만들기</button></div><div id="cl"><div class="small" style="padding:8px">불러오는 중…</div></div>';
 function list(){rpc("admin_coupons",{p_token:S.acc.token}).then(function(r){var el=ab.querySelector("#cl");el.innerHTML=(r&&r.length)?r.map(function(c){var rw=(c.rewards||[]).map(function(g){var m=GK[g.kind]||{ic:"",n:g.kind};return m.ic+g.amount;}).join(" ");return '<div class="wn"><div class="wnm"><b>'+esc(c.code)+'</b>'+(c.active?'':' · 꺼짐')+' · 사용 '+c.used+(c.max?'/'+c.max:'')+(c.exp?' · '+esc(String(c.exp).slice(5,10))+'까지':'')+'</div><div class="wnq">'+esc(rw)+(c.note?' · '+esc(c.note):'')+'</div>'+(c.active?'<button class="mini-btn" data-off="'+esc(c.code)+'">끄기</button>':'')+'</div>';}).join(""):'<div class="goal small">만든 쿠폰 없음</div>';
  el.querySelectorAll("[data-off]").forEach(function(b){b.onclick=function(){rpc("admin_coupon_off",{p_token:S.acc.token,p_code:b.getAttribute("data-off")}).then(list).catch(function(e){toast(e.message);});};});}).catch(function(e){ab.querySelector("#cl").innerHTML='<div class="goal small">'+esc(v31Err(e))+'</div>';});}
 ab.querySelector("#cs").onclick=function(){var code=ab.querySelector("#cc").value.replace(/\s/g,"").toUpperCase(),rw=[];[0,1,2].forEach(function(i){var k=ab.querySelector("#ck"+i).value,n=parseInt(ab.querySelector("#ca"+i).value,10);if(k&&n>0)rw.push({kind:k,amount:n});});
  if(code.length<4){toast("코드는 4자 이상");return;}if(!rw.length){toast("보상을 하나 이상 넣어 줘");return;}var mx=parseInt(ab.querySelector("#cm").value,10),dy=parseInt(ab.querySelector("#cd").value,10);
  rpc("admin_coupon_save",{p_token:S.acc.token,p_code:code,p_rewards:rw,p_note:ab.querySelector("#cn").value.trim(),p_max:mx>0?mx:null,p_days:dy>0?dy:null}).then(function(k){toast("🎁 쿠폰 "+k+" 만들었어");list();}).catch(function(e){toast(v31Err(e));});};
 list();}
function adminPage(tab){tab=tab||"rep";if(!isAdmin())return;
 var h=topbar()+'<div class="home"><div class="pagehd"><button class="back" id="bk">←</button><b>🛠 관리자</b><span class="small" id="ast"></span></div><div class="seg"><button data-a="rep" class="'+(tab==="rep"?"on":"")+'">🚩 신고</button><button data-a="gem" class="'+(tab==="gem"?"on":"")+'">💎 지급</button><button data-a="not" class="'+(tab==="not"?"on":"")+'">📢 공지</button><button data-a="cpn" class="'+(tab==="cpn"?"on":"")+'">🎁 쿠폰</button><button data-a="nk" class="'+(tab==="nk"?"on":"")+'">🙊 닉네임</button></div><div id="ab"></div></div>';
 var el=mount(h),ab=el.querySelector("#ab");el.querySelector("#bk").onclick=settings;el.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){adminPage(b.getAttribute("data-a"));};});
 rpc("admin_stats",{p_token:S.acc.token}).then(function(s){el.querySelector("#ast").textContent="가입 "+s.accounts+" · 오늘 "+s.today+" · 7일 "+s.week;}).catch(function(e){toast(e.message);});
 if(tab==="rep"){ab.innerHTML='<div class="small" style="padding:10px">불러오는 중…</div>';
  /* v29: 신고 판정(맞는 신고/이상한 신고). 판정 5건 이상 중 이상한 신고 70% 이상이면 서버가 2주 신고 정지. v29 전이면 예전 목록·처리 완료만 */
  rpc("admin_reports2",{p_token:S.acc.token}).then(function(r){return {rows:r,v2:true};},function(){return rpc("admin_reports",{p_token:S.acc.token}).then(function(r){return {rows:r,v2:false};});}).then(function(o){var rows=o.rows||[];
   ab.innerHTML=(o.v2?'<div class="small" style="padding:4px 2px 8px">판정한 신고가 5건 이상이고 그중 \'이상한 신고\'가 70% 이상이면 그 사람은 2주 동안 신고 정지</div>':'')+(rows.length?rows.map(function(r){var st=o.v2&&r.who!=="(비로그인)"?' · 판정 '+(+r.ok_n + +r.bad_n)+'건 중 이상 '+r.bad_n+'건'+(r.ban_until?' · 🚫 '+String(r.ban_until).slice(5,10)+'까지 정지':''):'';
    return '<div class="wn"><div class="wnm">'+esc(r.reason)+' · @'+esc(r.who)+' · v'+esc(r.app_ver)+' · '+esc(String(r.at).slice(5,16).replace("T"," "))+esc(st)+'</div><div class="wnq">'+esc(r.msg)+'</div><div class="small">'+esc(r.target)+'</div>'+
     (o.v2?'<button class="mini-btn ok" data-vd="ok" data-id="'+r.id+'">✅ 맞는 신고</button> <button class="mini-btn" data-vd="bad" data-id="'+r.id+'">🚫 이상한 신고</button> ':'')+'<button class="mini-btn" data-res="'+r.id+'">처리만</button></div>';}).join(""):'<div class="goal small">새 신고 없음 👍</div>');
   ab.querySelectorAll("[data-res]").forEach(function(b){b.onclick=function(){rpc("admin_resolve",{p_token:S.acc.token,p_id:+b.getAttribute("data-res")}).then(function(){adminPage("rep");}).catch(function(e){toast(e.message);});};});
   ab.querySelectorAll("[data-vd]").forEach(function(b){b.onclick=function(){rpc("admin_verdict",{p_token:S.acc.token,p_id:+b.getAttribute("data-id"),p_verdict:b.getAttribute("data-vd")}).then(function(bu){if(bu)toast("이 사람은 "+String(bu).slice(5,10)+"까지 신고 정지");adminPage("rep");}).catch(function(e){toast(e.message);});};});}).catch(function(e){ab.innerHTML='<div class="goal">'+esc(e.message)+'</div>';});}
 else if(tab==="gem")adminGrantUI(ab);
 else if(tab==="cpn")adminCouponUI(ab);
 else if(tab==="nk")adminNickUI(ab);
 else{ab.innerHTML='<div class="goal"><div class="lbl">제목</div><input class="inp" id="nt" maxlength="40"><div class="lbl">내용</div><textarea class="inp" id="nb" rows="5" maxlength="500"></textarea><div class="lbl">전체 보상 (선택)</div><div class="amt"><select class="selbox" id="nk"><option value="">보상 없음</option>'+Object.keys(GK).filter(function(k){return k!=="streak";}).map(function(k){return '<option value="'+k+'">'+GK[k].ic+' '+GK[k].n+(GK[k].u?'('+GK[k].u+')':'')+'</option>';}).join("")+'</select><input class="inp" id="na" type="number" value="100" style="width:110px"></div><div class="small">공지를 닫을 때 로그인한 사람마다 한 번씩 받아</div><button class="btn" id="ns" style="margin-top:10px">공지 올리기</button><button class="btn ghost" id="nr">공지 내리기</button><div class="small" style="margin-top:6px">앱 켤 때 한 번씩 떠. 새로 올리면 다시 떠.</div></div>';
  ab.querySelector("#ns").onclick=function(){var t=ab.querySelector("#nt").value.trim();if(!t){toast("제목을 넣어줘");return;}var nk=ab.querySelector("#nk").value,na=parseInt(ab.querySelector("#na").value,10)||0,bd=ab.querySelector("#nb").value;
   (nk&&na>0?rpc("admin_notice2",{p_token:S.acc.token,p_title:t,p_body:bd,p_kind:nk,p_amount:na}).catch(function(e){if(/admin_notice2|function|404|schema/i.test(e.message))throw new Error("서버 업데이트(v30) 전이라 보상 공지는 아직 안 돼");throw e;}):rpc("admin_notice",{p_token:S.acc.token,p_title:t,p_body:bd})).then(function(){toast("📢 공지 올렸어"+(nk&&na>0?" (보상 포함)":""));}).catch(function(e){toast(e.message);});};
  ab.querySelector("#nr").onclick=function(){rpc("admin_notice",{p_token:S.acc.token,p_title:"",p_body:""}).then(function(){toast("공지 내렸어");}).catch(function(e){toast(e.message);});};}}
/* --- 콤보 피니 --- */
var COMBO_FIN=["img/finny_cheer.png","img/fin/x_star.png","img/fin/x_trophy.png","img/fin/x_music.png","img/finny_wave.png"];
/* 2.16.1.t3 디자인 회의(브레인라이팅 48개 → 심사 5명): 콤보 색 온도 계단 0~2 파랑 · 3~5 금 · 6~9 주황 · 10+ 진주황, 계단 오를 때만 한 번 빛남(색 말고 칩 모양 ●■★도) */
/* 피로 감쇠: 한 번에 오래 하면(활성 시간, 5분 쉬면 다시 셈) 25분부터 장식 줄임, 45분부터 장식 거의 끔. 판정·콤보 색·목표 막대는 그대로. 밤(21~7시)엔 주황 낮춤 */
var FXT={t0:Date.now(),last:Date.now()};
document.addEventListener("pointerdown",function(){var n=Date.now();if(n-FXT.last>300000)FXT.t0=n;FXT.last=n;},true);
function fxMin(){var n=Date.now();if(n-FXT.last>300000){FXT.t0=n;FXT.last=n;}return (n-FXT.t0)/60000;}
function fxLv(){var rm=false;try{rm=matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}return rm?2:0;}/* 2.16.1.t17 희성: 오래 공부해도 애니메이션 안 줄임 */
function fxApply(){var d=document.documentElement,lv=fxLv(),h=new Date().getHours();d.classList.toggle("fx1",lv===1);d.classList.toggle("fx2",lv===2);d.classList.toggle("night",h>=21||h<7);}
/* 2.16.1.t4 디자인 회의(브레인라이팅 2팀×3라운드 72개 → 심사 5명): 진행 막대 → 문항 칸(✓ 한 번에 · ↻ 다시 풀어 맞힘 · ✕ 아직), 5칸마다 마디, 지금 칸 위에 작은 피니. 20문제 넘거나 실전이면 예전 막대 */
function progCells(){if(!L||L.exam||!L.total||L.total>20||L.q.length<L.total)return null;var lg=L.log||[],f={},e={};lg.forEach(function(a){if(!(a[0] in f))f[a[0]]=a[1];e[a[0]]=a[1];});
 var cur=L.i<L.total?L.i:-1;if(cur<0&&L.q[L.i]){var id=L.q[L.i].id;for(var k=0;k<L.total;k++)if(L.q[k].id===id){cur=k;break;}}
 var c=[],pass=cur<0?L.total:cur;for(var k=0;k<L.total;k++){var q=L.q[k],id=q.id,st=!(id in f)?"":f[id]?"ok":e[id]?"fx":"ng";
  /* 개념 카드·읽기 카드·이름 붙이기처럼 채점 없이 넘기는 칸도 지나가면 ✓ */
  if(!st&&k<pass&&(q.t==="learn"||q.lrn||q.pick))st="ok";c.push(st);}return {c:c,cur:cur};}
function progHTML(pct){var pc=progCells(),tr=cTier(L.combo)?" t"+cTier(L.combo):"";
 if(!pc)return '<div class="prog'+tr+'"><i style="width:'+(L._pp!=null?L._pp:pct)+'%"></i></div>';
 var sym={ok:"✓",fx:"↻",ng:"✕"},pk=L._pk!=null?L._pk:pc.cur;
 return '<div class="prog pcells'+tr+'" style="--n:'+pc.c.length+';--k:'+pk+'" role="img" aria-label="'+pc.c.filter(function(x){return x;}).length+' / '+pc.c.length+'문제">'+pc.c.map(function(st,k){return '<b class="pc'+(st?" c-"+st:"")+(k===pc.cur?" c-now":"")+'"></b>';}).join("")+(fxLv()<2?'<img class="pfin" src="img/finny_happy.png" alt="">':'')+'</div>';}
function progAnim(){var pc=progCells();if(!pc)return;var g=document.querySelector(".lhead .pcells");if(g&&L._pk!=null&&L._pk!==pc.cur){void g.offsetWidth;requestAnimationFrame(function(){g.style.setProperty("--k",pc.cur);});}L._pk=pc.cur;}
function cTier(c){return c>=10?3:c>=6?2:c>=3?1:0;}
function comboTag(){var pg=document.querySelector(".lhead .prog");if(pg&&L){var tr=cTier(L.combo),pv=L._tier||0;pg.classList.remove("t1","t2","t3");if(tr)pg.classList.add("t"+tr);
  if(tr>pv&&fxLv()<2){pg.classList.remove("step");void pg.offsetWidth;pg.classList.add("step");}L._tier=tr;}
 var t=document.getElementById("ctag");if(!t||!L)return;t.classList.remove("t1","t2","t3");if(cTier(L.combo))t.classList.add("t"+cTier(L.combo));if(L.combo>=3){t.style.display="";t.querySelector("b").textContent=L.combo;t.classList.remove("bump");void t.offsetWidth;t.classList.add("bump");}else t.style.display="none";}
/* 신고 71: 해설이 길면 '해설 크게 보기'로 따로 한 장에 보여 줌 */
function feBig(ft,x){var fe=ft.querySelector(".fe.fex");if(!fe)return;setTimeout(function(){if(fe.scrollHeight<=fe.clientHeight+4&&String(explain(x)).length<140)return;var b=$('<button class="rep febig">📖 해설 크게 보기</button>');b.onclick=function(){var sh=$('<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct" style="margin-bottom:10px">💡 해설</div><div class="febody">'+esc(explain(x))+'</div><button class="btn" style="margin-top:14px">닫기</button></div></div>');sh.querySelectorAll(".shx,.btn").forEach(function(z){z.onclick=function(){sh.remove();};});sh.onclick=function(e){if(e.target===sh)sh.remove();};document.body.appendChild(sh);};var rw=ft.querySelector(".repw");if(rw)rw.insertBefore(b,rw.firstChild);},30);}
function comboPop(n){if(!(n===3||n===5||n===10||(n>10&&n%10===0)))return;if(fxLv()===2&&n%10)return;var old=document.getElementById("cpop");if(old)old.remove();
 var msg=n>=30?"전설의 콤보":n>=20?"멈출 수 없어":n>=10?"미쳤다":n>=5?"불붙었다":"좋아";
 var el=$('<div id="cpop" class="cpop"><div class="cpb">🔥 '+n+'콤보!<br><small>'+msg+'!</small></div><img src="'+COMBO_FIN[Math.min(COMBO_FIN.length-1,n>=30?2:n>=20?3:n>=10?1:n>=5?0:4)]+'" alt=""></div>');
 function cpPos(){var ftp=document.getElementById("ft");if(ftp&&ftp.offsetHeight)el.style.bottom=Math.max(200,ftp.offsetHeight+6)+"px";}cpPos();setTimeout(cpPos,0);
 document.body.appendChild(el);setTimeout(function(){if(el.parentNode)el.remove();},2300);}
/* --- 연표 --- */
function tlUnits(){return course().units.filter(function(u){return evPool([u.id]).length>=2;});}
var TLSEC=null,TLOPEN={};
function timeline(sec){var us=tlUnits().filter(function(u){return !u.ov&&!u.rv;});if(!us.length){toast("이 과목엔 연표가 아직 없어");return;}
 var secs=course().secs||[],ids=[];us.forEach(function(u){var k=u.sec||0;if(ids.indexOf(k)<0)ids.push(k);});
 if(sec!==undefined&&sec!==null&&!(typeof sec==="object"))TLSEC=sec;if(TLSEC===null||ids.indexOf(TLSEC)<0)TLSEC=ids[0];
 var cur=us.filter(function(u){return (u.sec||0)===TLSEC;});
 var all=[];cur.forEach(function(u){evPool([u.id]).forEach(function(e){all.push({e:e,u:u});});});
 all.sort(function(a,b){return (a.e.y+(a.e.m?(Math.floor(a.e.m)-1)/12:0))-(b.e.y+(b.e.m?(Math.floor(b.e.m)-1)/12:0));});all.forEach(function(r,i){r.i=i;});
 var h=topbar()+'<div class="home"><div class="pagehd"><button class="back" id="bk">←</button><b>🗓️ 연표</b></div>';
 if(ids.length>1)h+='<div class="qseg tlseg">'+ids.map(function(k){var nm=((secs[k-1]||{}).name||"전체").replace("부터 ","~").replace(" 전쟁까지","").replace(" 전쟁 이후"," 이후");return '<button data-ts="'+k+'" class="'+(TLSEC===k?"on":"")+'">섹션 '+k+'<small>'+esc(nm)+'</small></button>';}).join("")+'</div>';
 cur.forEach(function(u){var rows=all.filter(function(r){return r.u===u;}),open=TLOPEN[u.id]!==undefined?TLOPEN[u.id]:u===cur[0];
  h+='<div class="tlpart'+(open?" open":"")+'" data-up="'+u.id+'"><button class="tlph" data-tg="'+u.id+'"><span>'+esc(u.name)+'</span><small>'+rows.length+'개 '+(open?"▴":"▾")+'</small></button>'+
   (open?'<div class="tltb">'+rows.map(function(r){return '<div class="tlrow" id="tle'+r.i+'"><button class="tlr1" data-ev="'+r.i+'"><b class="tly">'+evYr(r.e)+'</b><span>'+esc(r.e.t)+'</span></button><div class="tlx" id="tlx'+r.i+'"></div></div>';}).join("")+'</div>':'')+'</div>';});
 h+='</div>';
 var el=mount(h);el.querySelector("#bk").onclick=home;
 el.querySelectorAll("[data-ts]").forEach(function(b){b.onclick=function(){timeline(+b.getAttribute("data-ts"));};});
 el.querySelectorAll("[data-tg]").forEach(function(b){b.onclick=function(){var id=b.getAttribute("data-tg");TLOPEN[id]=!(TLOPEN[id]!==undefined?TLOPEN[id]:cur[0].id===id);timeline();};});
 function openRow(i,scroll){var r=all[i];if(!r)return;if(!TLOPEN[r.u.id]&&!(cur[0]===r.u&&TLOPEN[r.u.id]===undefined)){TLOPEN[r.u.id]=true;timeline();setTimeout(function(){openRowAfter(i);},30);return;}openRowAfter(i);}
 function openRowAfter(i){var r=all[i],box=document.getElementById("tlx"+i);if(!box)return;var was=box.innerHTML!=="";document.querySelectorAll(".tlx").forEach(function(x){x.innerHTML="";});document.querySelectorAll(".tlrow.on").forEach(function(x){x.classList.remove("on");});if(was)return;
  var pv=all[i-1],nx=all[i+1];
  box.innerHTML=(pv?'<button class="tlrel" data-go="'+(i-1)+'">← 앞 사건 · '+esc(evYr(pv.e))+' '+esc(pv.e.t)+'</button>':'')+(nx?'<button class="tlrel" data-go="'+(i+1)+'">다음 사건 → '+esc(evYr(nx.e))+' '+esc(nx.e.t)+'</button>':'')+'<button class="tlgo" data-learn="'+r.u.id+'">이 파트 학습하러 가기 ›</button>';
  document.getElementById("tle"+i).classList.add("on");
  box.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){var j=+b.getAttribute("data-go");openRow(j,true);var t=document.getElementById("tle"+j);if(t)t.scrollIntoView({block:"center",behavior:"smooth"});};});
  box.querySelector("[data-learn]").onclick=function(){var uid=this.getAttribute("data-learn");TAB="learn";learn();setTimeout(function(){var ub=document.getElementById("ub-"+uid);if(ub){ub.scrollIntoView({block:"start"});window.scrollBy(0,-150);}},80);};}
 el.querySelectorAll("[data-ev]").forEach(function(b){b.onclick=function(){openRowAfter(+b.getAttribute("data-ev"));};});}
function tlRange(evs){var a=Infinity,b=-Infinity;evs.forEach(function(e){var v=e.y+(e.m?(Math.floor(e.m)-1)/12:0);a=Math.min(a,v);b=Math.max(b,v);});return [Math.floor(a),Math.ceil(b+0.01)];}
function tlAll(us){var rows=us.map(function(u){return {u:u,ev:evPool([u.id])};}),all=[];rows.forEach(function(r){all=all.concat(r.ev);});var R=tlRange(all),span=Math.max(1,R[1]-R[0]),PX=Math.max(46,Math.min(90,900/span)),W=span*PX+40,LH=44;
 var h='<div class="tlscroll"><div class="tlplane" style="width:'+(W+90)+'px;height:'+(rows.length*LH+34)+'px">';
 for(var y=R[0];y<=R[1];y++){var x=90+(y-R[0])*PX;h+='<div class="tgrid" style="left:'+x+'px;height:'+(rows.length*LH)+'px"></div><div class="tyr" style="left:'+x+'px;top:'+(rows.length*LH+6)+'px">'+(span>40&&y%10?'':y)+'</div>';}
 rows.forEach(function(r,i){h+='<div class="trow" style="top:'+(i*LH)+'px;height:'+LH+'px"><span class="trn" style="color:'+r.u.c+'">'+esc(r.u.name.replace(/^주제 /,"").split(" · ")[0])+'</span></div>';
  r.ev.forEach(function(e){var v=e.y+(e.m?(Math.floor(e.m)-1)/12:0),x=90+(v-R[0])*PX;h+='<button class="tdot" style="left:'+x+'px;top:'+(i*LH+LH/2)+'px;background:'+r.u.c+'" data-ev="'+esc(e.t)+'" data-y="'+evYr(e)+'" data-u="'+esc(r.u.name.split(" · ")[1]||"")+'"></button>';});});
 return h+'</div></div>';}
function tlUnit(u){var ev=evPool([u.id]).sort(function(a,b){return a.y-b.y||a.m-b.m;}),R=tlRange(ev),span=Math.max(1,R[1]-R[0]),vs=ev.map(function(e){return e.y+(e.m?(Math.floor(e.m)-1)/12:0);}),gap=99;for(var g=1;g<vs.length;g++)if(vs[g]-vs[g-1]>0.001)gap=Math.min(gap,vs[g]-vs[g-1]);
 var PX=Math.min(700,Math.max(span<=40?40:14,62/gap)),W=span*PX+160,NL=6,lanes=[[],[],[],[],[],[]],H=440,mid=220;
 var h='<div class="tlhint small">'+esc(u.name)+'</div><div class="tlscroll"><div class="tlplane one" style="width:'+W+'px;height:'+H+'px"><div class="taxis" style="top:'+mid+'px;width:'+W+'px"></div>';
 for(var y=R[0];y<=R[1];y++){var x=60+(y-R[0])*PX;if(span>40&&y%10)continue;h+='<div class="ttick" style="left:'+x+'px;top:'+(mid-6)+'px"></div><div class="tyr" style="left:'+x+'px;top:'+(mid+10)+'px">'+y+'</div>';}
 ev.forEach(function(e,k){var v=e.y+(e.m?(Math.floor(e.m)-1)/12:0),x=60+(v-R[0])*PX,ln=0;for(ln=0;ln<NL;ln++){var ok=lanes[ln].every(function(px){return Math.abs(px-x)>122;});if(ok)break;}if(ln>=NL)ln=k%NL;lanes[ln].push(x);
  var up=ln%2===0,lvl=Math.floor(ln/2),ty=up?mid-48-lvl*62:mid+30+lvl*62;
  h+='<div class="tstem" style="left:'+x+'px;top:'+Math.min(ty+20,mid)+'px;height:'+Math.abs(mid-(ty+20))+'px"></div><button class="tdot big" style="left:'+x+'px;top:'+mid+'px;background:'+u.c+'" data-ev="'+esc(e.t)+'" data-y="'+evYr(e)+'"></button><div class="tlab" style="left:'+x+'px;top:'+ty+'px;border-color:'+u.c+'"><b>'+evYr(e)+'</b>'+esc(e.t)+'</div>';});
 return h+'</div></div>';}
/* --- 피니 도감 --- */
var FINX=[{id:"x_book",n:"독서왕 피니",need:"레슨 100번",ok:function(){return (st().lessons||0)>=100;}},{id:"x_trophy",n:"챔피언 피니",need:"주간 리그 3위 안",ok:function(){return !!S.ltop3;}},{id:"x_pencil",n:"메모왕 피니",need:"오답 메모 10개",ok:function(){return Object.keys(S.memo||{}).length>=10;}},{id:"x_music",n:"신난 피니",need:"30콤보",ok:function(){return (st().bestCombo||0)>=30;}},{id:"x_star",n:"별 피니",need:"배지 레벨 합계 30",ok:function(){return lvSum(S.badges)>=30;}},{id:"x_sleep",n:"꿈나라 피니",need:"자정~새벽 4시에 공부",ok:function(){return !!st().late;}},{id:"x_ice",n:"꽁꽁 피니",need:"12월 겨울 산 정상 도착 (한정)",ok:function(){return !!(S.fin||{}).x_ice;}},{id:"x_snowman",n:"눈사람 피니",need:"겨울 산 2칸 (12월 한정)",ok:function(){return ev().pos>=2;}},{id:"x_deer",n:"루돌프 피니",need:"겨울 산 33칸 (12월 한정)",ok:function(){return ev().pos>=33;}},{id:"x_santa",n:"산타 피니",need:"겨울 산 66칸 (12월 한정)",ok:function(){return ev().pos>=66;}},{id:"x_tree",n:"트리 피니",need:"크리스마스(12/25)에 레슨 1개 (한정)",ok:function(){return (ev().xmas||0)>=1;}}];
function finAll(){var out=[];COURSES.forEach(function(c){if(c.soon)return;c.units.forEach(function(u){if(u.ov||u.rv)return;out.push({id:u.id,cat:c.id,n:u.title||u.name.split(" · ")[1]||u.name,need:esc(c.name)+" "+(u.sec?"섹션 "+u.sec+" ":"")+u.name.split(" · ")[0]+" 경로 완주",img:"img/fin/"+(u.fi||u.id)+".png",ok:function(){var nd=buildPath(u.id);return nd.length>0&&pathDone(u.id)>=nd.length;}});});});
 Object.keys(OLDU).forEach(function(k){if((S.fin||{})[k])out.push({id:k,cat:"hk",n:OLDU[k],need:"예전 한국사2 단원 경로 완주",img:"img/fin/"+k+".png",ok:function(){return true;}});});
 FINX.forEach(function(f){out.push({id:f.id,cat:["x_ice","x_snowman","x_deer","x_santa","x_tree"].indexOf(f.id)>=0?"ev":"sp",n:f.n,need:f.need,img:"img/fin/"+f.id+".png",ok:f.ok});});return out;}
function finGot(){var g=S.fin||{};finAll().forEach(function(f){if(!g[f.id]&&f.ok())g[f.id]=today();});S.fin=g;return g;}
function finCheck(){var before=Object.keys(S.fin||{}).length,g=finGot(),list=finAll().filter(function(f){return g[f.id]&&!(S.finSeen||{})[f.id];});if(!list.length)return;S.finSeen=S.finSeen||{};list.forEach(function(f){S.finSeen[f.id]=1;});save();var f=list[0];
 setTimeout(function(){whenFree(function(){play("yay");var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small">🐬 새 피니 발견! ('+Object.keys(g).length+' / '+finAll().length+')</div><img class="fing frevb" src="'+f.img+'" alt=""><div class="nct" style="color:var(--ink)">'+esc(f.n)+'</div><div class="small">'+f.need+'</div><button class="btn" style="margin-top:12px">도감에 넣기</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();};});},2600);}
function finDex(cat){if(typeof cat!=="string")cat="all";var g=finGot(),all=finAll(),n=Object.keys(g).length;save();cat=cat||"all";
 var cats=[["all","전체"]];COURSES.forEach(function(c){if(!c.soon)cats.push([c.id,c.name.replace(/ ?기말| ?중간/,"")]);});cats.push(["sp","특별"]);cats.push(["ev","이벤트"]);
 var cnt=function(k){var l=all.filter(function(f){return k==="all"||f.cat===k;});return l.filter(function(f){return g[f.id];}).length+'/'+l.length;};
 var list=all.filter(function(f){return cat==="all"||f.cat===cat;});
 var h='<div class="sheet"><div class="sh-in"><div class="qt">🐬 피니 도감 '+n+' / '+all.length+'</div><div class="small">단원 경로를 완주하면 그 단원 피니를 모아(심화 완주 Lv.2 · 극난도 완주 Lv.3). 눌러서 설명 보기. 10마리 → 링, 이벤트 빼고 '+all.filter(function(f){return f.cat!=="ev";}).length+'마리 다 모으면 → 칭호·배너!</div>'+
  '<div class="fcats">'+cats.map(function(c){return '<button class="fcat'+(c[0]===cat?" on":"")+'" data-fc="'+c[0]+'">'+esc(c[1])+'<small>'+cnt(c[0])+'</small></button>';}).join("")+'</div>'+
  (cat==="sp"?'<div class="small">특별 조건을 달성하면 나타나는 피니야</div>':cat==="ev"?'<div class="small">이벤트 기간에만 얻을 수 있는 한정판이야</div>':'')+
  '<div class="fdex">'+list.map(function(f){var got=!!g[f.id],l=got?finLv(f.id):0;var nw=got&&fdNew(f.id);return '<button class="fcell'+(got?" got fl"+l:"")+(nw?" frev":"")+'" data-fi="'+f.id+'">'+(nw?'<i class="fnew">NEW</i>':'')+'<img src="'+f.img+'" alt=""><div class="fn">'+(got?esc(f.n):"???")+'</div>'+(got&&UNIT_OF[f.id]?finStars(f.id):'')+'<div class="fneed">'+(got?"✅ "+g[f.id]:f.need)+'</div></button>';}).join("")+'</div><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>';
 var sh=$(h);document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelectorAll("[data-fc]").forEach(function(b){b.onclick=function(){var st0=sh.querySelector(".sh-in").scrollTop;sh.remove();finDex(b.getAttribute("data-fc"));};});(function(){var nv=sh.querySelector(".fcell.frev");if(nv)setTimeout(function(){try{nv.scrollIntoView({block:"center",behavior:"smooth"});}catch(e){}},60);})();/* 2.16.1.t21: 새 피니 칸이 화면 밖이면 그쪽으로 스크롤(실루엣→색 효과가 안 보이고 지나가던 것) */sh.querySelectorAll("[data-fi]").forEach(function(b){b.onclick=function(){var f=all.filter(function(z){return z.id===b.getAttribute("data-fi");})[0];if(f)finInfo(f);};});}
/* --- 주간 리그 보상 --- */
var LRW=[[1,300,"wk1","주간 챔피언"],[2,200,"wk2","주간 준우승"],[3,150,"wk3","주간 3위"],[10,80],[30,40],[100000,20]];
function leagueReward(){if(!online()||!hasServer())return;var pw=weekKey(-7);if(S.lrw===pw)return;
 rpc("league_all",{p_week:pw}).then(function(rows){S.lrw=pw;save();rows=rows||[];var i=-1;rows.forEach(function(r,k){if(r.player_id===S.acc.id)i=k;});if(i<0||!(rows[i].xp>0))return;var rk=i+1,rw=null;for(var k=0;k<LRW.length;k++)if(rk<=LRW[k][0]){rw=LRW[k];break;}if(!rw)return;
  S.gems+=rw[1];if(rw[2]){S.xtitles=S.xtitles||{};S.xtitles[rw[2]]=pw;}if(rk<=3)S.ltop3=1;nfAdd("s","lg"+pw,"🏆 지난주 리그 "+rk+"위!","💎 +"+rw[1]+(rw[3]?" · 칭호 \""+rw[3]+"\"":"")+" · "+rows[i].xp+" XP",{act:"lg"});save();syncUp();
  whenFree(function(){play("yay");var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><div class="small">🏆 지난주 리그 결과 ('+pw+')</div><div class="msn pop">'+(rk<=3?["🥇","🥈","🥉"][rk-1]:"🏅")+' '+rk+'위</div><div class="nct" style="color:var(--ink)">💎 +'+rw[1]+(rw[3]?' · 칭호 "'+rw[3]+'"':'')+'</div><div class="small">'+rows[i].xp+' XP · 전체 '+rows.length+'명 중</div><button class="btn" style="margin-top:12px">받기</button></div></div>');document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();if(TAB==="home")home();};});}).catch(function(){});}
/* --- 시즌 이벤트 (12월: 피니의 겨울 챌린지) --- */
var EVENT={id:"dec2026",name:"피니의 겨울 산 오르기",from:"2026-11-29",to:"2026-12-31",tease:"2026-11-24",top:80,
 cps:[{at:10,t:"베이스캠프",ic:"🏠",im:"camp",g:50,rn:"💎50"},{at:25,t:"얼음 호수",ic:"🌊",im:"lake",bn:"ice",rn:"얼음 배너"},{at:40,t:"이글루 마을",ic:"🧊",im:"igloo",f:"ice",rn:"얼음 링"},{at:60,t:"오로라 능선",ic:"🌙",im:"aurora",tt:"x_ice",rn:"칭호 '꽁꽁 얼어붙은'"},{at:80,t:"정상",ic:"🏁",im:"summit",fin:"x_ice",g:200,rn:"도감 '꽁꽁 피니' + 💎200"}],
 sp:(function(){var o={},st=[3,2,4,3,2,3,4,2],ty=["gem","xp","chest","lift","gem","dbl","xp","chest","fire","gem","xp","dbl","chest","lift","gem","xp"],p=0,k=0;while(true){p+=st[k%st.length];if(p>=80)break;if([10,25,40,60].indexOf(p)>=0){p++;}o[p]=ty[k%ty.length];k++;}return o;})(),
 fins:{2:"x_snowman",33:"x_deer",66:"x_santa"},
 ms:[{k:"st5",t:"5일 연속 공부",n:5,c:3,max:6,u:"일"},{k:"fix",t:"틀린 문제 10개 정복",n:10,c:2,max:5,u:"개",sub:"오답을 두 번 연속 맞히면 정복"},{k:"pf",t:"올킬 5번",n:5,c:2,max:3,u:"번"},{k:"ex90",t:"실전 모드 90점 넘기",n:1,c:3,max:2,u:"번",sub:"5분 이상 설정"},{k:"ls",t:"레슨 20개",n:20,c:2,max:3,u:"개"},{k:"xmas",t:"크리스마스에 레슨 1개",n:1,c:3,max:1,u:"",sub:"12월 25일 하루만 · 트리 피니도 줘!"}]};
function kst(){var d=new Date(Date.now()+9*3600e3);return d.toISOString().slice(0,10);}
function evState(){var t=kst();return t<EVENT.tease?"none":t<EVENT.from?"soon":t<=EVENT.to?"on":"end";}
function ev(){if(!S.ev||S.ev.id!==EVENT.id||S.ev.v!==2)S.ev={id:EVENT.id,v:2,days:{},q:0,fix:0,pf:0,ex90:0,ls:0,xmas:0,spent:0,pos:0,cp:{}};return S.ev;}
function evAdd(k,n){if(evState()!=="on")return;var e=ev();if(k==="day")e.days[kst()]=1;else e[k]=(e[k]||0)+(n||1);}
function evRun5(){var d=Object.keys(ev().days).sort(),blocks=0,run=0,prev=null;d.forEach(function(x){var t=Date.parse(x);run=(prev!==null&&t-prev===864e5)?run+1:1;prev=t;if(run%5===0)blocks++;});
 var tk=Date.parse(kst()),alive=prev!==null&&(prev===tk||prev===tk-864e5);return {blocks:blocks,run:alive?run%5:0};}
function evMs(m){var e=ev();if(m.k==="st5"){var r=evRun5();return {done:Math.min(r.blocks,m.max),cur:r.run};}var v=e[m.k]||0;return {done:Math.min(Math.floor(v/m.n),m.max),cur:v%m.n};}
function evEarned(){var e=ev(),t=e.q||0;EVENT.ms.forEach(function(m){t+=evMs(m).done*m.c;});return t;}
function evPending(){var e=ev();return e.pos>=EVENT.top?0:Math.max(0,evEarned()-e.spent);}
function evStep(){var e=ev(),own=S.evown=S.evown||{},msg=[];if(evPending()<=0||e.pos>=EVENT.top)return null;e.spent++;e.pos++;
 var sp=EVENT.sp[e.pos],rw=null;if(sp==="lift"){e.pos=Math.min(EVENT.top,e.pos+2);msg.push("⬆️ 리프트 타고 2칸 더!");}
 else if(sp==="gem"){var gg=15+(e.pos*7%4)*5;S.gems=(S.gems||0)+gg;msg.push("💎 보석 "+gg+"개!");}
 else if(sp==="xp"){var xx=e.pos%2?20:30;weekRoll();if(S.daily.d!==today())S.daily={d:today(),xp:0};S.xp+=xx;S.wk.xp+=xx;addCX(xx);S.daily.xp+=xx;msg.push("⭐ "+xx+" XP!");}
 else if(sp==="dbl"){dblGive(1);msg.push("⚡ XP 더블러 +1!");}
 else if(sp==="chest"){rw=rollChest();var pr=[];if(rw.g){S.gems+=rw.g;pr.push("💎 +"+rw.g);}if(rw.x){S.xp+=rw.x;S.wk.xp+=rw.x;addCX(rw.x);pr.push("⭐ "+rw.x+" XP");}if(rw.h){S.hearts=Math.min(5,S.hearts+rw.h);pr.push("❤️ +"+rw.h);}if(rw.inf){var mm=rollInf();addInf(mm*60000);pr.push("♾️ 무한 하트 +"+fmtLeft(mm*60000));}if(rw.dbl){dblGive(1);pr.push("⚡ XP 더블러 +1");}msg.push("🎁 보물상자! "+pr.join(" · "));}else if(sp==="fire"){S.freeze=Math.min(5,(S.freeze||0)+1);msg.push("🔥 모닥불에서 쉬어 가자. 프리즈 1개!");}
 var fn=null;Object.keys(EVENT.fins).forEach(function(k){if(e.pos>=+k){S.fin=S.fin||{};var id=EVENT.fins[k];if(!S.fin[id]){S.fin[id]=today();S.finSeen=S.finSeen||{};S.finSeen[id]=1;fn=id;}}});
 var got=null;EVENT.cps.forEach(function(c){if(e.pos>=c.at&&!e.cp[c.at]){e.cp[c.at]=1;if(c.g)S.gems=(S.gems||0)+c.g;if(c.bn)own["bn:"+c.bn]=1;if(c.f)own["f:"+c.f]=1;if(c.tt)own["t:"+c.tt]=1;if(c.fin){S.fin=S.fin||{};S.fin[c.fin]=today();}got=c;}});
 save();return {msg:msg,cp:got,sp:sp,rw:rw,fin:fn};}
function evOwn(kind,v){return !!((S.evown||{})[kind+":"+v]);}
function mtnTab(){TAB="event";EVSUB="mtn";var stt=evState();
 if(stt==="none"){mount(topbar()+'<div class="home"><div class="goal" style="text-align:center"><img class="fing" src="img/finny_happy.png" alt=""><b>지금은 진행 중인 이벤트가 없어</b><div class="small" style="margin-top:6px">다음 이벤트를 기다려 줘!</div></div></div>');return;}
 var e=ev(),pend=evPending(),top=EVENT.top,soon=stt==="soon",end=stt==="end";
 var left=Math.max(0,Math.ceil((new Date(EVENT.to+"T23:59:59+09:00")-Date.now())/864e5)),dd=Math.ceil((new Date(EVENT.from+"T00:00:00+09:00")-Date.now())/864e5);
 var h=topbar()+'<div class="home mtn-page"><div class="mtnhd"><div class="mh1"><img src="img/ev/winter.png" alt=""><div class="mhx"><div class="mht"><b>겨울 산 오르기</b><span class="small">'+(soon?'D-'+dd:end?'종료':left+'일 남음')+'</span><span class="mpos">'+e.pos+'<small>/'+top+'</small></span></div><div class="evbar"><i style="width:'+Math.round(e.pos/top*100)+'%"></i></div></div></div>'+
  '<div class="mbtns">'+(soon?'<div class="small" style="flex:1;text-align:center">12월 1일부터 걸음이 쌓여!</div>':'<button class="mgo'+(pend?'':' off')+'" id="mgo">'+(e.pos>=top?'🏁 정상 정복!':pend?'<img class="mstp" src="img/mt/steps.png" alt="">'+pend+'걸음 전진':'걸음 모으는 중')+'</button>')+'<button class="mib" id="mms" aria-label="전용 미션">🎯<small>미션</small></button><button class="mib" id="mrw" aria-label="쉼터 보상">🎁<small>보상</small></button></div></div>';
 h+='<div class="mtn" id="mtn">';for(var i=top;i>=0;i--){var cp=EVENT.cps.filter(function(c){return c.at===i;})[0],sp=EVENT.sp[i],x=Math.round(50+34*Math.sin(i*0.55));
  var side=x>50?'left:'+(6+(i*37%14))+'%':'right:'+(6+(i*29%14))+'%',dec='';
  if(!cp&&i%10===5)dec='<span class="malt" style="'+(x>50?'left:10px':'right:10px')+'">해발 '+(500+i*30).toLocaleString()+'m</span>';
  else if(!cp&&i>2&&i<77&&i%4===1&&!EVENT.cps.some(function(c){return Math.abs(c.at-i)<=1;}))dec='<img class="mdec" src="img/mt/'+MDEC[(Math.floor(i/2)*5)%MDEC.length]+'.png" alt="" style="'+side+';--s:'+(48+(i*13%22))+'px">';
  h+='<div class="mtr" style="--x:'+x+'%">'+dec+'<div class="mtc'+(cp?' cp':'')+(EVENT.fins[i]?' fc':'')+(sp?' sp-'+sp:'')+(i<=e.pos?' pass':'')+'" data-i="'+i+'">'+(cp?'<img class="mti" src="img/mt/'+cp.im+'.png" alt="">':EVENT.fins[i]?'<img class="mti fin" src="img/fin/'+EVENT.fins[i]+'.png" alt="">':sp?'<img class="mti" src="'+({gem:"img/ic/gem.png",xp:"img/ic/star.png",chest:"img/ic/chest.png",dbl:"img/ic/dbl.png"}[sp]||"img/mt/"+sp+".png")+'" alt="">':i===0?"🚩":"")+'<span class="mtn-n">'+(cp?'':i)+'</span></div>'+(cp?'<div class="mtl'+(e.cp[cp.at]?' got':'')+'" style="'+(x>50?'right:calc(100% - var(--x) + 34px)':'left:calc(var(--x) + 34px)')+'"><b>'+cp.at+' '+cp.t+'</b><small>'+(e.cp[cp.at]?'✅ ':'🎁 ')+cp.rn+'</small></div>':'')+'</div>';}
 h+='</div><div class="goal small">📌 오늘의 퀘스트 1개 = 1칸 · 전용 미션은 달성할 때마다 칸을 줘<br>2~4칸마다 보상 칸: 💎 보석 · ⭐ XP · 🎁 보물상자 · <img class="mtil" src="img/ic/dbl.png" alt=""> XP 더블러<br><img class="mtil" src="img/mt/lift.png" alt=""> 리프트: 2칸 더 · <img class="mtil" src="img/mt/fire.png" alt=""> 모닥불: 프리즈 1개<br>쉼터 보상은 도착하면 바로 들어가고, 이벤트 보상은 한정판이야</div></div>';
 var el=mount(h);evBack(el);var tb=el.querySelector(".top");if(tb)el.querySelector(".mtnhd").style.top=(tb.offsetHeight+10)+"px";placeFin(el,e.pos,false);var tk=evTalk();setTimeout(function(){finSay(el,tk,1);},500);
 el.querySelector("#mms").onclick=evMissions;el.querySelector("#mrw").onclick=evRewards;
 var go=el.querySelector("#mgo");if(go)go.onclick=function(){if(!evPending()||go.disabled)return;go.disabled=true;evWalk(el,go);};}
var MDEC=["d_pine","d_snowman","d_rock","d_deer","d_cabin","d_sign","d_sled","d_penguin","d_bush"];
function evTalk(){var stt=evState(),e=ev(),pd=evPending(),top=EVENT.top;var pk=function(a){return a[Math.floor(Math.random()*a.length)];};
 if(stt==="soon")return pk(["12월 1일에 같이 산 오르자! 장갑이랑 목도리 다 챙겨 놨어 ❄️","정상에 꽁꽁 피니가 기다린대. 같이 가 볼래?","퀘스트 하나 = 한 칸이야. 12월엔 매일 같이 오르자!"]);
 if(stt==="end")return e.pos>=top?"우리 진짜 정상까지 갔어! 최고의 겨울이었어 ✨":"올해 산행은 여기까지! 다음 이벤트 때 또 오르자";
 if(e.pos>=top)return pk(["정상이다!! 같이 올라와 줘서 고마워 ✨","여기서 보는 오로라 진짜 예쁘다… 고생했어!","정상 정복 완료! 이제 시험도 정복하러 가자 🔥"]);
 var nx=EVENT.cps.filter(function(c){return c.at>e.pos;})[0],gap=nx?nx.at-e.pos:0;
 if(pd>0){if(nx&&pd>=gap)return "걸음 "+pd+"개면 "+nx.t+"까지 갈 수 있어! 출발하자 🎁";return pk(["걸음 "+pd+"개 모였어! 얼른 전진하자","발이 근질근질해… 걸음 "+pd+"개로 올라가자!","오늘 열심히 했네! 걸음 "+pd+"개 쓰러 가자"]);}
 if(nx&&gap<=3)return nx.t+"까지 "+gap+"칸 남았어! 거의 다 왔어";
 var dq=quests(),left=dq.q.filter(function(id){return !dq.done[id];}).length;
 if(left)return pk(["오늘 퀘스트 "+left+"개 남았어. 하나 깰 때마다 한 칸씩 올라가!","전용 미션도 있어! 오답 정복하면 칸을 더 줘","눈이 많이 쌓였네… 퀘스트 깨고 같이 올라가자"]);
 return pk(["오늘은 여기서 쉬자. 모닥불 피워 놨어 🔥","오늘 퀘스트 다 깼다! 내일 또 오르자 ❄️","내일 오면 또 걸음이 쌓일 거야. 푹 쉬어!"]);}
function finSay(el,t,long){var f=el.querySelector("#mfin");if(!f)return;var b=el.querySelector("#mfb");if(!b){b=document.createElement("div");b.id="mfb";b.className="mfb";}f.parentNode.appendChild(b);b.textContent=t;b.classList.remove("show","long","l","r");void b.offsetWidth;b.classList.add(long?"long":"show");var rw0=f.closest(".mtr"),xx=rw0?parseFloat(rw0.style.getPropertyValue("--x")):50;if(long&&xx<38)b.classList.add("l");if(long&&xx>62)b.classList.add("r");if(long)b.onclick=function(){b.classList.remove("long");};}
function placeFin(el,pos,anim){var c=el.querySelector('.mtc[data-i="'+pos+'"]');if(!c)return;var f=el.querySelector("#mfin");if(!f){f=document.createElement("img");f.id="mfin";f.src="img/fin/x_ice.png";f.alt="";}
 c.appendChild(f);if(anim){f.classList.remove("hop");void f.offsetWidth;f.classList.add("hop");}var sc=c.parentNode;while(sc&&sc!==document.body){var oy=getComputedStyle(sc).overflowY;if((oy==="auto"||oy==="scroll")&&sc.scrollHeight>sc.clientHeight)break;sc=sc.parentNode;}if(!sc||sc===document.body)sc=document.scrollingElement;var cr=c.getBoundingClientRect(),sr=sc===document.scrollingElement?{top:0,height:innerHeight}:sc.getBoundingClientRect();var to=sc.scrollTop+cr.top-sr.top-sr.height/2+cr.height/2;if(sc.scrollTo)sc.scrollTo({top:Math.max(0,to),behavior:anim?"smooth":"auto"});else sc.scrollTop=to;}
function evWalk(el,go){var r=evStep();if(!r){syncUp();setTimeout(function(){mtnTab();},500);return;}var e=ev();
 el.querySelectorAll(".mtc").forEach(function(c){if(+c.getAttribute("data-i")<=e.pos)c.classList.add("pass");});
 el.querySelector(".mpos").innerHTML=e.pos+'<small>/'+EVENT.top+'</small>';el.querySelector(".mtnhd .evbar i").style.width=Math.round(e.pos/EVENT.top*100)+"%";
 placeFin(el,e.pos,true);play("correct");var sp0=EVENT.sp[e.pos-2]==="lift"||EVENT.sp[e.pos]?EVENT.sp[e.pos]||"lift":"";finSay(el,r.cp?"도착!":r.msg.length?(r.msg[0].indexOf("리프트")>=0?"리프트다~!":r.msg[0].indexOf("보물상자")>=0?"보물상자다!":r.msg[0].indexOf("더블러")>=0?"번쩍!":r.msg[0].indexOf("보석")>=0?"반짝반짝!":r.msg[0].indexOf("XP")>=0?"쑥쑥!":"따뜻해…"):["영차!","으쌰!","한 칸 더!","좋아!","가자!"][e.pos%5]);var p=evPending();go.innerHTML=p?'<img class="mstp" src="img/mt/steps.png" alt="">'+p+'걸음 남음':'도착!';
 if(r.fin){var ff=FINX.filter(function(x){return x.id===r.fin;})[0];rwPop("img/fin/"+r.fin+".png","새 피니! "+(ff?ff.n:"")+" · 도감에 들어갔어");finSay(el,"친구가 생겼어!");setTimeout(function(){evWalk(el,go);},1700);return;}
 if(r.msg.length){var sp1=r.sp;if(sp1&&sp1!=="lift")rwPop(sp1==="chest"?finRw(r.rw):"img/finny_rw_"+({gem:"gem",xp:"xp",dbl:"dbl",fire:"freeze"}[sp1]||"gift")+".png",r.msg.join(" "));else toast(r.msg.join(" "));}
 if(r.cp){setTimeout(function(){play("yay");var c=r.cp;var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center;align-items:center"><div class="small">❄️ '+EVENT.name+'</div><img class="fing pop" src="'+(c.fin?"img/fin/x_ice.png":"img/mt/"+c.im+".png")+'" alt=""><div class="nct" style="color:var(--ink)">'+c.t+' 도착!</div><div class="small">🎁 '+esc(c.rn)+' 획득'+(c.fin?' · 피니 도감에 들어갔어':c.g&&!c.fin?'':' · 프로필 꾸미기에서 바로 쓸 수 있어')+'</div><button class="btn" style="margin-top:12px;width:100%">'+(evPending()?'계속 오르기':'좋아!')+'</button></div></div>');
  document.body.appendChild(sh);sh.querySelector(".btn").onclick=function(){sh.remove();if(evPending())evWalk(el,go);else{syncUp();mtnTab();}};},450);return;}
 setTimeout(function(){evWalk(el,go);},r.msg.length?900:380);}
function evMissions(){var e=ev(),b='<div class="small" style="margin:-8px 0 4px">오늘의 퀘스트를 깨면 1개당 1칸 · 지금까지 퀘스트로 '+(e.q||0)+'칸</div>';
 EVENT.ms.forEach(function(m){var r=evMs(m),full=r.done>=m.max;b+='<div class="qcard'+(full?' ok':'')+'"><div class="qc1"><span>'+m.t+'</span><span class="mrew">+'+m.c+'칸</span></div>'+(m.sub?'<div class="small">'+m.sub+'</div>':'')+
  (full?'':'<div class="bar"><i style="width:'+Math.round(r.cur/m.n*100)+'%"></i></div>')+'<div class="small">'+(full?'✅ 다 했어!':(m.n>1?'지금 '+r.cur+' / '+m.n+m.u+' · ':''))+(m.max>1?'달성 '+r.done+' / '+m.max+'번':r.done?'':'')+'</div>'+(full?'':qgoBtn({st5:"lesson",fix:"review",pf:"lesson",ex90:"exam",ls:"lesson",xmas:"lesson"}[m.k]||"lesson"))+'</div>';});
 var sh=hubSheet("🎯 전용 미션",b);sh.querySelectorAll("[data-go]").forEach(function(x){x.onclick=function(){sh.remove();QGO[x.getAttribute("data-go")][1]();};});}
function evRewards(){var e=ev(),b='';Object.keys(EVENT.fins).forEach(function(k){var id=EVENT.fins[k],ff=FINX.filter(function(x){return x.id===id;})[0],has=!!(S.fin||{})[id];b+='<div class="hitem'+(has?' got':'')+'"><span class="hic"><img src="img/fin/'+id+'.png" alt="" style="width:40px;height:40px"></span><span class="htx"><b>'+k+'칸 · '+ff.n+'</b><span>피니 도감</span></span><span class="small">'+(has?'✅':e.pos+'/'+k)+'</span></div>';});EVENT.cps.forEach(function(c){b+='<div class="hitem'+(e.cp[c.at]?' got':'')+'"><span class="hic"><img src="img/mt/'+c.im+'.png" alt="" style="width:40px;height:40px"></span><span class="htx"><b>'+c.at+'칸 · '+c.t+'</b><span>'+c.rn+'</span></span><span class="small">'+(e.cp[c.at]?'✅':e.pos+'/'+c.at)+'</span></div>';});hubSheet("🎁 쉼터 보상",b);}
function rangeProg(){var us=course().units.filter(function(u){return !u.ov&&!u.rv&&inRange(u.id);}),n=0;us.forEach(function(u){try{if(pathFull(u.id))n++;}catch(e){}});return {n:n,t:us.length};}
/* 2.16.1.t4 '오늘의 한 판' 히어로(회의 1위): 이어서 학습하기 + 오늘 목표 링 + D-day를 한 카드로, 큰 시작 버튼 하나. 튜토리얼 선택자(#cont·.goalbtn·#dd) 그대로 */
function heroHTML(nx,g,gx){var i=ddayInfo(),R=26,C=2*Math.PI*R,lbl=nx.done?"단원을 다 끝냈어!":nextLbl(nx);
 return '<div class="hero" style="--c:'+nx.u.c+'"><div class="hrtop"><span class="hrk">'+(nx.done?"복습하기":"이어서 학습하기")+'</span>'+(i?'<button class="hrdd'+(!i.over&&i.d<=7?" hot":"")+'" id="dd">'+esc(ddLbl(i))+'</button>':'<button class="hrdd add" id="dd">📅 D-day 정하기</button>')+'</div>'+
 '<div class="hrmid"><button class="hrring goalbtn" id="goal" aria-label="오늘의 목표 '+S.daily.xp+' / '+gx+' XP"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="'+R+'" class="rbg"/>'+ringWater(g)+'<circle cx="32" cy="32" r="'+R+'" class="rfg'+(g>=100?" full":"")+'" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-g/100)).toFixed(1)+'"/></svg><span class="rtx">'+rollB("x",S.daily.xp)+'<small>/ '+gx+' XP</small></span></button>'+
 '<div class="hrtx"><span class="h1"><span class="hic">'+nx.u.ic+'</span>'+esc(nx.u.name)+'</span><span class="h2">'+(nx.done?"":"다음 · ")+esc(lbl)+'</span><span class="ubar"><i style="width:'+nx.pc+'%"></i></span><span class="h3">단원 '+nx.pc+'% · 오늘 목표 '+(g>=100?"달성 🎉":g+"%")+' · 💧 '+dropLv()+'/'+DROPN+(dropPend()?' 🎁':'')+'</span></div></div>'+
 '<button class="hrgo" id="cont">'+(nx.done?"섞어서 복습하기 ▶":"▶ 시작하기")+'</button></div>';}
function duoTiles(noDD){var i=ddayInfo(),stt=evState(),evOn=!(stt==="none"||stt==="end");
 var dd;if(!i)dd='<button class="tile dd add" id="dd"><b>📅 D-day</b><small>시험 기간 정하기</small></button>';
 else{var lbl=ddLbl(i);var rg=rangeProg();dd='<button class="tile dd'+(!i.over&&i.d<=7?" hot":"")+'" id="dd"><span class="tl1">'+lbl+'</span><small>'+esc(i.name)+(rg.t?' · 범위 '+rg.n+'/'+rg.t:'')+'</small></button>';}
 if(noDD&&!evOn)return "";if(!evOn)return '<div class="duo one">'+dd+'</div>';
 var e=ev(),pd=evPending();
 var evt='<button class="tile evt" id="evm"><img src="img/ev/winter.png" alt=""><span><b>겨울 산 오르기</b><small>'+(stt==="soon"?"12월 1일 시작!":e.pos>=EVENT.top?"🏁 정상 정복!":e.pos+"/"+EVENT.top+"칸")+'</small></span>'+(pd&&stt==="on"?'<span class="hbdot">+'+pd+'</span>':'')+'</button>';
 return noDD?'<div class="duo one">'+evt+'</div>':'<div class="duo">'+dd+evt+'</div>';}
/* ===== 2.8.0: 이벤트 허브 · 친구 초대 · 계정 복구 이메일 ===== */
var EVSUB="hub";
var QSUB="d";
function eventTab(){TAB="event";if(EVSUB==="mtn")return mtnTab();if(EVSUB==="inv")return inviteTab();return questTab();}
function evHubHTML(){var stt=evState(),e=ev(),mon=stt!=="none";
 return '<button class="evcard mtnc" id="evmt"'+(mon?'':' disabled')+'><img src="img/ev/winter.png" alt=""><span class="ect"><b>겨울 산 오르기</b><small>'+(!mon?'진행 중인 산행이 없어':stt==="soon"?'12월 1일 시작!':stt==="end"?'종료 · '+e.pos+'/'+EVENT.top+'칸':e.pos>=EVENT.top?'🏁 정상 정복!':e.pos+' / '+EVENT.top+'칸 · 퀘스트로 한 칸씩')+'</small>'+(mon&&stt!=="end"?'<span class="evbar"><i style="width:'+Math.round(e.pos/EVENT.top*100)+'%"></i></span>':'')+'</span>'+(evPending()&&stt==="on"?'<span class="hbdot">+'+evPending()+'</span>':'')+'</button>'+
 '<button class="evcard invc" id="evin"><img src="img/finny_rw_gift.png" alt=""><span class="ect"><b>친구 초대 이벤트</b><small>추천인으로 가입하면 💎2000 + ♾️ 5일!</small>'+(S.inv?'<span class="invn">👥 초대 '+S.inv.count+'명</span>':'')+'</span></button>';}
function questTab(sub){TAB="event";if(sub)QSUB=sub;var dq=quests(),dn=dq.q.filter(function(id){return dq.done[id];}).length,dch=Object.keys(dq.ch||{}).filter(function(k){return dq.ch[k]===1;}).length;
 var w=wq(),wch=WQ.filter(function(q){return wqDone(q)&&!w.c[q.id];}).length;
 var lv=lvState();
 var TABS=[["d","일일",dch],["w","주간",wch],["l","레벨업",0],["e","이벤트",evPending()&&evState()==="on"?1:0]];
 var h=topbar()+'<div class="home evhub"><div class="qseg">'+TABS.map(function(t){return '<button data-q="'+t[0]+'" class="'+(QSUB===t[0]?"on":"")+'">'+t[1]+(t[2]?'<i class="qdot"></i>':'')+'</button>';}).join("")+'</div>';
 if(QSUB==="d")h+='<div id="qbody">'+dailyHTML()+'</div>';
 else if(QSUB==="w")h+='<div id="qbody">'+weeklyHTML()+'</div>';
 else if(QSUB==="l")h+='<div id="qbody">'+lvCard("lvh")+'<div class="small qhint" style="margin-top:8px">XP를 모으고 레벨 미션까지 깨면 레벨이 올라가</div></div>';
 else h+='<div id="qbody">'+evHubHTML()+'</div>';
 h+='</div>';
 var el=mount(h);
 el.querySelectorAll(".qseg button").forEach(function(b){b.onclick=function(){questTab(b.getAttribute("data-q"));};});
 if(QSUB==="d")bindDaily(el,null);
 if(QSUB==="w"){bindWeekly(el,function(){questTab();});el.querySelectorAll("[data-go]").forEach(function(x){x.onclick=function(){QGO[x.getAttribute("data-go")][1]();};});}
 if(QSUB==="l"){var lvh=el.querySelector("#lvh");if(lvh)lvh.onclick=lvSheet;}
 if(QSUB==="e"){var a=el.querySelector("#evmt");if(a&&evState()!=="none")a.onclick=function(){EVSUB="mtn";mtnTab();};var ei=el.querySelector("#evin");if(ei)ei.onclick=function(){EVSUB="inv";inviteTab();};}}
function evBack(el){var tb=el.querySelector(".home");if(!tb)return;var b=$('<button class="evback" id="evbk">‹ 이벤트</button>');tb.insertBefore(b,tb.firstChild);b.onclick=function(){EVSUB="hub";QSUB="e";eventTab();};}
/* 친구 초대 */
function inviteTab(){TAB="event";EVSUB="inv";
 var cfg=S.inv||{cap:10,gems:2000,inf_min:7200,count:0,list:[]};
 var gems=cfg.gems||2000,days=Math.round((cfg.inf_min||7200)/1440);
 var h=topbar()+'<div class="home invp">'+
 '<div class="invhd"><img src="img/finny_rw_gift.png" alt=""><div><b>친구 초대 이벤트</b><div class="small">친구가 가입할 때 <b>추천인 아이디</b>에 내 아이디를 넣으면 나한테 선물이 와!</div></div></div>'+
 '<div class="invrw"><div><img class="ico" src="img/em/i_gem.png" alt=""><b>'+gems.toLocaleString()+'</b><small>보석</small></div><div><img class="ico" src="img/em/i_infinity.png" alt=""><b>'+days+'일</b><small>무한 하트</small></div></div>'+
 '<div class="small" style="text-align:center;margin:-2px 0 10px">초대 1명마다 · 최대 '+(cfg.cap||10)+'명까지 받을 수 있어</div>';
 if(!hasServer()||!loggedIn()){h+='<div class="goal" style="text-align:center"><b>로그인하면 내 추천인 아이디가 생겨</b><div class="small" style="margin:6px 0 10px">초대 보상은 로그인한 계정으로 들어와.</div><button class="btn blue" id="ilg">로그인 / 회원가입</button></div></div>';
  var el0=mount(h);evBack(el0);el0.querySelector("#ilg").onclick=function(){authScreen("login");};return;}
 h+='<div class="lbl">내 추천인 아이디</div><div class="invcode"><span id="icode">'+esc(S.acc.username)+'</span><button class="mini-btn ok" id="icp">복사</button></div>'+
 '<button class="btn" id="ish">📨 친구한테 초대 메시지 보내기</button>'+
 '<div class="lbl" style="margin-top:14px">👥 내가 초대한 친구 <span class="small" id="icnt">'+(S.inv?S.inv.count+' / '+(cfg.cap||10)+'명':'불러오는 중…')+'</span></div><div id="ilist" class="goal">'+invListHTML(S.inv)+'</div>'+
 '<div class="goal small" style="margin-top:10px">📌 이렇게 하면 돼<br>1. 초대 메시지를 친구한테 보내기<br>2. 친구가 앱을 깔고 <b>회원가입</b>할 때 <b>추천인 아이디</b> 칸에 내 아이디 입력<br>3. 가입하자마자 둘이 자동으로 친구가 되고, 내 앱을 켜면 선물이 들어와 🎁</div></div>';
 var el=mount(h);evBack(el);
 el.querySelector("#icp").onclick=function(){copyText(S.acc.username,"추천인 아이디를 복사했어");};
 el.querySelector("#ish").onclick=shareInvite;
 rpc("my_invites",{p_token:S.acc.token}).then(function(r){if(!r)return;var old=S.inv&&S.inv.count;S.inv=r;save();if(TAB!=="event"||EVSUB!=="inv")return;
  var c=document.getElementById("icnt"),l=document.getElementById("ilist");if(c)c.textContent=r.count+' / '+r.cap+'명';if(l)l.innerHTML=invListHTML(r);
  if(old!==r.count)claimGrants();}).catch(function(e){var l=document.getElementById("ilist");if(l)l.innerHTML='<div class="small">'+(/my_invites|function|schema cache/.test(e.message)?'🛠️ 초대 기능은 곧 열려! 조금만 기다려 줘':esc(e.message))+'</div>';});}
function invListHTML(r){if(!r)return '<div class="small">불러오는 중…</div>';if(!r.list||!r.list.length)return '<div class="small" style="text-align:center">아직 초대한 친구가 없어. 첫 번째 친구를 데려와 볼까?</div>';
 return r.list.map(function(f){return '<div class="invrow"><b>'+esc(f.name)+'</b><span class="small">@'+esc(f.username)+' · '+esc(String(f.at||"").slice(5).replace("-","/"))+'</span><span class="invst'+(f.rw?'':' off')+'">'+(f.rw?'🎁 보상 받음':'보상 한도 초과')+'</span></div>';}).join("");}
function inviteMsg(){return "[내신돌고래 🐬] 하루 5분 내신 복습 같이 하자!\n가입할 때 추천인 아이디에 '"+S.acc.username+"' 넣어 줘 🎁\n앱 받기(안드로이드·아이폰): https://naesindolphin.co.kr";}
function shareInvite(){var t=inviteMsg();
 if(window.Store&&Store.shareText){Store.shareText(t);return;}
 if(navigator.share){navigator.share({text:t}).catch(function(){});return;}
 copyText(t,"초대 메시지를 복사했어. 카톡에 붙여 넣어 줘!");}
function copyText(t,msg){
 if(window.Store&&Store.copyText){Store.copyText(t);toast(msg);return;}
 var done=function(){toast(msg);},fb=function(){var ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done();}catch(e){toast("복사가 안 돼. 길게 눌러서 복사해 줘");}ta.remove();};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb();}
/* 추천인 링크(?ref=)로 들어오면 가입 칸에 미리 채우기 */
(function(){try{var m=/[?&]ref=([A-Za-z0-9_]{3,16})/.exec(location.search||"");if(m)window.REF_PREFILL=m[1];}catch(e){}})();
/* --- 계정 복구 이메일 (Supabase Auth 이메일 OTP로 본인 확인) --- */
function authApi(path,body){if(!hasServer())return Promise.reject(new Error("서버가 아직 설정되지 않았어"));
 return fetch(S.surl.replace(/\/+$/,"")+"/auth/v1/"+path,{method:"POST",headers:{"apikey":S.skey,"Content-Type":"application/json"},body:JSON.stringify(body)})
 .then(function(r){return r.text().then(function(t){var j={};try{j=t?JSON.parse(t):{};}catch(e){}if(!r.ok)throw new Error(otpErr(j.msg||j.error_description||j.message||t,r.status));return j;});});}
function otpErr(m,st){m=String(m||"");var s=/after (\d+) seconds?/.exec(m);if(s)return s[1]+"초 뒤에 다시 보내 줘";
 if(/expired|invalid|Token has/i.test(m))return "코드가 틀렸거나 시간이 지났어";
 if(/rate limit|too many/i.test(m)||st===429)return "잠깐! 너무 자주 보냈어. 조금 있다 다시 해 줘";
 if(/sending|smtp|email/i.test(m)&&st>=500)return "메일을 못 보냈어. 잠시 후 다시 해 줘";
 if(/Signups not allowed|disabled/i.test(m))return "지금은 이메일 인증을 쓸 수 없어";
 if(/valid email|format/i.test(m))return "이메일 주소를 확인해 줘";return m||"오류가 났어";}
function rpcJwt(fn,body,jwt){var u=S.surl.replace(/\/+$/,"")+"/rest/v1/rpc/"+fn;var hd={"apikey":S.skey,"Content-Type":"application/json","Authorization":"Bearer "+jwt};
 return fetch(u,{method:"POST",headers:hd,body:JSON.stringify(body)}).then(function(r){return r.text().then(function(t){if(!r.ok){var m=t;try{m=JSON.parse(t).message||t;}catch(e){}if(/login required/.test(m))m="로그인이 만료됐어. 다시 로그인해 줘";throw new Error(m);}return t?JSON.parse(t):null;});});}
var EMRE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* 2단계 시트: 이메일 → 코드. onVerified(jwt,email)이 Promise를 돌려주면 끝날 때까지 기다림 */
function otpSheet(o){var sh=$('<div class="sheet"><div class="sh-in otps"><div class="qt">'+o.title+'</div><div class="small" style="margin-bottom:10px">'+o.desc+'</div>'+(o.extra||'')+
 '<input class="inp" id="oem" type="email" inputmode="email" autocomplete="email" placeholder="이메일 주소" value="'+esc(o.email||"")+'">'+
 '<button class="btn" id="osd">인증 코드 받기</button><div id="ost2" style="display:none"><div class="small" id="omsg" style="margin:4px 0 8px"></div>'+
 '<input class="inp" id="ocd" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="메일로 온 숫자 코드">'+(o.after||'')+'<button class="btn" id="ook">'+(o.okText||"확인")+'</button><button class="linkbtn" id="ors">코드 다시 받기</button></div>'+
 '<button class="shx" id="ocx" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);
 var q=function(s){return sh.querySelector(s);},em="",busy=false,cd=0,tm=null;
 var tick=function(){var r=q("#ors");if(!r)return;if(cd>0){r.disabled=true;r.textContent="코드 다시 받기 ("+cd+"초)";cd--;tm=setTimeout(tick,1000);}else{r.disabled=false;r.textContent="코드 다시 받기";}};
 var send=function(){if(busy)return;em=q("#oem").value.trim().toLowerCase();if(!EMRE.test(em)){toast("이메일 주소를 확인해 줘");return;}if(o.pre&&o.pre()===false)return;
  busy=true;q("#osd").disabled=true;authApi("otp",{email:em,create_user:true}).then(function(){busy=false;q("#osd").style.display="none";q("#oem").disabled=true;q("#ost2").style.display="";
   q("#omsg").innerHTML="📨 <b>"+esc(em)+"</b>로 코드를 보냈어. 메일함(스팸함도!)을 확인해 줘";cd=60;clearTimeout(tm);tick();setTimeout(function(){try{q("#ocd").focus();}catch(e){}},200);})
  .catch(function(e){busy=false;q("#osd").disabled=false;toast(e.message);});};
 q("#osd").onclick=send;q("#ors").onclick=function(){q("#osd").style.display="none";busy=false;send();};
 q("#ook").onclick=function(){if(busy)return;var c=q("#ocd").value.replace(/\D/g,"");if(c.length<6){toast("메일로 온 코드를 넣어 줘");return;}if(o.check&&o.check(q)===false)return;
  busy=true;q("#ook").disabled=true;authApi("verify",{type:"email",email:em,token:c}).then(function(j){if(!j.access_token)throw new Error("인증에 실패했어");return o.onVerified(j.access_token,em,q);})
  .then(function(){clearTimeout(tm);sh.remove();}).catch(function(e){busy=false;q("#ook").disabled=false;toast(e.message);});};
 q("#ocx").onclick=function(){clearTimeout(tm);sh.remove();};return sh;}
function emailSheet(done){if(!loggedIn()){toast("로그인이 필요해");return;}
 otpSheet({title:"🔑 계정 복구 이메일",desc:"비밀번호를 잊었을 때 이 이메일로 코드를 받아서 새 비밀번호를 만들 수 있어. 친구들한테는 안 보여.",okText:"등록하기",
  onVerified:function(jwt){return rpcJwt("set_recovery_email",{p_token:S.acc.token},jwt).then(function(r){S.acc.hasEm=true;S.acc.em=maskEm(r&&r.email);save();toast("복구 이메일 등록 완료 ✅");if(done)done();});}});}
function maskEm(e){e=String(e||"");var p=e.split("@");if(p.length<2)return e;var a=p[0];return a.slice(0,2)+new Array(Math.max(a.length-2,1)+1).join("*")+"@"+p[1];}
function forgotSheet(prefill){
 otpSheet({title:"🔑 비밀번호 재설정",desc:"계정에 등록해 둔 <b>복구 이메일</b>로 코드를 받아서 새 비밀번호를 만들어. 복구 이메일을 등록 안 했다면 관리자한테 문의해 줘.",
  extra:'<input class="inp" id="ofu" autocapitalize="off" autocomplete="username" placeholder="아이디" value="'+esc(prefill||"")+'">',
  after:'<input class="inp" id="onp" type="password" autocomplete="new-password" placeholder="새 비밀번호 (6자 이상)"><input class="inp" id="onp2" type="password" autocomplete="new-password" placeholder="새 비밀번호 확인">',
  okText:"비밀번호 바꾸기",
  pre:function(){var u=document.getElementById("ofu");if(!u||!u.value.trim()){toast("아이디를 넣어 줘");return false;}u.disabled=true;},
  check:function(q){var p=q("#onp").value,p2=q("#onp2").value;if(p.length<6){toast("비밀번호는 6자 이상");return false;}if(p!==p2){toast("비밀번호 확인이 달라");return false;}},
  onVerified:function(jwt,em,q){var u=q("#ofu").value.trim(),p=q("#onp").value;
   return rpcJwt("reset_password_email",{p_username:u,p_new:p},jwt).then(function(r){toast("비밀번호를 바꿨어! 바로 로그인할게");
    return rpc("login",{p_username:(r&&r.username)||u,p_password:p}).then(function(lr){afterLogin(lr);S.acc.hasEm=true;save();home();});});}});}
/* 복구 이메일 미등록 알림(한 번만) */
function ntOff(){try{if(window.Store){return !!S.pokeOff||!!(Store.notifOk&&!Store.notifOk());}if(!wpSupported())return false;return !wpOn();}catch(e){return false;}}
function notifNag(){if(!hasServer()||!loggedIn()||S.ntNag===today()||!ntOff())return;
 whenFree(function(){if(S.ntNag===today()||!loggedIn()||!ntOff())return;S.ntNag=today();save();
  var den=!window.Store&&window.Notification&&Notification.permission==="denied";
  var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="qt">알림을 켜 줘!</div><div class="small" style="margin:6px 0 12px">'+(den?"이 브라우저에서 알림이 막혀 있어. 주소창 옆 🔒(사이트 설정) → 알림 → 허용으로 바꾼 뒤 다시 열어 줘.":"친구가 찌르거나 대결을 신청하면 앱을 닫아 둬도 바로 알려 줄게 🔔")+'</div>'+(den?'':'<button class="btn" id="ntgo">알림 켜기</button>')+'<button class="linkbtn" id="ntlt">'+(den?"알겠어":"나중에 (설정 → 🔔 알림에서 켤 수 있어)")+'</button></div></div>');
  document.body.appendChild(sh);sh.querySelector("#ntlt").onclick=function(){sh.remove();};
  var go=sh.querySelector("#ntgo");if(go)go.onclick=function(){go.disabled=true;
   if(window.Store){S.pokeOff=false;save();nativeSync();if(Store.askNotif)Store.askNotif();sh.remove();toast("🔔 알림을 켰어!");return;}
   wpEnable().then(function(){sh.remove();toast("🔔 알림을 켰어! 친구가 찌르면 바로 알려 줄게");}).catch(function(e){go.disabled=false;toast(e.message);});};});}
function emailNag(){if(!hasServer()||!loggedIn()||S.emNag===today()||(S.acc&&S.acc.hasEm))return;
 rpc("my_account",{p_token:S.acc.token}).then(function(r){if(!r||!loggedIn())return;S.acc.hasEm=!!r.has_email;S.acc.em=r.email||"";save();if(r.has_email){S.emNag=1;save();return;}
  nfAdd("e","em"+today(),"🔑 계정 복구 이메일을 등록해 줘","비밀번호를 잊어도 이메일로 다시 만들 수 있어",{act:"em"});whenFree(function(){if(S.emNag===today()||!loggedIn())return;S.emNag=today();save();
   var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="qt">계정 복구 이메일을 등록해 줘!</div><div class="small" style="margin:6px 0 12px">비밀번호를 잊어버려도 이메일로 코드를 받아서 다시 만들 수 있어. 1분이면 끝나 🔑</div><button class="btn" id="ngo">지금 등록하기</button><button class="linkbtn" id="nlt">나중에 (프로필 설정에서 할 수 있어)</button></div></div>');
   document.body.appendChild(sh);sh.querySelector("#ngo").onclick=function(){sh.remove();emailSheet(function(){if(TAB==="me")myProfile();});};sh.querySelector("#nlt").onclick=function(){sh.remove();};});})
 .catch(function(){});}
function accEmailHTML(){if(!loggedIn())return "";var has=S.acc.hasEm;
 return '<div class="goal emrow"><span><b>🔑 계정 복구 이메일</b><div class="small">'+(has?esc(S.acc.em||"등록됨")+' · 비밀번호를 잊으면 여기로 코드가 와':'<span style="color:var(--r)">아직 등록 안 했어</span> · 비밀번호를 잊었을 때 필요해')+'</div></span><button class="mini-btn'+(has?'':' ok')+'" id="emb">'+(has?'바꾸기':'등록')+'</button></div>';}
/* ===== 2.9 개념 학습(새 개념 카드) · 단어 조립 · 드래그 분류 · 건너뛰기 ===== */
var GLRE=null;
/* 2.14.2.t10 한국사: 문제 글 속 카드 있는 개념에 밑줄, 누르면 카드 내용 짧게(사회 s30 GLOSS처럼). 답이 보이지 않게: 답·보기에 나온 개념은 빼고, OX·틀린 곳 찾기는 채점 뒤에만 */
var HKGL=null,HKRE=null;
function hkGloss(){if(HKGL)return HKGL;HKGL={};var C=typeof CK!=="undefined"?CK:{d:{}};COURSES.forEach(function(c){if(c.id!=="hk")return;c.units.forEach(function(u){if(u.ov)return;cgTerms(u.id).forEach(function(t){var nm=cgBase(t.a);if(nm.length<2||HKGL[nm]||CGGEN[nm]||/^[0-9]+$/.test(nm))return;var d=String(C.d[u.id+"|"+t.a]||C.d[t.a]||t.q),i=d.search(/다\.(\s|$)/);if(i>0)d=d.slice(0,i+2);if(d.length>110)d=d.slice(0,108)+"…";var y=cgYear(t);HKGL[nm]={k:KW[cardKind(t)]||"개념",y:y&&/1[89][0-9]{2}|20[0-2][0-9]/.test(String(t.q+t.a))?yrTxt(y):"",d:d};});});});
 var ks=Object.keys(HKGL).sort(function(a,b){return b.length-a.length;}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");});HKRE=ks.length?new RegExp(ks.join("|"),"g"):null;return HKGL;}
function hkAnsTxt(x){var a=[];if(typeof x.a==="string")a.push(x.a);if(x.o)a=a.concat(x.o.map(String));if(x.pairs)x.pairs.forEach(function(p){a.push(String(p[0]),String(p[1]));});(x.alt||[]).forEach(function(z){a.push(String(z));});return a.join("|");}
function hkGlossify(root,x,after){if(!root||!x||UNIT_OF[x.u]!=="hk")return;hkGloss();if(!HKRE)return;if(!after&&(x.t==="ox"||x.t==="spot"||x.t==="fill"||x.t==="type"||x.cg&&x.nw))return;var ban=after?"":hkAnsTxt(x);
 root.querySelectorAll(".qt").forEach(function(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),ns=[],n;while((n=w.nextNode()))ns.push(n);
  ns.forEach(function(t){if(t.parentNode&&t.parentNode.closest&&t.parentNode.closest(".gw,.lw,.hw,button,.opt,.blank,.slb,.ans,.mine"))return;var s=t.nodeValue;HKRE.lastIndex=0;if(!HKRE.test(s))return;HKRE.lastIndex=0;var f=document.createDocumentFragment(),last=0,m,hit=0;
   while((m=HKRE.exec(s))){if(ban&&ban.indexOf(m[0])>=0)continue;if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));var sp=document.createElement("span");sp.className="gw hw";sp.textContent=m[0];sp.setAttribute("data-h",m[0]);f.appendChild(sp);last=m.index+m[0].length;hit=1;}
   if(!hit)return;if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t);});});}
function glossify(root){if(typeof GLOSS==="undefined"||!root)return;if(!GLRE){var ks=Object.keys(GLOSS).sort(function(a,b){return b.length-a.length;}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");});GLRE=new RegExp(ks.join("|"),"g");}
 root.querySelectorAll(".qt,.lex,.gloss-ok").forEach(function(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),ns=[],n;while((n=w.nextNode()))ns.push(n);
  ns.forEach(function(t){if(t.parentNode&&t.parentNode.closest&&t.parentNode.closest(".gw,.lw"))return;var s=t.nodeValue;GLRE.lastIndex=0;if(!GLRE.test(s))return;GLRE.lastIndex=0;var f=document.createDocumentFragment(),last=0,m;
   while((m=GLRE.exec(s))){if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));var sp=document.createElement("span");sp.className="gw";sp.textContent=m[0];sp.setAttribute("data-g",m[0]);f.appendChild(sp);last=m.index+m[0].length;}
   if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t);});});}
document.addEventListener("click",function(e){var old=document.querySelector(".gpop");var g=e.target.closest&&e.target.closest(".gw,mark.sk[data-sk]");if(old){old.remove();if(!g||old._for===g)return;}if(!g)return;var skn=g.getAttribute("data-sk");if(skn){var r0=g.getBoundingClientRect(),p0=document.createElement("div");p0.className="gpop skp";p0._for=g;p0.innerHTML="<b>"+esc(g.textContent)+"<small>"+({d:"구분 키워드",f:"특징",i:"중요"}[(g.className.match(/sk-([dfi])/)||[])[1]]||"")+"</small></b>"+esc(skn);document.body.appendChild(p0);var w0=p0.offsetWidth,x0=Math.max(10,Math.min(window.innerWidth-w0-10,r0.left+r0.width/2-w0/2));p0.style.left=x0+"px";p0.style.top=(r0.bottom+window.scrollY+8)+"px";p0.style.setProperty("--ax",(r0.left+r0.width/2-x0)+"px");return;}var hk=g.getAttribute("data-h"),hv=hk&&HKGL&&HKGL[hk];if(!hv&&typeof GLOSS==="undefined")return;
 var r=g.getBoundingClientRect(),p=document.createElement("div");p.className="gpop"+(hv?" hkp":"");p._for=g;p.innerHTML=hv?"<b>"+esc(hk)+"<small>"+esc(hv.k)+(hv.y?" · "+esc(hv.y):"")+"</small></b>"+esc(hv.d):"<b>"+esc(g.getAttribute("data-g"))+"</b>"+esc(GLOSS[g.getAttribute("data-g")]||"");document.body.appendChild(p);
 var w=p.offsetWidth,x=Math.max(10,Math.min(window.innerWidth-w-10,r.left+r.width/2-w/2));p.style.left=x+"px";p.style.top=(r.bottom+window.scrollY+8)+"px";p.style.setProperty("--ax",(r.left+r.width/2-x)+"px");});
var LFIN=["finny_read","finny_happy","finny_wave","finny_cheer"];
function learnCard(x,qa,chk){if(x.dt)return dtCard(x,qa,chk);var k=L.q.slice(0,L.i).filter(function(z){return z.t==="learn";}).length;
 var img=x.im?"img/fin/"+x.im+".png":"img/"+LFIN[k%LFIN.length]+".png";
 qa.appendChild($('<div class="lnq">이 개념을 배워 보자</div>'));
 qa.appendChild($('<div class="lrow"><img class="lfin pop" src="'+img+'" alt=""><div class="lbub"><span class="lw">'+esc(x.w)+'</span></div></div>'));
 qa.appendChild($('<div class="ldef">'+esc(x.d)+'</div>'));
 if(x.ex)qa.appendChild($('<div class="lex">💡 '+esc(x.ex)+'</div>'));
 chk.disabled=false;chk.textContent="알겠어!";chk.classList.add("blue");
 var ft=document.getElementById("ft");ft.querySelector(".in").insertBefore($('<button class="linkbtn lskip" id="lsk">이미 아는 개념이야 · 넘기기</button>'),chk.nextSibling);document.getElementById("lsk").onclick=nextLearn;}
function explain(x){if(L&&L.exOv&&L.exOv.x===x)return L.exOv.t;var s=x.e||"";if(x.u==="s30"&&typeof GLOSS!=="undefined"){var txt=[x.q,x.nw||"",(x.o||[]).join(" "),String(x.a),(x.it||[]).join(" "),(x.cat||[]).join(" "),(x.pairs||[]).map(function(p){return p.join(" ");}).join(" ")].join(" "),seen={},ls=[];
 Object.keys(GLOSS).sort(function(a,b){return b.length-a.length;}).forEach(function(k){if(ls.length>=4||txt.indexOf(k)<0)return;for(var z in seen)if(z.indexOf(k)>=0)return;seen[k]=1;ls.push("· "+k+": "+GLOSS[k]);});if(ls.length)s+=(s?"\n\n":"")+"📖 개념 정리"+"\n"+ls.join("\n");}return s;}
function dtCard(x,qa,chk){qa.appendChild($('<div class="lnq">'+esc(x.lq||x.lh||(genU(x.u)&&!x.lh?"📖 방금 배운 "+genKW(x.u,x.kd)+", 자세히 보기":"")||("📖 방금 배운 "+(KW[x.kd]||"개념")+", 자세히 보기"))+'</div>'));
 qa.appendChild($(cardHtml(x)));if(x.ckey)cardSave(x);
 chk.disabled=false;chk.textContent="알겠어!";chk.classList.add("blue");}
/* 2.14.1.t4 카드 그리기(학습 화면·보관소 같이 씀): 종류 표시, 인물은 방금 배운 일 크게 + 그 전에 한 일(최근→예전), 문서는 사료 원문 */
/* 2.14.2.t10 사료 원문 키워드 색 밑줄(CK.sk): d 구분 · f 특징 · i 중요, 누르면 설명(.gpop) */
function skMark(txt,sk){var h=esc(txt);(sk||[]).slice().sort(function(a,b){return b[0].length-a[0].length;}).forEach(function(p){var e=esc(p[0]),i=h.indexOf(e);if(i<0)return;var pre=h.slice(0,i);if((pre.match(/<mark/g)||[]).length>(pre.match(/<\/mark>/g)||[]).length)return;h=pre+'<mark class="sk sk-'+p[1]+'" data-sk="'+esc(p[2])+'">'+e+'</mark>'+h.slice(i+e.length);});return h;}
function cardHtml(x){var k=x.kd||"c",h=(x.ftl?'<div>'+flTL(x.ftl):'')+'<div class="dtc dk-'+k+'">'+(x.lh?'':'<div class="dtkind">'+(genU(x.u)?genKL(x.u,k):k==="p"?"👤 인물":k==="e"?"⚡ 사건":k==="d"?"📜 문서":k==="s"?"⚖️ 제도·정책":k==="o"?"🏛️ 기관·단체":"💡 개념")+' 카드</div>')+(x.ftl&&x.lh&&x.flw0?'<img class="dtfi" src="img/flow/'+x.flw0+'.png" alt="">':'')+(x.ckey&&SCIMG.indexOf(x.ckey)>=0?'<img class="dtsi" src="img/sc/'+x.ckey.replace("|","_")+'.png" alt="">':'')+'<div class="dtw">'+esc(x.w)+(x.yr?'<span class="dty">'+x.yr+'</span>':'')+'</div>';
 if(x.lh)h+='<div class="dtk">무슨 일이 있었나</div>';
 if(k==="p"&&x.now)h+='<div class="dtnow">'+esc(x.now)+'</div>';
 if(x.d)h+='<div class="dtv">'+esc(x.d)+'</div>';
 if(x.src)h+='<div class="dtsrc"><div class="dtk">📜 '+(UNIT_OF[x.u]==="ss"?"원문 발췌":"사료 원문")+'</div><blockquote>'+skMark(x.src[0],x.sk).replace(/\n/g,"<br>")+'</blockquote>'+(x.sk&&x.sk.length?'<div class="sklg"><span class="sk sk-d">구분 키워드</span><span class="sk sk-f">특징</span><span class="sk sk-i">중요</span><small>밑줄을 누르면 설명</small></div>':'')+'<cite>출처: '+esc(x.src[1])+'</cite></div>';
 if(x.deeds&&x.deeds.length)h+='<div class="dtk">'+(UNIT_OF[x.u]==="ss"?"앞에서 배운 주장·한 일":"그 전에 한 일")+'</div><ul class="dtdeed">'+x.deeds.map(function(d){return '<li><span>'+esc(d[0])+'</span>'+esc(d[1])+'</li>';}).join("")+'</ul>';
 if(x.bd)h+='<div class="dtk">흐름의 경계가 된 사건</div><div class="bdrow">'+x.bd.map(function(b,k){return '<span class="bdc'+(k?'':' bd0')+'"><b>'+b[0]+'</b> '+esc(b[1])+'</span>';}).join('')+'</div>';
 if(x.chn&&x.chn.length){h+='<div class="dtk">이렇게 이어졌어</div><div class="flch">'+x.chn.map(function(c){return '<div class="fcb fcc">'+esc(c[0])+'</div><div class="fca">⬇</div><div class="fcb fcr">'+esc(c[1])+'</div>';}).join('<div class="fcs"></div>')+'</div>';}else if(x.facts&&x.facts.length)h+='<div class="dtk">'+(x.lh?'이렇게 이어졌어':'알아 두기')+'</div><ul class="dtf">'+x.facts.map(function(f){return '<li>'+esc(f)+'</li>';}).join("")+'</ul>';if(x.tms&&x.tms.length)h+='<div class="dtk">이 시기를 부를 때 쓰는 말</div><div class="dttm">'+x.tms.map(function(t){return '<span>'+esc(t)+'</span>';}).join("")+'</div>';
 if(x.dg)h+=dgHTML(x.dg);
 if(x.ex)h+='<div class="dtx">💡 '+esc(x.ex)+'</div>';
 return h+'</div>'+(x.ftl?'</div>':'');}
/* 카드 보관소: 본 카드를 모아 둠(S.cards[키]={u 단원, n 이름, y 연도(인물은 가장 늦게 배운 일), t 처음 본 시각}) */
function cardSave(x){S.cards=S.cards||{};var c=S.cards[x.ckey];if(!c){S.cards[x.ckey]={u:x.u,n:x.w,k:x.kd,y:x.yy||0,t:Date.now()};S.cardAt=Date.now();save();}else if(x.kd==="p"&&(x.yy||0)>(c.y||0)){c.y=x.yy;c.u=x.u;c.n=x.w;S.cardAt=Date.now();save();}}
function cardOf(key){var c=(S.cards||{})[key];if(!c)return null;if(genU(c.u)&&typeof SC2!=="undefined"){var o0=GEN(c.u).card(key.split("|")[1]);if(!o0)return null;o0.u=c.u;return o0;}var t=null;cgTerms(c.u).forEach(function(z){if(z.a===c.n)t=z;});if(!t)return null;var o=cgCard(c.u,t,"",null);
 if(o.kd==="p"&&UNIT_OF[c.u]==="hk"){var pd=(CK.pd[cgBase(t.a)]||[]).filter(function(p){return !c.y||beforeY(p[0],c.y);});o.deeds=pd.sort(function(a,b){return b[0]-a[0];}).map(function(p){return [yrTxt(p[0]),p[1]];});}return o;}
function cardSheet(){var all=Object.keys(S.cards||{}).filter(function(k){return UNIT_OF[S.cards[k].u]===S.course;}),cur="all";
 var sh=$('<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct">🗂️ 카드 보관소</div><div class="small" style="margin:4px 0 10px">개념학습에서 본 카드가 모여. 인물 카드는 배울수록 한 일이 쌓여.</div><div class="chips cdch"></div><div class="cdls"></div></div></div>');document.body.appendChild(sh);
 var ch=sh.querySelector(".cdch"),ls=sh.querySelector(".cdls");
 function cnt(k){return all.filter(function(z){return k==="all"||S.cards[z].k===k;}).length;}
 function draw(){ch.innerHTML=(S.course==="sc"?[["all","전체"],["c","💡 개념"],["e","⚡ 현상"],["m","🧪 물질"],["t","⚙️ 장치·기술"],["n","☀️ 에너지"],["b","🧫 생물"],["y","⏳ 시대"],["l","⚖️ 법칙"],["p","👤 인물"],["d","🤝 협약"]].filter(function(c){return c[0]==="all"||cnt(c[0])>0;}):S.course==="ss"?[["all","전체"],["c","💡 개념"],["p","👤 인물"],["s","⚖️ 제도·정책"],["d","📜 문서"],["o","🏛️ 기관·단체"],["e","⚡ 사건"]]:[["all","전체"],["c","💡 개념"],["p","👤 인물"],["e","⚡ 사건"],["d","📜 문서"]]).filter(function(c){return c[0]==="all"||c[0]!=="e"||S.course!=="ss"||cnt("e")>0;}).map(function(c){return '<button class="cchip2'+(cur===c[0]?' sel':'')+'" data-k="'+c[0]+'">'+c[1]+' '+cnt(c[0])+'</button>';}).join("");
  ch.querySelectorAll("button").forEach(function(b){b.onclick=function(){cur=b.getAttribute("data-k");draw();};});
  var ks=all.filter(function(z){return cur==="all"||S.cards[z].k===cur;}).sort(function(a,b){return (uOrd(S.cards[a].u)-uOrd(S.cards[b].u))||((S.cards[a].y||0)-(S.cards[b].y||0));});
  ls.innerHTML=ks.length?ks.map(function(z){var c=S.cards[z];return '<button class="cdit dk-'+c.k+'" data-c="'+esc(z)+'"><b>'+esc(c.n)+'</b><small>'+esc((unitOf(c.u)||{}).title||"")+'</small></button>';}).join(""):'<div class="small" style="padding:20px 0;text-align:center">아직 모은 카드가 없어. 개념학습을 하면 여기 쌓여!</div>';
  ls.querySelectorAll(".cdit").forEach(function(b){b.onclick=function(){var o=cardOf(b.getAttribute("data-c"));if(!o)return;ch.style.display="none";ls.innerHTML='<button class="linkbtn cdbk">← 목록으로</button>'+cardHtml(o);ls.querySelector(".cdbk").onclick=function(){ch.style.display="";draw();};};});}
 draw();function close(){sh.remove();if(TAB==="learn")learn();}sh.querySelector(".shx").onclick=close;sh.onclick=function(e){if(e.target===sh)close();};}
function nextLearn(){if(!L)return;L.state="fb";L.done++;play("correct");L.i++;if(L.i>=L.q.length)finish();else render();}
/* 단어 조립 (단어 조립) */
function buildQ(x,qa,chk){qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));
 L.btk=x.a.concat(x.d||[]);var idx=L.btk.map(function(_,k){return k;}),b=shuf(idx),tr=0;while(b.slice(0,x.a.length).join()===idx.slice(0,x.a.length).join()&&tr++<6)b=shuf(idx);
 L.bord=b;L.bp=[];L.bline=$('<div class="bline"></div>');L.bbank=$('<div class="bbank"></div>');qa.appendChild(L.bline);qa.appendChild(L.bbank);drawBuild();}
function drawBuild(){var x=L.q[L.i];L.bline.innerHTML="";L.bbank.innerHTML="";
 L.bp.forEach(function(k,p){var c=$('<button class="chip bchip">'+esc(L.btk[k])+'</button>');c.onclick=function(){if(L.state!=="ask")return;L.bp.splice(p,1);play("tap");drawBuild();};L.bline.appendChild(c);});
 L.bord.forEach(function(k){var used=L.bp.indexOf(k)>=0;var c=$('<button class="chip bchip'+(used?" used":"")+'">'+esc(L.btk[k])+'</button>');if(!used)c.onclick=function(){if(L.state!=="ask")return;L.bp.push(k);play("tap");drawBuild();};L.bbank.appendChild(c);});
 document.getElementById("chk").disabled=!L.bp.length;}
/* 드래그 분류 */
function dragQ(x,qa,chk){qa.appendChild($('<div class="qt">'+esc(x.q)+'</div>'));L.dpos=x.it.map(function(){return -1;});L.dord=shuf(x.it.map(function(_,k){return k;}));L.dsel=-1;
 var bins=$('<div class="dbins c'+x.cat.length+'"></div>');x.cat.forEach(function(c,ci){var b=$('<div class="dbin" data-ci="'+ci+'"><div class="dbh">'+esc(c)+'</div><div class="dbz"></div></div>');b.onclick=function(e){if(L.state!=="ask"||e.target.closest(".dchip"))return;if(L.dsel>=0){L.dpos[L.dsel]=ci;L.dsel=-1;play("tap");drawDrag();}};bins.appendChild(b);});
 qa.appendChild(bins);qa.appendChild($('<div class="lbl dlbl">카드를 끌어다 놓거나, 탭한 다음 칸을 탭해</div>'));L.dpool=$('<div class="dpool" data-ci="-1"></div>');qa.appendChild(L.dpool);L.dpool.onclick=function(e){if(L.state!=="ask"||e.target.closest(".dchip"))return;if(L.dsel>=0){L.dpos[L.dsel]=-1;L.dsel=-1;drawDrag();}};L.dbins=bins;drawDrag();}
function drawDrag(){var x=L.q[L.i];L.dbins.querySelectorAll(".dbz").forEach(function(z){z.innerHTML="";});L.dpool.innerHTML="";
 L.dord.forEach(function(k){var c=$('<div class="dchip'+(L.dsel===k?" sel":"")+'">'+esc(x.it[k])+'</div>');c.dataset.k=k;dragBind(c,k);
  if(L.dpos[k]<0)L.dpool.appendChild(c);else L.dbins.querySelector('[data-ci="'+L.dpos[k]+'"] .dbz').appendChild(c);});
 if(L.dpos.indexOf(-1)<0)L.dpool.appendChild($('<div class="empty">다 넣었어! 확인 눌러</div>'));
 document.getElementById("chk").disabled=L.dpos.indexOf(-1)>=0;}
function dragBind(c,k){var sx=0,sy=0,gh=null,moved=false,pid=null;
 c.addEventListener("pointerdown",function(e){if(L.state!=="ask")return;sx=e.clientX;sy=e.clientY;moved=false;pid=e.pointerId;try{c.setPointerCapture(pid);}catch(_){}});
 c.addEventListener("pointermove",function(e){if(pid!==e.pointerId||L.state!=="ask")return;var dx=e.clientX-sx,dy=e.clientY-sy;
  if(!moved&&Math.abs(dx)+Math.abs(dy)>8){moved=true;var r=c.getBoundingClientRect();gh=c.cloneNode(true);gh.className="dchip ghost";gh.style.width=r.width+"px";gh.style.left=r.left+"px";gh.style.top=r.top+"px";gh._ox=sx-r.left;gh._oy=sy-r.top;document.body.appendChild(gh);c.classList.add("lift");}
  if(moved&&gh){gh.style.left=(e.clientX-gh._ox)+"px";gh.style.top=(e.clientY-gh._oy)+"px";var t=dropAt(e.clientX,e.clientY);document.querySelectorAll(".dbin.hov,.dpool.hov").forEach(function(z){if(z!==t)z.classList.remove("hov");});if(t)t.classList.add("hov");}});
 function end(e){if(pid!==e.pointerId)return;pid=null;document.querySelectorAll(".hov").forEach(function(z){z.classList.remove("hov");});
  if(moved){var t=gh?dropAt(e.clientX,e.clientY):null;if(gh)gh.remove();gh=null;if(t&&e.type==="pointerup"){L.dpos[k]=+t.getAttribute("data-ci");L.dsel=-1;play("tap");}drawDrag();return;}
  if(e.type!=="pointerup"||L.state!=="ask")return;
  if(L.dpos[k]>=0&&L.dsel<0){L.dpos[k]=-1;drawDrag();return;}
  L.dsel=L.dsel===k?-1:k;drawDrag();}
 c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end);}
function dropAt(x,y){var el=document.elementFromPoint(x,y);if(!el)return null;return el.closest(".dbin,.dpool");}
/* 건너뛰기 테스트 */
function jumpLives(){var n=L.jump.lives+1;return '<span class="jlv">'+(n>0?new Array(n+1).join("⏩"):"")+'</span>';}
function jumpTest(key,to){regen();var path=buildPath(key),pool=[];path.forEach(function(p,j){if(j<to&&p.t==="lesson")pool=pool.concat(p.items.filter(function(x){return x.t!=="learn"&&!x.nw;}));});
 if(!pool.length){toast("건너뛸 내용이 없어");return;}
 var n=Math.min(to>=path.length?10:8,pool.length),sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_cheer.png" alt=""><div class="nct" style="color:var(--ink)">⏩ 건너뛰기 테스트</div><div class="bubble solo">'+n+'문제 중 <b>3개 이상 틀리면</b> 실패야.<br>하트는 안 줄어! 통과하면 '+(to>=path.length?"이 단원을 바로 끝내":"여기까지 바로 열어")+'.</div><button class="btn blue" id="go">도전하기</button><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelector("#go").onclick=function(){sh.remove();var q=shuf(pickFresh(pool,n));L={uid:baseId(key),key:key,jump:{to:to,lives:2},practice:true,q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:S.combo||0};render();};}
/* 2.17.2.t1 심화·극난도 바로 가기 테스트(희성: 진짜 어려운 테스트 통과하면 넘어가기). 심화 = 극난도·심화 문제 섞어 10문제, 극난도 = 극난도 문제만 10문제, 둘 다 2개 틀리면 실패. 통과하면 앞 단계(본 경로 / 심화 경로)를 끝난 걸로 */
function jumpHard(tk){regen();var uid=baseId(tk),toX=/!$/.test(tk),prev=toX?uid+"+":uid,pp=buildPath(prev);
 var take=function(k){var a=[];buildPath(k).forEach(function(p){if(p.t==="lesson"||p.t==="review"||p.t==="trophy"){try{(p.items||[]).forEach(function(x){if(x&&x.t!=="learn"&&!x.nw&&!x.lrn&&a.indexOf(x)<0)a.push(x);});}catch(e){}}});return a;};
 var hx=take(uid+"!"),ha=take(uid+"+"),n=10,pool;
 if(toX)pool=pickFresh(hx,Math.min(n,hx.length));else{var nx=Math.min(hx.length,6);pool=pickFresh(hx,nx).concat(pickFresh(ha,Math.min(ha.length,n-nx)));}
 if(pool.length<5){toast("테스트를 만들 문제가 모자라");return;}
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_read.png" alt=""><div class="nct" style="color:var(--ink)">'+(toX?"💀 극난도 바로 가기 테스트":"⏩ 심화 바로 가기 테스트")+'</div><div class="bubble solo">'+(toX?"극난도 문제":"심화·극난도 문제")+' '+pool.length+'개, <b>2개 틀리면 실패</b>야. 진짜 어려워!<br>하트는 안 줄어. 통과하면 '+(toX?"심화 단계를 끝낸 걸로 치고 극난도가 열려":"단원 레슨을 끝낸 걸로 치고 심화 단계가 열려")+'.</div><button class="btn blue" id="go">도전하기</button><button class="shx" id="cx" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#cx").onclick=function(){sh.remove();};
 sh.querySelector("#go").onclick=function(){sh.remove();var q=shuf(pool.slice());L={uid:uid,key:prev,jump:{to:pp.length,lives:1,hard:toX?2:1},practice:true,q:q,i:0,total:q.length,done:0,xp:0,retry:{},combo:S.combo||0};render();};}
function jumpEnd(ok){var j=L.jump,key=L.key;L=null;
 if(ok){if(!S.path)S.path={};S.path[key]=Math.max(pathDone(key),j.to);markLast(key,j.to-1);if(j.hard){var cg="c:"+baseId(key);var cn=buildPath(cg).length;if(cn)S.path[cg]=Math.max(pathDone(cg),cn);if(j.hard===2)S.path[baseId(key)]=Math.max(pathDone(baseId(key)),buildPath(baseId(key)).length);}save();syncUp();play("complete");}
 var h='<div class="lesson"><div class="done"><img class="mascot pop" src="img/finny_'+(ok?"cheer":"sad")+'.png" alt="피니"><h2>'+(ok?(j.hard===2?"극난도 열림! 💀":j.hard?"심화 열림! ⏩":"건너뛰기 성공! ⏩"):"아쉽다!")+'</h2><div class="bubble solo">'+(ok?(j.hard?"이걸 통과하다니, 진짜 고수구나! 🐬":"이미 알고 있었구나! 다음 단계로 바로 가자 🐬"):(j.hard?"진짜 어렵지? 한 단계씩 올라가도 금방이야!":"괜찮아, 여기부터 차근차근 배우면 금방이야!"))+'</div></div><div class="foot"><div class="in"><button class="btn" id="hm">계속</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));document.getElementById("hm").onclick=function(){TAB="learn";learn();};}
/* ===== 2.9 동기화: 진행 기록 병합(이벤트 포함) + 재화 서버 장부 ===== */
function mx(a,b){return Math.max(+a||0,+b||0);}
function mergeObjMax(a,b){a=a||{};b=b||{};var o={};Object.keys(a).concat(Object.keys(b)).forEach(function(k){var x=a[k],y=b[k];if(typeof x==="number"||typeof y==="number")o[k]=mx(x,y);else if(x&&typeof x==="object"&&y&&typeof y==="object")o[k]=mergeObjMax(x,y);else o[k]=x!==undefined?x:y;});return o;}
var _mc0=null;function mergeCloud(c){if(!c)return;if(c.anS&&typeof c.anS==="object")S.anS=Object.assign({},c.anS,S.anS||{});if(c.cards&&typeof c.cards==="object"){S.cards=S.cards||{};Object.keys(c.cards).forEach(function(k){var a=S.cards[k],b=c.cards[k];if(!b||!b.u)return;if(!a)S.cards[k]=b;else if((b.y||0)>(a.y||0)&&a.k==="p"){a.y=b.y;a.u=b.u;a.n=b.n;}});}if(c.flowNm&&(c.flowAt||0)>(S.flowAt||0)){S.flowNm=c.flowNm;S.flowAt=c.flowAt;}if(c.tbk&&(c.tbkAt||0)>(S.tbkAt||0)){var tb0=JSON.stringify(S.tbk||{});S.tbk=c.tbk;S.tbkAt=c.tbkAt;if(S.tbk.sc)S.pgBk=S.tbk.sc;if(tb0!==JSON.stringify(S.tbk)&&S.tbk.hk!==JSON.parse(tb0).hk&&typeof HK2!=="undefined"&&S.course==="hk")setTimeout(function(){try{save();}catch(e){}location.reload();},1500);}setTimeout(function(){try{migSec();}catch(e){}try{hkMig();}catch(e){}},0);if(c.path&&c.pv!==2){try{c.path=migPath(JSON.parse(JSON.stringify(c.path)));}catch(e){}}
 S.xp=mx(S.xp,c.xp);if(c.ulv&&(!S.ulv||c.ulv>S.ulv)){S.ulv=c.ulv;S.lvm=c.lvm||null;}{var cx=typeof c.lvX==="number"?c.lvX:(c.xp||0);if(typeof S.lvX!=="number"||cx>S.lvX)S.lvX=cx;}S.path=mergeObjMax(S.path,c.path);
 if(c.items){S.items=S.items||{};Object.keys(c.items).forEach(function(k){var a=S.items[k],b=c.items[k];if(!a||(b&&(b.seen||0)>(a.seen||0)))S.items[k]=b;});}
 if(c.last&&(!S.last||c.last>S.last)){S.last=c.last;S.streak=c.streak;}else if(c.last===S.last)S.streak=mx(S.streak,c.streak);
 if(c.wk&&S.wk&&c.wk.k===S.wk.k){S.wk.xp=mx(S.wk.xp,c.wk.xp);S.wk.cx=mergeObjMax(S.wk.cx,c.wk.cx);}else if(c.wk&&(!S.wk||c.wk.k>S.wk.k))S.wk=c.wk;
 if(c.daily&&S.daily&&c.daily.d===S.daily.d)S.daily.xp=mx(S.daily.xp,c.daily.xp);else if(c.daily&&(!S.daily||c.daily.d>S.daily.d))S.daily=c.daily;
 S.infUntil=mx(S.infUntil,c.infUntil);if(c.hintN>(S.hintN||0))S.hintN=c.hintN;dropInit();if((c.dropT||0)>(S.dropT||0))S.dropT=c.dropT;if((c.dropC||0)>(S.dropC||0))S.dropC=c.dropC;S.drop=S.dropT%DROPN;S.dblUntil=mx(S.dblUntil,c.dblUntil);
 if(c.badges){var lc=(S.badges||{})._cos,cc=c.badges._cos;S.badges=mergeObjMax(S.badges,c.badges);S.badges._cos=(cc&&(!lc||(cc.at||0)>(lc.at||0)))?cc:lc;if(!S.badges._cos)delete S.badges._cos;}
 var rr=Math.max(S.rngReset||0,c.rngReset||0);if((c.rngReset||0)<rr){delete c.oor;delete c.skipL;}if((S.rngReset||0)<rr){S.oor={};S.skipL={};S.rngReset=rr;}
 ["st","ms","xtitles","fin","finSeen","evown","memo","oor","oorC","skipL","finLv"].forEach(function(k){if(c[k])S[k]=mergeObjMax(c[k],S[k]);});
 if(c.ev&&c.ev.id===EVENT.id){var e=ev(),d=c.ev;["q","fix","pf","ex90","ls","xmas","spent","pos","xp"].forEach(function(k){if(d[k]!==undefined||e[k]!==undefined)e[k]=mx(e[k],d[k]);});e.days=mergeObjMax(e.days,d.days);e.cp=mergeObjMax(e.cp,d.cp);}
 if(c.lastN&&(!S.lastN||(c.lastN.t||0)>(S.lastN.t||0)))S.lastN=c.lastN;
 if(c.wq&&c.wq.k){if(!S.wq||S.wq.k<c.wq.k)S.wq=c.wq;else if(S.wq.k===c.wq.k){S.wq.p=mergeObjMax(S.wq.p,c.wq.p);S.wq.c=mergeObjMax(S.wq.c,c.wq.c);S.wq.all=mx(S.wq.all,c.wq.all);}}
 if(c.dq&&c.dq.d){if(!S.dq||S.dq.d<c.dq.d)S.dq=c.dq;else if(S.dq.d===c.dq.d){S.dq.p=mergeObjMax(S.dq.p,c.dq.p);S.dq.done=mergeObjMax(S.dq.done,c.dq.done);S.dq.all=mx(S.dq.all,c.dq.all);S.dq.ch=mergeObjMax(S.dq.ch,c.dq.ch);}}
 if(!S.goal&&c.goal)S.goal=c.goal;if(c.dday&&(!S.dday||(c.dday.fin&&!S.dday.fin&&c.dday.date===S.dday.date)))S.dday=c.dday;}
var PULLT=0;
var PULLP=null;function pullCloud(force){if(!online())return Promise.resolve();if(PULLP)return PULLP;if(!force&&Date.now()-PULLT<60000)return Promise.resolve();PULLT=Date.now();PULLP=pullCloud0().then(function(){PULLP=null;},function(){PULLP=null;});return PULLP;}
function pullCloud0(){
 /* 2.16.0: 받기에 실패하면 올리지 않음(예전엔 실패해도 PULLED=true로 바꿔 합치지 않은 기기 상태로 서버를 덮어썼음) */
 if(S.acc.id)rpc("get_profile",{p_token:S.acc.token,p_other:S.acc.id}).then(function(p){if(p&&p.name&&S.acc&&p.name!==S.acc.name){S.acc.name=p.name;save();}}).catch(function(){});
 return rpc("load_progress",{p_token:S.acc.token}).then(function(c){if(c){mergeCloud(c);weekRoll();save();}PULLED=true;syncUp();}).catch(function(){PULLT=0;});}
var WBUSY=0;
function wnow(){return {gems:+S.gems||0,freeze:+S.freeze||0,dbl:+S.dbl||0};}
function wset(w,extra){extra=extra||{};S.gems=Math.max(0,(+w.gems||0)+(extra.gems||0));S.freeze=Math.max(0,(+w.freeze||0)+(extra.freeze||0));S.dbl=Math.max(0,(+w.dbl||0)+(extra.dbl||0));}
function wdiff(a,b){return {gems:a.gems-b.gems,freeze:a.freeze-b.freeze,dbl:a.dbl-b.dbl};}
function wzero(d){return !d.gems&&!d.freeze&&!d.dbl;}
function walletSync(){if(!online()||WBUSY)return Promise.resolve();WBUSY=1;var tok=S.acc.token,uid=S.acc.id;
 function done(){WBUSY=0;}
 if(!S.wb||S.wbu!==uid){var b0=wnow();return rpc("wallet_get",{p_token:tok}).then(function(w){if(!S.acc||S.acc.id!==uid)return;
   /* 2.12.1: 서버 지갑을 받는 동안 생긴 변화(가입 선물·지급 등)는 덮어쓰지 말고 얹은 뒤 다음 동기화로 서버에 보냄 */
   if(w){var sd=wdiff(wnow(),b0);wset(w,sd);S.wb=w;S.wbu=uid;save();refreshTop();if(!wzero(sd))setTimeout(walletSync,300);return;}
   var b1=wnow();return rpc("wallet_init",{p_token:tok,p_w:b1}).then(function(w2){if(w2){var sd2=wdiff(wnow(),b1);wset(w2,sd2);S.wb=w2;S.wbu=uid;save();refreshTop();if(!wzero(sd2))setTimeout(walletSync,300);}});}).catch(function(){}).then(done);}
 var cur=wnow();if(!S.wq){var d=wdiff(cur,S.wb);if(!wzero(d))S.wq={id:uuid(),d:d,base:cur};}
 var q=S.wq,sentCur=q?q.base:cur;save();
 var call=q?rpc("wallet_tx",{p_token:tok,p_id:q.id,p_d:q.d}):rpc("wallet_get",{p_token:tok});
 return call.then(function(w){if(!w||!S.acc||S.acc.id!==uid)return;var since=wdiff(wnow(),sentCur);wset(w,since);S.wb=w;S.wq=null;save();refreshTop();}).catch(function(){}).then(done);}
/* ---- 2.9.2: 알림함 · 새로고침 · 스트릭 연장 화면 ---- */
function fmtN(n){n=+n||0;return n>=100000?Math.floor(n/10000)+"만":n>=10000?(Math.floor(n/1000)/10)+"만":String(n);}
function fmtAgo(t){var s=Math.max(0,(Date.now()-t)/1000);return s<60?"방금":s<3600?Math.floor(s/60)+"분 전":s<86400?Math.floor(s/3600)+"시간 전":Math.floor(s/86400)+"일 전";}
var NFK=[["n","📢 공지"],["s","👥 소셜"],["e","📦 기타"]];
function nfAdd(k,id,t,b,o){o=o||{};if(!S.nf)S.nf=[];var old=S.nf.filter(function(z){return z.id===id;})[0];if(old){if(o.rd)old.rd=1;return;}
 S.nf.unshift({id:id,k:k,t:t,b:b||"",at:Date.now(),act:o.act||"",rd:o.rd?1:0});if(S.nf.length>60)S.nf.length=60;save();nfBadge();if(!o.rd&&(o.pop||/^fr/.test(id)))nfPop(id);}
var NFQ=[],NFB=0;function nfPop(id){NFQ.push(id);if(NFB)return;NFB=1;setTimeout(nfShow,800);}
function nfShow(){var id=NFQ.shift();if(!id){NFB=0;return;}if(L||document.querySelector(".sheet")||document.getElementById("spov")){NFQ.unshift(id);setTimeout(nfShow,1500);return;}var z=(S.nf||[]).filter(function(q){return q.id===id;})[0];if(!z||z.rd){nfShow();return;}
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">'+z.t+'</div>'+(z.b?'<div class="bubble solo">'+z.b+'</div>':'')+'<button class="btn" id="nfo">'+(/^fr/.test(id)?"친구 탭에서 보기":"확인")+'</button><button class="shx" id="nfc" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);
 function cl(){sh.remove();nfRead(id);setTimeout(nfShow,300);}sh.querySelector("#nfc").onclick=cl;sh.onclick=function(e){if(e.target===sh)cl();};sh.querySelector("#nfo").onclick=function(){cl();if(/^fr/.test(id)){TAB="friends";SOC="friends";friendsTab();}};}
function nfRead(id){(S.nf||[]).forEach(function(z){if(z.id===id)z.rd=1;});save();nfBadge();}
function nfUnread(k){return (S.nf||[]).filter(function(z){return !z.rd&&(!k||z.k===k);}).length;}
function nfBadge(){var n=nfUnread();document.querySelectorAll(".nfdot").forEach(function(i){i.textContent=n>9?"9+":n;i.style.display=n?"":"none";});}
function homeBar(){var n=nfUnread();return '<button class="stb ib" id="nfb" aria-label="알림">'+icon("em/bell","hi")+'<i class="nfdot"'+(n?'':' style="display:none"')+'>'+(n>9?"9+":n)+'</i></button>';}
function nfSheet(k){if(!k){k="n";for(var j=0;j<NFK.length;j++)if(nfUnread(NFK[j][0])){k=NFK[j][0];break;}}
 var old=document.getElementById("nfsh");if(old)old.remove();
 var list=(S.nf||[]).filter(function(z){return z.k===k;});
 var rows=list.length?list.map(function(z){return '<div class="nfrow'+(z.rd?'':' new')+'"><div class="nft"><b>'+esc(z.t)+'</b><span class="small">'+fmtAgo(z.at)+'</span></div>'+(z.b?'<div class="nfbd">'+esc(z.b)+'</div>':'')+(z.act?'<button class="mini-btn ok" data-nfa="'+esc(z.act)+'">'+({fr:"친구 탭 열기",em:"이메일 등록",up:"업데이트 보기",lg:"리그 보기"}[z.act]||(/^gi:/.test(z.act)?"초대 보기":"열기"))+'</button>':'')+'</div>';}).join(""):'<div class="small" style="padding:28px 0">아직 알림이 없어 '+icon("em/bell","ti")+'</div>';
 var sh=$('<div class="sheet" id="nfsh"><div class="sh-in"><div class="nfhd"><b>'+icon("em/bell","ti")+' 알림</b><button class="shx" id="nfx" aria-label="닫기">✕</button></div><div class="seg nfseg">'+NFK.map(function(t){var u=nfUnread(t[0]);return '<button data-nk="'+t[0]+'" class="'+(t[0]===k?"on":"")+'">'+t[1]+(u?'<i class="segdot">'+u+'</i>':'')+'</button>';}).join("")+'</div><div class="nflist">'+rows+'</div></div></div>');
 document.body.appendChild(sh);list.forEach(function(z){z.rd=1;});save();nfBadge();
 sh.querySelector("#nfx").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};
 sh.querySelectorAll("[data-nk]").forEach(function(b){b.onclick=function(){nfSheet(b.getAttribute("data-nk"));};});
 sh.querySelectorAll("[data-nfa]").forEach(function(b){b.onclick=function(){var a=b.getAttribute("data-nfa");sh.remove();
  if(a==="fr"){SOC="friends";TAB="friends";friendsTab();}else if(a==="lg"){SOC="league";TAB="league";league();}else if(a==="em")emailSheet(function(){refresh();});else if(a==="up")checkUpdate(true);else if(/^gi:/.test(a)){var gid=+a.slice(3);if(S.giSeen)delete S.giSeen["gi"+gid];rpc("my_group_invites",{p_token:S.acc.token}).then(function(r){var v=(r||[]).filter(function(z){return z.group_id===gid;})[0];if(!v){toast("이미 답했거나 지난 초대야");return;}GIQ.unshift(v);if(!GIB){GIB=1;whenFree(giShow);}}).catch(function(e){toast(v31Err(e));});}};});}
function nfFriends(){if(!online())return Promise.resolve();return rpc("friend_list",{p_token:S.acc.token,p_week:weekKey()}).then(function(rows){(rows||[]).forEach(function(r){if(r.status==="incoming")nfAdd("s","fr"+r.player_id,esc(r.name)+"님이 친구 요청을 보냈어","@"+r.username+" · 친구 탭에서 수락할 수 있어",{act:"fr"});});}).catch(function(){});}
var RFT=0;
function softRefresh(force){if(!online())return Promise.resolve(false);if(!force&&Date.now()-RFT<15000)return Promise.resolve(false);RFT=Date.now();
 var before=JSON.stringify(snapshot());[pollPokes,claimGrants,checkNotice].forEach(function(f){try{f();}catch(e){}});
 return Promise.all([pullCloud(true),nfFriends(),walletSync?walletSync():null].map(function(p){return p&&p.then?p.catch(function(){}):p;})).then(function(){return JSON.stringify(snapshot())!==before;});}
function tabRefresh(){var t0=TAB;softRefresh(false).then(function(ch){refreshTop();nfBadge();if(ch&&TAB===t0&&!L&&!document.querySelector(".sheet")&&!(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))){var y=window.scrollY;refresh();window.scrollTo(0,y);}});}
function manualRefresh(btn){if(btn)btn.classList.add("spin");if(!online()){setTimeout(function(){if(btn)btn.classList.remove("spin");refresh();toast(loggedIn()?"서버에 연결이 안 돼":"로그인하면 서버 기록을 불러올 수 있어");},500);return;}
 softRefresh(true).then(function(){var y=window.scrollY;refresh();window.scrollTo(0,y);toast("새로고침 완료 🔄");});}
function streakScreen(prev,next){var nx=next;next=function(){nx();milestone();};var n=S.streak,td=dayNum(today()),wd=(new Date().getDay()+6)%7,DN=["월","화","수","목","금","토","일"];
 var days=DN.map(function(d,k){var dn=td-wd+k,on=dn<=td&&td-dn<n;return '<div class="skd'+(on?" on":"")+(dn===td?" td":"")+'"><span>'+d+'</span><i>'+(on?icon("flame","ti"):"")+'</i></div>';}).join("");
 var msg=n===1?"오늘부터 다시 시작! 내일도 오면 2일이야":n<7?"내일도 와서 불꽃 지키자!":n<30?"이 기세 그대로 가자 🔥":"레전드 찍는 중… 피니도 감동이야";
 var h='<div class="lesson sks"><div class="done"><div class="skfl fburst"><img class="ico skfi fpop" id="skfi" src="img/ic/flame_f0.png" alt=""></div><div class="sknum" id="skn">'+prev+'</div><div class="sklb">일 연속 학습!</div><div class="skwk">'+days+'</div><div class="bubble solo">'+msg+'</div></div><div class="foot"><div class="in"><button class="btn" id="skgo">계속</button></div></div></div>';
 app.innerHTML="";app.appendChild($(h));play("yay");
 (function(){var f=document.getElementById("skfi");if(!f)return;var go=function(){if(f.dataset.l)return;f.dataset.l=1;f.src="img/ic/flame_anim.webp";};f.addEventListener("animationend",go);setTimeout(go,900);})();
 var el=document.getElementById("skn");setTimeout(function(){if(!el)return;el.classList.add("bump");el.textContent=n;},650);
 document.getElementById("skgo").onclick=function(){fsScreen(next);};}
function fsScreen(next){if(!loggedIn()||!online()){next();return;}var done=0,to=setTimeout(function(){if(!done){done=1;next();}},2500);
 rpc("fs_list",{p_token:S.acc.token}).then(function(rows){if(done)return;done=1;clearTimeout(to);rows=(rows||[]).filter(function(r){return r.status==="active";});if(!rows.length){next();return;}
  rows.sort(function(a,b){var la=a.me_today&&a.other_today?1:0,lb=b.me_today&&b.other_today?1:0;return lb-la||b.cnt-a.cnt;});var me=S.acc||{},lazy=rows.filter(function(r){return !r.other_today;});
  var h='<div class="lesson fss"><div class="fsin"><div class="fst">친구와의 연속 학습 현황</div><div class="fsrows">'+rows.map(function(r){var lit=r.me_today&&r.other_today;
   return '<div class="fsrow'+(lit?" lit":"")+'"><b class="fsnm">'+esc(r.name)+'</b><span class="fscn">'+icon("flame","fsfl")+(r.alive?r.cnt:0)+'</span></div>';}).join("")+'</div></div>'+
   '<div class="foot"><div class="in">'+(lazy.length?'<button class="btn blue" id="fspk">👉 콕 찌르기</button>':'')+'<button class="linkbtn fsgo" id="fsgo">계속하기</button></div></div></div>';
  app.innerHTML="";app.appendChild($(h));
  document.getElementById("fsgo").onclick=function(){next();};
  var pk=document.getElementById("fspk");if(pk)pk.onclick=function(){pk.disabled=true;Promise.all(lazy.map(function(r){return rpc("poke",{p_token:S.acc.token,p_to:r.other}).catch(function(){});})).then(function(){toast("👉 "+(lazy.length>1?lazy[0].name+" 외 "+(lazy.length-1)+"명":lazy[0].name)+"를 콕 찔렀어!");pk.textContent="찔렀어!";});};})
 .catch(function(){if(!done){done=1;clearTimeout(to);next();}});}
function refreshTop(){try{if(!L&&!document.querySelector(".sheet")){var t=document.querySelector(".top");if(t){var n=$(topbar());t.parentNode.replaceChild(n,t);var k=n.querySelector("#stk");if(k)k.onclick=streakSheet;var cc=n.querySelector("#cc");if(cc)cc.onclick=pickCourse;n.querySelectorAll("[data-shop]").forEach(function(b){b.onclick=function(){shop();};});}}}catch(e){}}
setTimeout(function(){if(window.hideSplash)hideSplash();},Math.max(0,600-(Date.now()-(window.SPLASH_T0||0))));
/* 키보드 자동완성·추천 끄기: 모든 입력칸에 속성(웹), 안드로이드는 NoSugWebView가 키보드 추천 막대까지 끔 */
var NSG_MO=null;function noSugEl(e){if(S.noSugOff){["autocomplete","autocorrect","autocapitalize","spellcheck"].forEach(function(k){if(e.getAttribute("data-nsg"))e.removeAttribute(k);});e.removeAttribute("data-nsg");return;}if(e.type==="password")return;e.setAttribute("autocomplete","off");e.setAttribute("autocorrect","off");e.setAttribute("autocapitalize","off");e.setAttribute("spellcheck","false");e.setAttribute("data-nsg","1");}
function noSugApply(){try{if(window.Store&&Store.noSuggest)Store.noSuggest(!S.noSugOff);}catch(e){}document.querySelectorAll("input,textarea").forEach(noSugEl);if(!NSG_MO&&window.MutationObserver){NSG_MO=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(/^(INPUT|TEXTAREA)$/.test(n.tagName))noSugEl(n);else n.querySelectorAll&&n.querySelectorAll("input,textarea").forEach(noSugEl);});});});NSG_MO.observe(document.body,{childList:true,subtree:true});}}
load();migPV();try{migSec();}catch(e){}applyDark();setTimeout(function(){try{dropInit();if(dropPend())whenFree(function(){dropPick();});}catch(e){}},6000);fontSizeApply();noSugApply();setTimeout(function(){[checkUpdate,claimGrants,checkGroupInv,checkDuels,pollPokes,nativeSync,checkNotice,checkBadges,leagueReward,pushCos,pullCloud].forEach(function(f){try{f(false);}catch(e){}});setTimeout(emailNag,2500);setTimeout(notifNag,4000);},400);if(!loggedIn()&&!S.skipAuth)authScreen("login");else home();
/* 접근성: 글자 없는 버튼(아이콘만 있는 버튼)에 화면 읽기용 이름 붙이기 */
(function(){var MAP={qx:"닫기",bk:"뒤로 가기",hint:"힌트",rfb:"새로고침",nfb:"알림",cxb:"시험 범위 밖 개념 빼기",stk:"연속 학습 기록"},CL={x:"닫기",back:"뒤로 가기",hbtn:"버튼",tdot:"사건 보기",node:"학습 단계"},t=null;
 function fix(){t=null;document.querySelectorAll("button:not([aria-label])").forEach(function(b){var tx=(b.textContent||"").replace(/[✕←›‹▾▴]/g,"").trim();if(tx)return;var n=MAP[b.id];if(!n)for(var c in CL)if(b.classList.contains(c)){n=CL[c];break;}if(!n){var im=b.querySelector("img[alt]");n=(im&&im.getAttribute("alt"))||b.getAttribute("title")||"";}if(n)b.setAttribute("aria-label",n);});
  document.querySelectorAll(".nav button").forEach(function(b){if(!b.getAttribute("aria-label"))b.setAttribute("aria-label",(b.textContent||"").trim());});}
 function arm(){if(t)return;t=window.requestIdleCallback?requestIdleCallback(fix,{timeout:1500}):setTimeout(fix,400);}
 if(window.MutationObserver)new MutationObserver(arm).observe(document.body,{childList:true,subtree:true});arm();})();

/* --- 처음 쓰는 사람 안내(튜토리얼) · 로그인 이점 팝업 · 글자 크기 --- */
/* ---- 스포트라이트 튜토리얼 (직접 눌러 보며 배우기) ---- */
var TIT=[
 {stage:"start",sel:function(){return document.querySelector('.node[data-k="'+TUTK+'"][data-i="0"]')||document.querySelector(".node.n-cur");},t:"여기가 첫 레슨이야. 눌러 봐!",click:1,pad:8},
 {stage:"start",sel:"#ninl #go",av:"#ninl",t:"시작하기를 누르면 레슨이 시작돼! 이미 아는 레슨이나 시험 범위가 아니면 건너뛰기를 써.",click:1},
 {stage:"after1",sel:".top .st",t:"첫 레슨 끝! 🔥 스트릭이 생겼어. 매일 한 레슨이면 이어져. 💎 보석은 상점에서, ❤️ 하트는 틀리면 줄고 시간이 지나면 차.",info:1},
 {stage:"after1",sel:".goalbtn",t:"레슨으로 모은 XP가 오늘의 목표 막대에 쌓여. 눌러서 목표를 바꿀 수 있어.",info:1},
 {stage:"after1",sel:"#cont",t:"다음엔 여기서 이어서 학습하면 돼.",info:1},
 {stage:"after1",sel:'.nav [data-t="event"]',t:"레슨을 하면 퀘스트도 같이 깨져. 퀘스트 탭에서 보상을 받아 가!",info:1},
 {stage:"q",sel:"#hint",av:".qa .qt",t:"💡 힌트는 보석 30개(또는 힌트 아이템)로 써. 객관식은 틀린 보기를 지우고, 직접 쓰기는 첫 글자를 보여 줘.",info:1},
 {stage:"q",sel:"#cxb",av:".qa .qt",t:"우리 학교 시험 범위가 아닌 개념이 나오면 여기를 눌러서 빼면 돼.",info:1},
 {stage:"wn",sel:"#hwn",t:"틀린 문제는 오답노트에 모여. 눌러서 구경해 봐!",click:1},
 {stage:"rv",sel:"#hpr",t:"복습할 문제가 생겼어! 연습 및 복습에서 한 번에 풀 수 있어. 눌러 봐!",click:1},
 {stage:"t_social",sel:".socseg",t:"리그에선 이번 주 XP로 순위를 겨루고, 친구 탭에선 친구를 찾고 찌를 수 있어.",info:1},
 {stage:"t_me",sel:".pfbtns",t:"꾸미기로 링·칭호·배너를 바꾸고, 피니 도감에서 모은 피니를 볼 수 있어.",info:1},
 {stage:"t_me",sel:".pseg",t:"기록·배지·숙련도를 여기서 확인해.",info:1},
 {stage:"t_event",sel:".qseg",t:"일일·주간·레벨업·이벤트 퀘스트가 있어. 빨간 점이 있으면 받을 보상이 있다는 뜻이야.",info:1},
 {stage:"t_event",sel:"#qbody .qlink",opt:1,t:"바로가기를 누르면 그 퀘스트를 하러 바로 이동해.",info:1},
 {stage:"t_shop",sel:".shopitem",t:"보석으로 하트를 채우거나 힌트·프리즈·더블러 같은 아이템을 살 수 있어.",info:1},
 /* 2.14.2.t15 2.12 이후 새 기능 둘러보기(실제 화면을 열면서 안내). go = 그 단계 전에 열 화면, opt = 그 화면에 없으면(과목·로그인 따라) 건너뜀 */
 {stage:"u212",go:function(){u212Go(goHome);},sel:"#cont",t:"2.12 이후에 새로 생긴 걸 화면에서 하나씩 보여 줄게! 먼저, 레슨 중간에 나가도 다음에 그 레슨을 열면 이어서 할 수 있어.",info:1},
 {stage:"u212",go:function(){u212Go(learn);},sel:"#cdb",opt:1,t:"🗂️ 카드 보관소: 개념학습에서 본 개념 카드가 여기 모여. 인물 카드는 배울수록 한 일이 쌓이고, 사료 카드엔 중요한 말에 색 밑줄이 있어.",info:1},
 {stage:"u212",sel:"#flr",opt:1,t:"🧭 한국사 개관에선 시대 흐름을 따라가며 직접 이름을 붙여. 붙인 이름은 여기서 언제든 바꿀 수 있어.",info:1},
 {stage:"u212",sel:"#rgb",t:"📌 시험 범위: 단원뿐 아니라 개념·인물·카드 개념, 목록에 없는 낱말까지 검색해서 뺄 수 있어.",info:1},
 {stage:"u212",go:function(){u212Go(function(){rangeSheet();});},sel:"#cxm .throw",opt:1,t:"🧩 현대사는 경제사·사회·문화사·남북 관계사를 통째로 뺄 수도 있어.",info:1},
 {stage:"u212",go:function(){u212Go(function(){goHome();practiceSheet();});},sel:"#p_ty",t:"🎯 유형별 연습: 단답형·순서 배열·사료 구분 같은 유형만 골라서, 섹션·파트를 정해 풀어. 하트도 안 깎여.",info:1},
 {stage:"u212",sel:"#p_nw",t:"✨ 아직 한 번도 안 풀어본 문제만 골라 풀 수도 있어.",info:1},
 {stage:"u212",go:function(){u212Go(league);},sel:".podium",opt:1,t:"🏆 리그 1~3등은 시상대에 서! 위에는 초기화까지 남은 시간, 아래엔 내 순위까지 몇 XP 남았는지 나와.",info:1},
 {stage:"u212",go:function(){u212Go(friendsTab);},sel:"#dnew",opt:1,t:"⚔️ 친구 대결: 범위·문제 수·모드(타임어택·시간 제한 없음·스피드)를 고르고 보석을 걸어서 친구와 같은 문제로 겨뤄.",info:1},
 {stage:"u212",sel:"#finv",opt:1,t:"📨 여기서 친구 초대 링크를 바로 공유할 수 있어.",info:1},
 {stage:"u212",go:function(){u212Go(myProfile);},sel:".pfhd .avlv",opt:1,t:"레벨 배지가 프로필 사진 오른쪽 아래에 붙어. 피니 도감에서 피니를 누르면 프로필 대표 피니·홈 화면 피니로 정할 수 있어.",info:1},
 {stage:"u212",go:function(){u212Go(settings);},sel:"#hapb",t:"📱 정답·오답 진동이 생겼어. 바로 아래 🌙 다크 모드는 '자동'으로 두면 휴대폰 설정을 따라가.",info:1},
 {stage:"u212",sel:"#cpn",t:"🎁 쿠폰을 받으면 여기에 입력해.",info:1},
 {stage:"u212",go:function(){u212Go(goHome);},sel:'.nav button[data-t="set"]',t:"끝! 이 안내는 설정 → ❓ 도움말에서 다시 볼 수 있어.",info:1}];
function goHome(){TAB="home";home();}
function u212Go(fn){document.querySelectorAll(".sheet").forEach(function(e){e.remove();});try{fn();}catch(e){}window.scrollTo(0,0);}
/* 예전부터 쓰던 사람(XP·푼 문제·레슨 기록이 있음)이면 S.tut(새 튜토리얼을 끝낸 표시)가 없어도 띄움 */
function u212Need(){if(tutDone("u212"))return false;return (S.xp||0)>0||(st().lessons||0)>0||Object.keys(S.items||{}).length>0;}
function u212Later(n){n=n||0;if(!u212Need())return;if(n>400){window._u212c=0;return;}if(document.querySelector(".sheet")||document.getElementById("spov")||document.getElementById("splash")||TAB!=="home"||(L&&L.q)){setTimeout(function(){u212Later(n+1);},1500);return;}u212Ask();}
function u212Ask(){if(document.getElementById("uy")||document.getElementById("spov"))return;var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">새 기능이 많이 생겼어!</div><div class="bubble solo">2.12 이후에 생긴 기능을 실제 화면에서 하나씩 보여 줄게. 1분이면 돼. 안 봐도 설정 → ❓ 도움말에서 언제든 볼 수 있어.</div><button class="btn" id="uy">보여 줘</button><button class="btn ghost" id="un">나중에</button></div></div>');document.body.appendChild(sh);
 sh.querySelector("#uy").onclick=function(){sh.remove();spotRun("u212");};
 sh.querySelector("#un").onclick=function(){sh.remove();tutEnd("u212");};}
var TUTK="",TSTN={u212:"2.12 이후 새 기능 둘러보기",start:"레슨 시작하기",after1:"첫 레슨 끝난 뒤 (스트릭·목표·이어하기)",q:"문제 화면 (힌트·범위 밖)",wn:"오답노트",rv:"연습 및 복습",t_social:"소셜 탭",t_me:"프로필 탭",t_event:"퀘스트 탭",t_shop:"상점"};
function tstg(k){return {st:TIT.filter(function(x){return x.stage===k;})};}
function tabTut(t){/* 2.15.1 예전 사용자(S.tut 없음)도 레슨 기록이 있으면 탭 안내 */if(!S.tut&&!((st().lessons||0)>0||(S.xp||0)>0))return;var k={league:"t_social",friends:"t_social",me:"t_me",event:"t_event",shop:"t_shop"}[t];if(!k||tutDone(k))return;var n=0;setTimeout(function go(){/* 다른 안내·로딩·시트가 끝날 때까지 잠깐 기다렸다가(최대 약 8초) */var sp=t==="shop";if(!sp&&TAB!==t&&!(t==="league"&&TAB==="friends"))return;if(document.getElementById("spov")||document.getElementById("splash")||document.getElementById("socld")||(!sp&&document.querySelector(".sheet"))||L){if(++n<32)setTimeout(go,250);return;}if((t==="league"||t==="friends")&&SOCW){if(++n<48)setTimeout(go,250);return;}spotRun(k);},450);}
function dueN0(){try{return cntFast("due")>0;}catch(e){return false;}}
function afterSplash(fn){var t=function(){if(document.getElementById("splash")||document.getElementById("spov")||L||TAB!=="home")setTimeout(t,300);else setTimeout(fn,250);};t();}
function tutDone(k){S.tutSt=S.tutSt||{};if(S.tutSt.home&&!S.tutSt._m){S.tutSt._m=1;S.tutSt.start=1;S.tutAsk=1;Object.keys(TSTN).forEach(function(z){if(z!=="start"&&z!=="u212")S.tutSt[z]=1;});}return !!S.tutSt[k];}
function tutEnd(k,skipAll){S.tutSt=S.tutSt||{};S.tutSt[k]=1;S.tut=1;if(skipAll)Object.keys(TSTN).forEach(function(z){S.tutSt[z]=1;});save();}
function spotRun(key,force,cb){var g=tstg(key);if(document.getElementById("spov"))return;if(!g.st.length){tutEnd(key);if(cb)cb();return;}var i=0,ov=document.createElement("div");ov.id="spov";
 ov.innerHTML='<i class="spd" data-p="t"></i><i class="spd" data-p="b"></i><i class="spd" data-p="l"></i><i class="spd" data-p="r"></i><div class="sphole"></div><div class="spbub"><img src="img/finny_happy.png" alt=""><div class="spt"></div><div class="spbt"><span class="small spc"></span><button class="linkbtn" id="spskip">건너뛰기</button><button class="btn" id="spnx" style="width:auto;padding:8px 18px;margin:0">다음</button></div></div>';document.body.appendChild(ov);
 var hole=ov.querySelector(".sphole"),bub=ov.querySelector(".spbub"),cur=null,tm=0,alive=1,wait=0,gi=-1;
 function end(done){alive=0;clearInterval(tm);ov.remove();if(done)tutEnd(key);if(cb)setTimeout(cb,300);}
 function place(el,pad){var r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight,x=r.left-pad,y=r.top-pad,w=r.width+pad*2,h=r.height+pad*2;hole.style.cssText="left:"+x+"px;top:"+y+"px;width:"+w+"px;height:"+h+"px";
  var d={t:[0,0,W,Math.max(0,y)],b:[0,y+h,W,Math.max(0,H-y-h)],l:[0,y,Math.max(0,x),h],r:[x+w,y,Math.max(0,W-x-w),h]};ov.querySelectorAll(".spd").forEach(function(e){var q=d[e.dataset.p];e.style.cssText="left:"+q[0]+"px;top:"+q[1]+"px;width:"+q[2]+"px;height:"+q[3]+"px";});
  var st0=g.st[i]||{},avs=st0.av?document.querySelector(st0.av):null,ar=avs&&avs.getBoundingClientRect(),T=y,Bm=y+h;if(ar&&ar.height){T=Math.min(T,ar.top);Bm=Math.max(Bm,ar.bottom);}var bh=bub.offsetHeight||150,dn=H-Bm,up=T;
  /* 2.17.1.t15 말풍선이 가리면 안 되는 칸(st.av: 문제 글·레슨 카드)까지 피해서, 남는 쪽에. 둘 다 좁으면 더 넓은 쪽 화면 끝 */
  var below=dn>=bh+16?1:up>=bh+16?0:dn>=up;if(below){bub.style.top=(dn>=bh+16?Math.min(H-bh-8,Bm+12):H-bh-8)+"px";bub.style.bottom="auto";}else{bub.style.top="auto";bub.style.bottom=(up>=bh+16?Math.max(10,H-T+12):H-bh-8)+"px";}}
 function show(){if(!alive)return;var st=g.st[i];if(!st){end(true);return;}if(document.getElementById("socld")){ov.style.display="none";setTimeout(show,250);return;}
    if(st.go&&gi!==i){gi=i;wait=0;cur=null;ov.style.display="none";try{st.go();}catch(e){}setTimeout(show,500);return;}
    var el=typeof st.sel==="function"?st.sel():document.querySelector(st.sel);if(el&&!el.offsetParent&&st.opt)el=null;if(!el){ov.style.display="none";wait++;/* 2.15.1 화면(리그 순위 등)이 늦게 그려져도 기다림: 로딩 화면이 떠 있으면 계속, 선택 단계 4초·필수 단계 8초 뒤엔 그 단계만 건너뛰고 다음으로(전체를 끝내지 않음) */var busy=!!document.getElementById("socld")||!!document.querySelector("#lb .small")&&/불러오는 중/.test((document.querySelector("#lb")||{}).textContent||"");if(busy&&wait<48){setTimeout(show,250);return;}if(wait>(st.opt?16:32)){wait=0;i++;if(i>=g.st.length){end(true);return;}show();return;}setTimeout(show,250);return;}
  wait=0;ov.style.display="";if(el.scrollIntoView)el.scrollIntoView({block:"center"});cur=el;place(el,st.pad||4);
  ov.querySelector(".spt").textContent=st.t;ov.querySelector(".spc").textContent=g.st.length>1?(i+1)+" / "+g.st.length:"";var nx=ov.querySelector("#spnx");nx.style.display=st.click?"none":"";nx.textContent=i<g.st.length-1?"다음":"끝!";
  ov.classList.toggle("pass",!!st.click);place(el,st.pad||4);
  if(st.click){var f=function(){el.removeEventListener("click",f,true);ov.style.display="none";i++;if(i>=g.st.length){end(true);return;}setTimeout(show,300);};el.addEventListener("click",f,true);}}
 ov.querySelector("#spnx").onclick=function(){i++;show();};
 ov.querySelector("#spskip").onclick=function(){end(false);tutEnd(key);};
 var rq=0;function rp(){if(rq||!alive)return;rq=requestAnimationFrame(function(){rq=0;if(cur&&document.body.contains(cur))place(cur,(g.st[i]||{}).pad||4);});}window.addEventListener("scroll",rp,true);window.addEventListener("resize",rp);tm=setInterval(rp,1200);var _e=end;end=function(d){window.removeEventListener("scroll",rp,true);window.removeEventListener("resize",rp);_e(d);};
 show();}
function tutorial(){onboard();}
function tutAskPop(){var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_wave.png" alt=""><div class="nct" style="color:var(--ink)">새 안내가 생겼어!</div><div class="bubble solo">화면을 직접 눌러 보면서 배우는 튜토리얼이 생겼어. 볼래? 안 봐도 설정 → ❓ 도움말에서 언제든 볼 수 있어.</div><button class="btn" id="ty">볼래</button><button class="btn ghost" id="tn">괜찮아</button></div></div>');document.body.appendChild(sh);
 sh.querySelector("#ty").onclick=function(){sh.remove();S.tutAsk=0;Object.keys(TSTN).forEach(function(z){if(z!=="start")delete S.tutSt[z];});save();spotRun("after1");};
 sh.querySelector("#tn").onclick=function(){sh.remove();S.tutAsk=0;save();};}
function onboard(){S.tutSt=S.tutSt||{};S.tutSt.u212=1;var cs=COURSES.filter(function(c){return c.units&&c.units.length;}),cid=null;
 var sh=$('<div class="sheet" id="obsh"><div class="sh-in obin"></div></div>');document.body.appendChild(sh);var box=sh.querySelector(".obin");
 function skip(){sh.remove();tutEnd("start",true);}
 function step1(){box.innerHTML='<img class="mascot pop" src="img/finny_happy.png" alt=""><div class="nct" style="color:var(--ink);text-align:center">어떤 과목을 공부하고 싶어?</div>'+cs.map(function(c){return '<button class="obopt" data-c="'+c.id+'"><span class="obic">'+c.ic+'</span><b>'+esc(c.name)+'</b><img class="qga" src="img/ic/go_arrow.png" alt=""></button>';}).join("")+'<button class="linkbtn" id="obsk">나중에 할게</button>';
  box.querySelectorAll("[data-c]").forEach(function(b){b.onclick=function(){cid=b.dataset.c;step2();};});box.querySelector("#obsk").onclick=skip;}
 function step2(){var c=COURSES.filter(function(z){return z.id===cid;})[0],ps=0,hh='';c.units.forEach(function(u){if(u.rv||(typeof isIntro==="function"&&false))return;if(u.sec&&u.sec!==ps){ps=u.sec;var sc=(c.secs||[])[u.sec-1];hh+='<div class="obsec">'+esc(sc?sc.name:"섹션 "+u.sec)+'</div>';}hh+='<button class="obopt sm" data-u="'+u.id+'"><span class="obic">'+u.ic+'</span><b>'+esc(u.name)+'</b><img class="qga" src="img/ic/go_arrow.png" alt=""></button>';});
  box.innerHTML='<button class="evback" id="obbk">‹ 과목</button><div class="nct" style="color:var(--ink);text-align:center">어디서부터 시작할까?</div><div class="small" style="text-align:center">처음이면 맨 위부터! 다른 단원도 언제든 할 수 있어</div><div class="oblist">'+hh+'</div>';
  box.querySelector("#obbk").onclick=step1;box.querySelectorAll("[data-u]").forEach(function(b){b.onclick=function(){go(b.dataset.u);};});}
 function go(uid){sh.remove();if(S.course!==cid){S.course=cid;}save();setTimeout(function(){tbkAsk();},300);TUTK=buildPath("c:"+uid).length?"c:"+uid:uid;TAB="learn";learn();
  setTimeout(function(){var ub=document.getElementById("ub-"+uid);if(ub){ub.scrollIntoView({block:"start"});window.scrollBy(0,-120);}setTimeout(function(){spotRun("start");},350);},200);}
 step1();}
function askMail(){var sub="[내신돌고래 문의] ",body="\n\n----\n버전 "+APP_VER+(loggedIn()?" · @"+S.acc.username:"")+" · "+(window.Store?"안드로이드 앱":"웹앱");var u="mailto:naesindolphin@gmail.com?subject="+encodeURIComponent(sub)+"&body="+encodeURIComponent(body);
 var sh=$('<div class="sheet"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_happy.png" alt=""><div class="nct" style="color:var(--ink)">📨 문의하기</div><div class="bubble solo">궁금한 점·오류·제안은 메일로 보내 줘!<br><b>naesindolphin@gmail.com</b></div><button class="btn" id="am">메일 앱 열기</button><button class="btn ghost" id="ac">주소 복사</button><button class="shx" id="ax" aria-label="닫기">✕</button></div></div>');document.body.appendChild(sh);
 sh.querySelector("#am").onclick=function(){if(window.Store&&Store.openUrl)Store.openUrl(u);else location.href=u;};sh.querySelector("#ac").onclick=function(){var t="naesindolphin@gmail.com";try{if(window.Store&&Store.copyText){Store.copyText(t);}else navigator.clipboard.writeText(t);toast("주소를 복사했어");}catch(e){toast(t);}};sh.querySelector("#ax").onclick=function(){sh.remove();};sh.onclick=function(e){if(e.target===sh)sh.remove();};}
function tutHelp(){var sh=$('<div class="sheet" id="tuth"><div class="sh-in"><div class="qt">❓ 도움말</div><div class="small" style="margin-bottom:6px">누르면 화면에서 직접 보여 줘</div>'+["u212","after1","wn","rv","t_social","t_me","t_event","t_shop"].map(function(k){return '<button class="obopt sm" data-k="'+k+'"><b>'+TSTN[k]+'</b><img class="qga" src="img/ic/go_arrow.png" alt=""></button>';}).join("")+'<button class="obopt sm" data-k="q"><b>'+TSTN.q+'</b><span class="small">다음 문제에서</span></button><button class="shx" id="tcx" aria-label="닫기">✕</button></div></div>');
 document.body.appendChild(sh);sh.onclick=function(e){if(e.target===sh)sh.remove();};sh.querySelector("#tcx").onclick=function(){sh.remove();};
 sh.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){var k=b.dataset.k;sh.remove();S.tutSt=S.tutSt||{};delete S.tutSt[k];save();
  if(k==="q"){toast("다음 레슨 문제 화면에서 보여 줄게");return;}
  var go={t_social:function(){TAB="league";league();},t_me:function(){myProfile();},t_event:function(){questTab("d");},t_shop:function(){shop();}}[k];
  if(go){go();if(k!=="t_shop")setTimeout(function(){spotRun(k,1);},400);return;}TAB="home";home();setTimeout(function(){spotRun(k,1);},400);};});}
function loginPerks(){if(loggedIn()||!hasServer()||L||!(st().lessons>0))return;if(S.perkUntil&&Date.now()<S.perkUntil)return;
 var sh=$('<div class="sheet" id="perksh"><div class="sh-in" style="text-align:center"><img class="mascot pop" src="img/finny_happy.png" alt=""><div class="nct" style="color:var(--ink)">로그인하면 이런 게 돼</div><div class="bubble solo" style="text-align:left">🏆 친구와 주간 리그 경쟁<br>👥 친구 프로필·찌르기<br>☁️ 폰을 바꿔도 기록 유지<br>🎁 가입 선물 ♾️ 무한 하트 1일 + 💎500<br>　(추천인 넣고 가입하면 2배!)</div><button class="btn" id="pl">로그인하러 가기</button><button class="btn ghost" id="pc">나중에</button><button class="linkbtn perkq" id="p24">24시간 동안 보지 않기</button></div></div>');
 document.body.appendChild(sh);sh.querySelector("#pl").onclick=function(){sh.remove();S.skipAuth=false;save();authScreen("login");};sh.querySelector("#pc").onclick=function(){sh.remove();S.perkUntil=Date.now()+30*60*1000;save();};sh.querySelector("#p24").onclick=function(){sh.remove();S.perkUntil=Date.now()+24*3600*1000;save();};}
function fontSizeApply(){var z=[0.9,1,1.15][S.fsz==null?1:S.fsz]||1;try{if(window.Store&&Store.textZoom)Store.textZoom(Math.round(z*100));else document.documentElement.style.zoom=z===1?"":z;}catch(e){}}

/* 2.14.2.t14 키보드(PC·태블릿) 단축키: 숫자 1~9 = 보기 고르기, Enter·Space = 확인/계속 */
document.addEventListener("keydown",function(e){if(!L||e.ctrlKey||e.metaKey||e.altKey)return;var t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable))return;
 if(document.querySelector(".sheet"))return;var qa=document.querySelector(".qa");if(!qa)return;
 if(/^[1-9]$/.test(e.key)&&L.state==="ask"){var os=[].slice.call(qa.querySelectorAll(".opt")).filter(function(b){return !b.disabled&&!b.classList.contains("gone")&&b.offsetParent;});var b=os[+e.key-1];if(b){e.preventDefault();b.click();}return;}
 if(e.key==="Enter"||e.key===" "){var btn=L.state==="ask"?document.getElementById("chk"):document.getElementById("nx");if(btn&&!btn.disabled&&btn.offsetParent){e.preventDefault();btn.click();}}});

/* 2.16.1.t16 작은 손맛 애니메이션: 정답 별가루·하트 깨짐·숫자 굴러감 */
function fxOk(){return fxLv()<2;}
/* 2.16.1.t30 피니 기분: 문항 칸 위 피니 — 맞히면 신나서 뛰고(cheer), 틀리면 시무룩(sad·고개 숙임·눈물). 다음 문제로 넘어가면 다시 기본 */
/* 2.16.1.t32 피니 32컷 애니메이션(img/fa/*.webp 가로 띠, CSS steps 재생 — 스트릭 불꽃처럼 40ms 간격) */
function finMood(ok){var f=document.querySelector(".pcells .pfin");if(!f)return;f.classList.remove("yay","boo","flinch");var o=f.parentNode.querySelector(".pfa");if(o)o.remove();
 if(!fxOk()){f.src="img/finny_"+(ok?"cheer":"sad")+".png";return;}
 o=document.createElement("span");o.className="pfa fa fa-"+(ok?"yay":"boo");f.parentNode.appendChild(o);f.style.visibility="hidden";}
/* 결과 화면 피니 5가지: 올킬 트로피 점프 / 85%+ 신난 춤 / 65%+ 손 흔들기 / 40%+ 고개 끄덕(생각) / 그 아래 시무룩 → 힘내자 */
function rfFin(perfect){var wn=Object.keys(L.retry||{}).length,t=L.total||1,acc=Math.max(0,1-wn/t),k=perfect?"win":acc>=.85?"dance":acc>=.65?"wave":acc>=.4?"nod":"sad",img={win:"rw_trophy",dance:"cheer",wave:"wave",nod:"read",sad:"happy"}[k];
 return '<span class="rfw rf-'+k+'">'+(fxOk()?'<span class="mascot rff fa fa-'+k+'" role="img" aria-label="피니"></span>':'<img class="mascot rff" src="img/finny_'+img+'.png" alt="피니">')+'</span>';}
function fxSpark(el){if(!el||!fxOk())return;var r=el.getBoundingClientRect();for(var i=0;i<9;i++){var s=document.createElement("i"),a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.6,d=28+Math.random()*46;s.className="spk"+(i%3===0?" c2":i%3===1?" c3":"");
 s.style.left=(r.left+r.width*(.15+Math.random()*.7))+"px";s.style.top=(r.top+r.height*(.3+Math.random()*.4))+"px";s.style.setProperty("--dx",(Math.cos(a)*d).toFixed(1)+"px");s.style.setProperty("--dy",(Math.sin(a)*d).toFixed(1)+"px");s.style.setProperty("--s",(.6+Math.random()*.9).toFixed(2));s.style.setProperty("--r",(Math.random()*180-90).toFixed(0)+"deg");s.style.animationDelay=Math.round(Math.random()*90)+"ms";
 document.body.appendChild(s);setTimeout(function(e){return function(){e.remove();};}(s),900);}}
function fxHeart(){setTimeout(function(){var h=document.querySelector(".lhead .hearts");if(!h||L&&(L.exam||L.jump||L.practice)||infOn())return;h.innerHTML=icon("heart","ti")+'<b class="hnum">'+S.hearts+'</b>';
 if(!fxOk())return;h.classList.remove("hbrk");void h.offsetWidth;h.classList.add("hbrk");var r=h.getBoundingClientRect(),m=document.createElement("i");m.className="hminus";m.textContent="-1";m.style.left=(r.left+r.width/2)+"px";m.style.top=(r.bottom-4)+"px";document.body.appendChild(m);setTimeout(function(){m.remove();},900);
 for(var k=0;k<2;k++){var sh=document.createElement("i");sh.className="hshard s"+k;sh.style.left=(r.left+14)+"px";sh.style.top=(r.top+r.height/2)+"px";document.body.appendChild(sh);setTimeout(function(e){return function(){e.remove();};}(sh),800);}
 var f=document.querySelector(".pcells .pfin");if(f){f.classList.remove("flinch");void f.offsetWidth;f.classList.add("flinch");}},30);}
var ROLL=ROLL||{};
/* ROLL[k] = 지금 화면에 보이는 값(굴러가는 중이면 중간값). 다 굴러간 뒤에야 새 값으로 → 중간에 다시 그려도 최종 숫자가 먼저 안 보임 */
function rollB(k,v){if(!ROLL)ROLL={};var o=ROLL[k],f=function(n){return k==="g"?fmtN(n):n;};if(o==null||o===v||!fxOk()){ROLL[k]=v;return '<b>'+f(v)+'</b>';}return '<b class="roll" data-k="'+k+'" data-f="'+o+'" data-t="'+v+'"'+(ROLL["_"+k]?' data-c="1"':'')+'>'+f(o)+'</b>';}
function rollRun(b){if(b.dataset.go)return;b.dataset.go=1;var k=b.dataset.k,f=+b.dataset.f,t=+b.dataset.t,g=k==="g",st=null,dur=Math.min(1100,450+Math.abs(t-f)*25),last=f;
 ROLL["_"+k]=1;setTimeout(function(){if(!b.isConnected)return;requestAnimationFrame(function step(ts){if(!b.isConnected)return;if(st===null)st=ts;var p=Math.min(1,(ts-st)/dur),e=1-Math.pow(1-p,3),v=Math.round(f+(t-f)*e);ROLL[k]=v;if(v!==last){last=v;b.textContent=g?fmtN(v):v;b.classList.remove("tk");void b.offsetWidth;b.classList.add("tk");}if(p<1)requestAnimationFrame(step);else{ROLL[k]=t;ROLL["_"+k]=0;b.classList.add("rdone");setTimeout(function(){b.classList.remove("rdone");},500);}});},b.dataset.c?0:250);}
(function(){try{new MutationObserver(function(){var bs=document.querySelectorAll("b.roll:not([data-go])");for(var i=0;i<bs.length;i++)rollRun(bs[i]);}).observe(document.body,{childList:true,subtree:true});}catch(e){}})();

/* 2.16.1.t20 621 브레인라이팅(두 팀) 반영: 마지막 문제 카운트다운·목표 링 물결·물방울 병·개념 칭찬·도감 실루엣 색 되찾기·경로 빛 흐름·상자 탭하여 열기 */
function nxLbl(){if(!L||L.exam||L.jump||L.duel)return "계속";var r=L.q.length-L.i-1;return r<=0?"결승선 통과!":r===1?"마지막 한 문제!":r===2?"두 문제 남았어":r===3?"세 문제만 더":"계속";}
function ringWater(g){g=Math.max(0,Math.min(100,g||0));var y=(54-44*g/100).toFixed(1),w=function(a){var d="M-64 "+a;for(var x=-64;x<128;x+=16)d+=" q4 -2.6 8 0 t8 0";return d+" V64 H-64 Z";};
 return '<defs><clipPath id="rwc"><circle cx="32" cy="32" r="22.5"/></clipPath></defs><g clip-path="url(#rwc)"><g class="rwlv'+(g>=85&&g<100?" near":"")+'" style="--wy:'+y+'px"><path class="rw2" d="'+w(0)+'"/><path class="rw1" d="'+w(1.5)+'"/></g></g>';}
/* 2.16.1.t22 물방울 병: 서버 동기화(S.dropT 모은 방울 누적·S.dropC 받은 병 수, mergeCloud 최댓값) + 보상 고르기, 한 병 30방울 */
var DROPN=50;function dropInit(){if(S.dropT==null){S.dropT=S.drop||0;S.dropC=0;}}function dropLv(){dropInit();return S.dropT%DROPN;}function dropPend(){dropInit();return Math.max(0,Math.floor(S.dropT/DROPN)-(S.dropC||0));}
function dropAdd(){dropInit();var r={d0:dropLv(),n:0,b:0};if(!L||L.exam||L.jump||L.duel)return r;(L.log||[]).forEach(function(e){if(e[1])r.n++;});var p0=dropPend();S.dropT+=r.n;S.drop=dropLv();r.b=dropPend()-p0;return r;}
var DROPRW=[["g","💎 보석 120개","보석 120개를 바로 받아"],["h","💡 힌트 4개","막힐 때 쓰는 힌트 4개"],["f","❤️ 하트 2개","하트 2개 채우기(최대 5)"],["z","🧊 프리즈 1개","하루 쉬어도 연속 학습을 지켜 줘"]];
function dropPick(after){if(!dropPend()){if(after)after();return;}var sh=$('<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct">💧 물방울 병이 가득 찼어!</div><div class="small" style="margin:4px 0 12px">보상을 하나 골라 줘'+(dropPend()>1?' · 남은 병 '+dropPend()+'개':'')+'</div><div class="drpk">'+DROPRW.map(function(r){return '<button class="drpo" data-r="'+r[0]+'"><b>'+r[1]+'</b><small>'+r[2]+'</small></button>';}).join("")+'</div><div class="small" style="margin-top:10px;text-align:center">지금 안 골라도 돼. 다음에 다시 물어볼게.</div></div></div>');document.body.appendChild(sh);
 function close(){sh.remove();if(after)after();}sh.querySelector(".shx").onclick=close;sh.onclick=function(e){if(e.target===sh)close();};
 sh.querySelectorAll(".drpo").forEach(function(b){b.onclick=function(){if(!dropPend()){close();return;}var k=b.getAttribute("data-r");S.dropC=(S.dropC||0)+1;
  if(k==="g")S.gems=(S.gems||0)+120;else if(k==="h")S.hintN=(S.hintN||0)+4;else if(k==="f")S.hearts=Math.min(5,(S.hearts||0)+2);else if(k==="z")S.freeze=(S.freeze||0)+1;
  save();try{syncUp();}catch(e){}try{walletSync();}catch(e){}play("yay");toast("🎁 "+b.querySelector("b").textContent+" 받았어!");sh.remove();if(dropPend())dropPick(after);else if(after)after();try{topbar();}catch(e){}};});}
function bottleSVG(lv){var P="M15 9h10v7c0 2 9 5 9 14v18a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V30c0-9 9-12 9-14z";return '<svg class="btl" viewBox="0 0 40 56" aria-hidden="true"><defs><clipPath id="bcl"><path d="'+P+'"/></clipPath></defs><rect class="bcork" x="14" y="2" width="12" height="7" rx="2"/><path class="bgl" d="'+P+'"/><g clip-path="url(#bcl)"><rect class="bwt" x="0" width="40" height="60" y="'+(54-40*lv/DROPN)+'"/></g><path class="bsh" d="M10 32v14"/></svg>';}
function dropRow(dr){if(!dr||(!dr.n&&!dr.d0))return "";return '<div class="rdrop"><div class="rdb" id="rdb">'+bottleSVG(dr.d0)+'<span class="rdg" id="rdg">'+(dr.b?"🎁 보상 고르기":"")+'</span></div><div class="rdtx"><div class="rdl"><span>💧 물방울 병</span><b id="rdv">'+dr.d0+' / '+DROPN+'</b></div><div class="small rdh">맞힌 문제마다 한 방울 · '+DROPN+'방울 차면 보상을 골라</div></div></div>';}
function dropAnim(dr){var box=document.getElementById("rdb");if(!box||!dr||!dr.n)return;var v=dr.d0,left=dr.n,step=Math.max(60,Math.min(140,1100/left)),fx=fxLv()<2;
 function set(n){var w=box.querySelector(".bwt");if(w)w.setAttribute("y",54-40*n/DROPN);var t=document.getElementById("rdv");if(t)t.textContent=n+" / "+DROPN;}
 (function tick(){if(!left||!box.isConnected)return;left--;v++;if(fx){var d=document.createElement("i");d.className="rdd";box.appendChild(d);setTimeout(function(){d.remove();},500);}
  setTimeout(function(){if(!box.isConnected)return;if(v>=DROPN){set(DROPN);box.classList.remove("full");void box.offsetWidth;box.classList.add("full");play("chest");var g=document.getElementById("rdg");if(g){g.classList.remove("on");void g.offsetWidth;g.classList.add("on");}v=0;setTimeout(function(){set(0);if(left)setTimeout(tick,step);},520);}else{set(v);if(left)setTimeout(tick,step);}},fx?260:0);})();}
function praiseName(){var seen={},names=[];(L.log||[]).forEach(function(e){if(!e[1]||seen[e[0]]||(L.retry&&L.retry[e[0]]))return;seen[e[0]]=1;var x=null;for(var i=0;i<L.q.length;i++)if(L.q[i]&&L.q[i].id===e[0]){x=L.q[i];break;}if(!x||x.t==="learn"||x.pick||x.lrn||(unitOf(x.u)||{}).ov)return;/* 2.16.1.t21: 개관(흐름)·카드·이름 붙이기는 칭찬 개념에서 뺌 */var c=[];try{c=qcOf(x)||[];}catch(_){}
  c.forEach(function(v){var n=typeof v==="string"?v:v&&(v.n||v.name);if(n)n=n.replace(/^[a-z0-9]+\|/,"").replace(/\|/g," ");/* 2.16.1.t21: qcOf는 "과목|개념" → 과목 접두어가 보이던 것(hk중국군) */if(n&&n.length<=16)names.push(n);});if(!c.length&&typeof x.a==="string"&&x.a.length>=2&&x.a.length<=12&&!/[.,?]/.test(x.a))names.push(x.a);});
 return names.length?names[Math.floor(Math.random()*names.length)]:"";}
function praiseHTML(perfect){var n=praiseName();if(!n)return pick(perfect?FIN.perfect:FIN.done);var t=pick(["「#」, 제대로 잡았어!","「#」 이제 네 거야!","「#」, 완벽하게 알고 있네!","「#」까지 챙겼어. 멋지다!"]);var i=t.indexOf("#");return '<span class="prt" data-t="'+esc(t.slice(0,i))+'|'+esc(n)+'|'+esc(t.slice(i+1))+'">'+esc(t.replace("#",n))+'</span>';}
function praiseType(){var e=document.querySelector("#rpr .prt");if(!e)return;var p=e.getAttribute("data-t").split("|"),a=p[0],b=p[1],c=p[2],full=a+b+c,i=0;
 function draw(k){var A=full.slice(0,Math.min(k,a.length)),B=k>a.length?full.slice(a.length,Math.min(k,a.length+b.length)):"",C=k>a.length+b.length?full.slice(a.length+b.length,k):"";e.innerHTML=esc(A)+(B?'<u class="pru">'+esc(B)+'</u>':'')+esc(C);}
 if(fxLv()===2){draw(full.length);e.querySelector(".pru").classList.add("on");return;}draw(0);
 var iv=setInterval(function(){i++;draw(i);if(i>=full.length){clearInterval(iv);var u=e.querySelector(".pru");if(u)u.classList.add("on");}},Math.max(18,Math.round(600/full.length)));}
function fdInit(){if(S.finDex)return;S.finDex={};try{var g=finGot();Object.keys(g).forEach(function(k){S.finDex[k]=1;});}catch(e){}}
function fdNew(id){fdInit();if(S.finDex[id])return false;S.finDex[id]=1;setTimeout(save,0);return true;}
function fxTrail(a,b){if(!a||!b||fxLv()===2)return;var p=a.closest(".path");if(!p||p!==b.closest(".path")){/* 2.16.1.t21: 다른 구역(개념학습→문제 풀이)으로 넘어가면 곡선 없이 다음 노드만 빛나게 */setTimeout(function(){b.classList.remove("glowin");void b.offsetWidth;b.classList.add("glowin");setTimeout(function(){b.classList.remove("glowin");},1600);},300);return;}var pr=p.getBoundingClientRect(),ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
 var x1=ra.left+ra.width/2-pr.left,y1=ra.top+ra.height/2-pr.top,x2=rb.left+rb.width/2-pr.left,y2=rb.top+rb.height/2-pr.top,mx=(x1+x2)/2+(x2>x1?-1:1)*28,my=(y1+y2)/2,d="M"+x1.toFixed(1)+" "+y1.toFixed(1)+" Q"+mx.toFixed(1)+" "+my.toFixed(1)+" "+x2.toFixed(1)+" "+y2.toFixed(1);
 var ns="http://www.w3.org/2000/svg",sv=document.createElementNS(ns,"svg");sv.setAttribute("class","ptrail");sv.setAttribute("width",pr.width);sv.setAttribute("height",pr.height);
 sv.innerHTML='<path class="ptl" d="'+d+'"/><circle class="ptd" r="7"><animateMotion dur="0.7s" begin="indefinite" fill="freeze" path="'+d+'"/></circle>';p.insertBefore(sv,p.firstChild);
 var l=sv.querySelector(".ptl");try{var L0=l.getTotalLength();l.style.strokeDasharray=L0;l.style.strokeDashoffset=L0;requestAnimationFrame(function(){requestAnimationFrame(function(){l.style.transition="stroke-dashoffset .45s ease-out";l.style.strokeDashoffset=0;});});}catch(e){}
 setTimeout(function(){var am=sv.querySelector("animateMotion");sv.querySelector(".ptd").style.opacity=1;try{am.beginElement();}catch(e){}},380);
 setTimeout(function(){b.classList.remove("glowin");void b.offsetWidth;b.classList.add("glowin");},1050);setTimeout(function(){sv.classList.add("out");},1500);setTimeout(function(){sv.remove();b.classList.remove("glowin");},2200);}
function chestScreen(o){var open=o.ic+"_open",ov=$('<div class="chs'+(o.rare?" rare":"")+'"><div class="chtop"><div class="cht"'+(o.tc?' style="color:'+o.tc+'"':'')+'>'+esc(o.title||"보물상자")+'</div><div class="chtap">탭하여 열기</div></div><div class="chmid"><div class="chray"></div><div class="chglow"></div><img class="chimg" src="img/ic/'+o.ic+'.png" alt="상자"></div><div class="chout"></div><div class="chbot"></div></div>'),st=0,img=ov.querySelector(".chimg");
 new Image().src="img/ic/"+open+".png";document.body.appendChild(ov);
 function reveal(){if(st===2)return;st=2;var out=ov.querySelector(".chout"),bot=ov.querySelector(".chbot");if(img.src.indexOf(open)<0){img.src="img/ic/"+open+".png";ov.classList.remove("shake");ov.classList.add("opened");}
  out.innerHTML=(o.rare?'<div class="rare">✨ '+esc(o.rare)+' ✨</div>':'')+(o.parts||[]).map(function(t,i){return '<div class="chrw" style="animation-delay:'+(i*130)+'ms">'+t+'</div>';}).join("");
  bot.innerHTML='<div class="chfin"><img class="mascot" src="'+finRw(o.rw)+'" alt=""><div class="bubble">'+o.msg+'</div></div><button class="btn" id="chok">좋아!</button>';
  setTimeout(function(){ov.classList.add("showbot");},(o.parts||[]).length*130+250);
  bot.querySelector("#chok").onclick=function(e){e.stopPropagation();ov.classList.add("bye");setTimeout(function(){ov.remove();if(o.done)o.done();},180);};}
 function openIt(){if(st)return;st=1;ov.classList.add("shake");if(navigator.vibrate&&!S.hapOff)try{navigator.vibrate([15,40,15,40,30]);}catch(e){}
  setTimeout(function(){if(st!==1)return;img.src="img/ic/"+open+".png";ov.classList.remove("shake");ov.classList.add("opened");play("chest");if(fxLv()<2){var r=img.getBoundingClientRect();for(var k=0;k<14;k++){var s=document.createElement("i");s.className="spk chsp"+(k%3===0?" c2":k%3===1?" c3":"");var a=-Math.PI/2+(Math.random()-.5)*Math.PI*1.3,dd=60+Math.random()*90;s.style.left=(r.left+r.width/2)+"px";s.style.top=(r.top+r.height*.4)+"px";s.style.setProperty("--dx",(Math.cos(a)*dd).toFixed(1)+"px");s.style.setProperty("--dy",(Math.sin(a)*dd).toFixed(1)+"px");s.style.setProperty("--s",(1+Math.random()).toFixed(2));s.style.setProperty("--r",(Math.random()*180-90).toFixed(0)+"deg");document.body.appendChild(s);setTimeout(function(e){return function(){e.remove();};}(s),900);}}
   setTimeout(reveal,380);},fxLv()<2?620:0);}
 ov.onclick=function(){if(st===0)openIt();else if(st===1){play("chest");reveal();}};}

/* 2.17.1.t1 교과서 쪽수로 범위 정하기(통합과학2, 비상 교과서 시범). SC2 개념의 pg(비상 교과서 쪽)가 범위 안에 하나도 없으면 범위 밖 개념으로 뺌.
   쪽 정보가 없는 개념(교과서 밖 심화)도 뺌. 해제하면 이 기능이 뺀 개념을 다 되돌림. 카드에는 쪽수를 안 보여 줌(학교마다 교과서가 달라서, 희성). */
var PGBK=[["vs","비상"],["dg","동아"],["mr","미래엔"],["jh","지학사"]];
function pgBkName(k){for(var i=0;i<PGBK.length;i++)if(PGBK[i][0]===k)return PGBK[i][1];return "비상";}
function pgRs(r){return r?(r.rs||[[r.a,r.b]]):[];}
function pgTxt(rs){return rs.map(function(z){return z[0]===z[1]?String(z[0]):z[0]+"-"+z[1];}).join(", ");}
/* 2.17.1.t11 쪽수 여러 구간: "1-2, 5-6, 10" · "1~2 5~6" · "12쪽" 모두 받음 → [[a,b],...] 정렬·겹치면 합침. 잘못된 글이면 null */
function pgParse(t){t=String(t||"").replace(/쪽|p\.?|페이지/gi," ").replace(/[–—~∼〜]/g,"-").replace(/\s*-\s*/g,"-").trim();if(!t)return null;var tk=t.split(/[,，、·\s]+|및|그리고/).filter(Boolean),rs=[];
 for(var i=0;i<tk.length;i++){var m=tk[i].match(/^(\d{1,3})(?:-(\d{1,3}))?$/);if(!m)return null;var a=+m[1],b=m[2]?+m[2]:a;if(a>b){var t2=a;a=b;b=t2;}if(a<1||b>400)return null;rs.push([a,b]);}
 rs.sort(function(x,y){return x[0]-y[0];});var o=[];rs.forEach(function(z){var l=o[o.length-1];if(l&&z[0]<=l[1]+1)l[1]=Math.max(l[1],z[1]);else o.push(z.slice());});return o;}
function PGE(){return S.course==="hk"&&typeof HK2!=="undefined"?HK2:SC2;}function PGR(){return S.course==="hk"?S.pgRh:S.pgR;}function PGRset(v){if(S.course==="hk")S.pgRh=v;else S.pgR=v;}function PGBk(){return (S.tbk||{})[S.course]||(S.course==="sc"?S.pgBk:"")||"vs";}
function pgRangeHTML(){var r=PGR(),bk=PGBk(),rs=pgRs(r),L0=TBKS[S.course]||PGBK;return '<div class="cxh">📖 교과서 쪽수로 범위 정하기</div>'+(S.course==="sc"?'<div class="pgbks">'+L0.map(function(b){return '<button class="pgbk'+(b[0]===bk?" on":"")+'" data-bk="'+b[0]+'">'+b[1]+'</button>';}).join("")+'</div>':'')+'<div class="pgrow"><input id="pgt" type="text" autocomplete="off" placeholder="예: 12-15, 20-23, 30" value="'+esc(pgTxt(rs))+'"><button class="btn" id="pgok">적용</button></div><div class="small pghelp">'+esc(pgBkName(bk))+' 교과서 쪽수야. 여러 구간은 쉼표로 나눠 써. 한 쪽만이면 숫자 하나.</div>'+(r?'<div class="small pgnow">지금: '+pgBkName(r.bk||"vs")+' '+esc(pgTxt(rs))+'쪽 · 개념 '+r.n+'개 뺌 <button class="cxun" id="pgoff">해제</button></div>':'<div class="small">시험 범위 쪽수를 넣어 봐. 범위 밖 개념이 한 번에 빠져.</div>');}
/* 개념이 쪽 범위 안인지: 그 책에서 찾은 쪽(통합과학2 비상은 개념 pg), 못 찾은 개념은 그 개념 파트의 쪽 구간으로 판단(글자 인식 누락 대비) */
function pgIn(id,bk,a,b){if(Array.isArray(a)){var rs=a;return rs.some(function(z){return pgIn(id,bk,z[0],z[1]);});}var E=PGE(),c=E.CI[id],K=E.KB||{};if(bk==="vs"&&c.pg&&c.pg.length){return c.pg.some(function(p){return p>=a&&p<=b;});}
 var pg=((K.PGB||{})[bk]||{})[id];if(pg&&pg.length)return pg.some(function(p){return p>=a&&p<=b;});
 var sp=((K.PSPAN||{})[bk]||{})[c.p]||[];return sp.some(function(r){return r[0]<=b&&r[1]>=a;});}
function pgRangeBind(box,redraw){var ok=box.querySelector("#pgok"),off=box.querySelector("#pgoff"),cid=S.course;
 Array.prototype.forEach.call(box.querySelectorAll(".pgbk"),function(e){e.onclick=function(){S.pgBk=e.getAttribute("data-bk");S.tbk=S.tbk||{};S.tbk.sc=S.pgBk;S.tbkAt=Date.now();var r=PGR();if(r&&r.bk!==S.pgBk)toast("교과서를 바꿨으면 쪽수를 다시 적용해 줘");save();Array.prototype.forEach.call(box.querySelectorAll(".pgbk"),function(x){x.classList.toggle("on",x===e);});};});
 var pgt=box.querySelector("#pgt");if(pgt)pgt.onkeydown=function(e){if(e.key==="Enter"&&ok){e.preventDefault();ok.click();}};
 if(ok)ok.onclick=function(){var rs=pgParse(pgt&&pgt.value);if(!rs){toast("쪽수를 '12-15, 20-23'처럼 넣어 줘");return;}
  if(typeof SC2==="undefined")return;var E=PGE(),bk=PGBk(),CI=E.CI,n=0,keep=0;Object.keys(CI).forEach(function(id){var c=CI[id],inR=pgIn(id,bk,rs);if(cxOn(cid,c.n)!==!inR)cxSet(cid,c.n,!inR);if(inR)keep++;else n++;});
  PGRset({a:rs[0][0],b:rs[rs.length-1][1],rs:rs,n:n,bk:bk});save();toast(pgBkName(bk)+" "+pgTxt(rs)+"쪽 · 개념 "+keep+"개만 남겼어");redraw();};
 if(off)off.onclick=function(){if(typeof SC2!=="undefined"){var CI=PGE().CI;Object.keys(CI).forEach(function(id){if(cxOn(cid,CI[id].n))cxSet(cid,CI[id].n,false);});}PGRset(null);save();toast("쪽수 범위를 풀었어");redraw();};}
/* 2.17.1.t1 빈칸 카드가 날아가 쏙 들어가는 짧은 모션 */
function flyIn(from,to,txt){if(!from||!to)return;try{if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches){to.classList.remove("land");void to.offsetWidth;to.classList.add("land");return;}}catch(e){}
 var a=from.getBoundingClientRect(),b=to.getBoundingClientRect();var g=document.createElement("div");g.className="flyc";g.textContent=txt;g.style.left=a.left+"px";g.style.top=a.top+"px";g.style.width=a.width+"px";g.style.height=a.height+"px";document.body.appendChild(g);
 to.classList.add("flyw");to.classList.remove("land");var dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2),k=Math.max(.6,Math.min(1.1,b.height/a.height));
 requestAnimationFrame(function(){requestAnimationFrame(function(){g.style.transform="translate("+dx+"px,"+dy+"px) scale("+k+")";});});
 setTimeout(function(){g.remove();to.classList.remove("flyw");void to.offsetWidth;to.classList.add("land");},250);}

/* 2.17.1.t3 흐름 도식(원인·과정·결과·악순환 한 장): n=[행, 열(0~3 칸), 폭, 글], e=[from,to,글,종류 l 악순환/d 대응], hl=이 카드 개념 칸 */
function dgHTML(g){try{var W=330,CW=W/3,NH=46,RG=26,RH=NH+RG,PAD=6,LN=58,rows=0;g.n.forEach(function(n){rows=Math.max(rows,n[0]+1);});
 var box=g.n.map(function(n){var x=n[1]*CW+4,w=n[2]*CW-8,y=PAD+n[0]*RH;return {x:x,y:y,w:w,h:NH,cx:x+w/2,cy:y+NH/2,L:n[1]<0.01,R:n[1]+n[2]>2.99};});
 /* 앞으로 가는 화살표는 위→아래, 되돌아가는(악순환)·점선(대응) 화살표는 바로 위 칸과 겹치면 세로로, 아니면 양 끝 칸이 함께 닿는 옆 통로로 */
 var plan=g.e.map(function(e){var a=box[e[0]],b=box[e[1]];if(!a||!b)return null;var k=e[3]||"",fw=g.n[e[1]][0]>g.n[e[0]][0]&&!k;if(fw)return {e:e,m:"f"};
  var ov=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);if(k==="d"&&g.n[e[0]][0]-g.n[e[1]][0]===1&&ov>30)return {e:e,m:"v",x:(Math.max(a.x,b.x)+Math.min(a.x+a.w,b.x+b.w))/2};
  var side=k==="d"?((a.R&&b.R)?"R":(a.L&&b.L)?"L":(b.R?"R":"L")):((a.L&&b.L)?"L":(a.R&&b.R)?"R":(b.L?"L":"R"));return {e:e,m:side};});
 var nL=0,nR=0,USL=[],USR=[];plan.forEach(function(q){if(q&&q.m==="L")q.i=nL++;if(q&&q.m==="R")q.i=nR++;});
 var OX=nL?LN:0,VW=OX+W+(nR?LN:0),H=rows*RH-RG+PAD*2;box.forEach(function(b){b.x+=OX;b.cx+=OX;});
 function wrap(t,w){var L=String(t).split("\n"),mx=Math.max(4,Math.floor((w-8)/11.5)),out=[];L.forEach(function(l){while(l.length>mx){var k=l.lastIndexOf(" ",mx);if(k<3)k=mx;out.push(l.slice(0,k));l=l.slice(k).replace(/^ /,"");}out.push(l);});return out.slice(0,3);}
 function mk(id,c){return '<marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="'+c+'"/></marker>';}
 var sv='<svg viewBox="0 0 '+VW+' '+H+'" xmlns="http://www.w3.org/2000/svg"><defs>'+mk("dga","#64748b")+mk("dgl","#e8590c")+mk("dgd","#2f9e44")+'</defs>',lab='';
 plan.forEach(function(q){if(!q)return;var e=q.e,a=box[e[0]],b=box[e[1]],cls=e[3]==="d"?"d":"l",mkr=cls==="d"?"dgd":"dgl";
  if(q.m==="f"){var y1=a.y+a.h,y2=b.y-2,mx=(y1+y2)/2,x1=Math.max(a.x+8,Math.min(a.x+a.w-8,b.cx)),x2=Math.max(b.x+8,Math.min(b.x+b.w-8,a.cx));sv+='<path class="de" marker-end="url(#dga)" d="M'+x1+','+y1+' C'+x1+','+mx+' '+x2+','+mx+' '+x2+','+y2+'"/>';return;}
  if(q.m==="v"){var xx=q.x+(cls==="l"?-14:14);sv+='<path class="de '+cls+'" marker-end="url(#'+mkr+')" d="M'+xx+','+a.y+' L'+xx+','+(b.y+b.h+2)+'"/>';if(e[2])lab+='<text class="dl '+cls+'" x="'+(xx+4)+'" y="'+(a.y-8)+'">'+esc(e[2])+'</text>';return;}
  var L=q.m==="L",lx=L?OX-10-q.i*12:OX+W+10+q.i*12,ax=L?a.x:a.x+a.w,bx=L?b.x-2:b.x+b.w+2;
  sv+='<path class="de '+cls+'" marker-end="url(#'+mkr+')" d="M'+ax+','+a.cy+' C'+lx+','+a.cy+' '+lx+','+b.cy+' '+bx+','+b.cy+'"/>';
  if(e[2]){var ll=wrap(e[2],LN),hh=ll.length*12,ly=(a.cy+b.cy)/2-hh/2+10,us=L?USL:USR;for(var t=0;t<30&&us.some(function(u){return ly<u[1]+4&&ly+hh>u[0];});t++)ly+=12;us.push([ly,ly+hh]);ly+=(ll.length-1)*6;var tx=L?2:OX+W+4;lab+='<text class="dl '+cls+'" x="'+tx+'" y="'+(ly-(ll.length-1)*6)+'">'+ll.map(function(t,i){return '<tspan x="'+tx+'" dy="'+(i?12:0)+'">'+esc(t)+'</tspan>';}).join("")+'</text>';}});
 box.forEach(function(b,i){var hl=(g.hl||[]).indexOf(i)>=0,L=wrap(g.n[i][3],b.w),y0=b.cy-(L.length-1)*7+4;sv+='<rect class="dn'+(hl?' hl':'')+'" x="'+b.x+'" y="'+b.y+'" width="'+b.w+'" height="'+b.h+'" rx="10"/><text class="dx'+(hl?' hl':'')+'" text-anchor="middle">'+L.map(function(t,j){return '<tspan x="'+b.cx+'" y="'+(y0+j*14)+'">'+esc(t)+'</tspan>';}).join("")+'</text>';});
 sv+=lab+'</svg>';var lg='<div class="dglg">'+(g.q?'<span><b></b>빈칸</span>':'<span><b></b>이 카드</span>')+(g.e.some(function(e){return e[3]==="l";})?'<span><i></i>되돌아가는 고리(악순환)</span>':'')+(g.e.some(function(e){return e[3]==="d";})?'<span><i class="d"></i>대응·관계</span>':'')+'</div>';
 return '<div class="dgw"><div class="dgt">🗺️ '+esc(g.t)+'</div>'+sv+lg+'</div>';}catch(err){return '';}}

/* 2.17.1.t4 틀린 문제는 맞힐 때까지 계속(희성): 레슨 안에선 맞힐 때까지 뒤로 다시(2.15.1) + 다음 레슨들에도 예전에 틀리고 아직 못 고친 문제(r.w>0, r.fx<2)를 2개씩 섞어 냄.
   레슨에서 처음 시도에 맞히면 r.fx+1, 두 번 맞히면 고친 걸로 보고 안 넣음. 같은 과목·범위 안, 개념학습·건너뛰기·실전·개관 흐름 이름 문제는 안 넣음 */
function wrongCarry(q,key,nd){try{if(!q||!q.length||isCg(key)||nd.t==="chest")return q;var cid=UNIT_OF[baseId(key)],sk=skipIds(),own={};q.forEach(function(x){own[x.id]=1;});
 var bid={};BANK.forEach(function(x){bid[x.id]=x;});
 var cand=Object.keys(S.items||{}).filter(function(id){var r=S.items[id],x=bid[id];return r&&r.w>0&&(r.fx||0)<2&&x&&!own[id]&&!sk[id]&&UNIT_OF[x.u]===cid&&inRange(x.u)&&!x.cg&&!x.flq&&!x.pick&&x.t!=="learn"&&!x.gen;});
 if(!cand.length)return q;var u0=baseId(key);cand.sort(function(a,b){var xa=bid[a],xb=bid[b];return ((xb.u===u0)-(xa.u===u0))||((S.items[a].due||0)-(S.items[b].due||0));});
 var add=cand.slice(0,2).map(function(id){var y=Object.assign({},instQ(bid[id]));y._i=1;y._wr=1;return y;});
 add.forEach(function(y){var lim=q.length-(q._tail||0),k=Math.min(lim,2+Math.floor(Math.random()*Math.max(1,lim-2)));q.splice(k,0,y);});return q;}catch(e){return q;}}

/* 2.17.1.t5 통합과학2 같은 문제 그대로 반복 금지(희성, 신고 108·109): 생성 문제(x.scg)를 두 번째 볼 때부터 SC2.review로 같은 묶음(개념·표·분류)의 다른 형태·다른 항목·참/거짓을 새로 만들어 냄.
   지난번 모습은 S.scH[묶음]에 최근 8개(형태·sig·보기·정답) 기억 → 같은 sig·같은 오답 보기 피함. 기록·진도 id는 원래 문제 id 그대로 */
function scRev(x){try{if(typeof SC2==="undefined"||!x.sf||!GEN(x.u).review)return null;var r=(S.items||{})[x.id],H=S.scH=S.scH||{},h=H[x.sf]||(H[x.sf]=[]);
 function rec(z){h.push({form:z.form||z.gid,sig:z.sig,o:(z.o||[]).slice(0,6),t:z.t,a:z.t==="ox"?z.a:0});if(h.length>8)h.splice(0,h.length-8);}
 if(!r||!r.seen){if(!h.some(function(q){return q.sig===x.sig;}))rec(x);return null;}
 var z=GEN(x.u).review(x.pt||scPart(x.u),x.sf,h,(Date.now()%1000003)+(r.seen||0)*7919);if(!z||z.rep)return null;
 rec(z);if(z.fam){delete z.fam;}z.sf=x.sf;z.u=x.u;z.id=x.id;z.lv=x.lv;z.stp=x.stp;z.scg=1;z._i=1;z._rv=1;return z;}catch(e){return null;}}

/* 2.17.1.t5 켜자마자 탭이 느리던 것(희성): 미리 만들기(개념학습 단원·과학 문제 채우기)는 한 번에 1~2초 막는 작업이라, 사용자가 3초 넘게 아무것도 안 누를 때만·레슨 중이 아닐 때만 1단원씩. cxAct는 결과 기억(CXAM). */
var LASTIN=Date.now(),PRWT=0,PRWT2=0;["pointerdown","keydown","touchstart","wheel"].forEach(function(ev){document.addEventListener(ev,function(){LASTIN=Date.now();},{passive:true,capture:true});});
function idleLong(){return Date.now()-LASTIN>3000;}
/* 2.17.1.t5 레슨 들어갈 때 로딩 화면(희성): 피니(손 흔들기 애니)·'레슨 준비 중'·팁. 레슨 문제를 만드는 동안 화면이 멈춘 것처럼 보이지 않게 먼저 그리고 다음 틱에 시작 */
function lessonLoad(on,an){var o=document.getElementById("lsld");if(on&&an){if(o)return;o=anShow("lsld",an);return;}if(!on){if(o){o.classList.add("out");setTimeout(function(){if(o.parentNode)o.remove();},300);}return;}if(o)return;var T=window.SPTIPS||[],tp=T.length?T[Math.floor(Math.random()*T.length)]:["틀린 문제는 맞힐 때까지 다시 나와",""];
 o=$('<div id="lsld"><img class="spf fl" src="img/fa/load.webp" alt="" aria-hidden="true"><div class="spl">레슨 준비 중</div><div class="spbar"><i></i></div><div class="sptip"><b>💡 알고 있었어?</b><span>'+esc(tp[0])+'</span>'+(tp[1]?'<br><small>'+esc(tp[1])+'</small>':'')+'</div></div>');document.body.appendChild(o);}
(function(){var sn=startNode;startNode=function(key,i){var an=anDue(String(key||""));lessonLoad(1,an);var t0=Date.now();setTimeout(function(){try{sn(key,i);}finally{var mn=an?ANMIN:450;var lo=document.getElementById("lsld");if(lo)lo._rdy=Date.now();setTimeout(function(){lessonLoad(0);},Math.max(an?ANAFT:0,mn-(Date.now()-t0)));}},60);};})();
/* 2.17.1.t5 열수지 계산 문제 그림(희성: 그림 보고 하는 게 직관적): 우주·대기·지표 세 층, 들어오는 태양 100 · 반사 r · 대기 흡수 A · 지표 흡수 · 우주로 나가는 지구 복사(묻는 칸은 ?) */
function heatDia(c){if(!c.v)return heatDia0(c);var v=c.v,q=c.ask;
 /* 2.17.1.t15 신고 114: 우주·대기·지표 세 층, 대기가 흡수한 에너지는 우주로·지표로 나뉘어 나감. 묻는 칸은 ㉠ */
 function val(k){return k===q?(c.lab||"㉠"):String(v[k]);}
 function mk(col){return '<marker id="hb'+col.slice(1)+'" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+col+'"/></marker>';}
 function ar(x,y1,y2,col,t,ty,nm,row){return '<line x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+y2+'" stroke="'+col+'" stroke-width="5" stroke-linecap="round" marker-end="url(#hb'+col.slice(1)+')"/><text x="'+(x+5)+'" y="'+ty+'" class="hdn'+(/[㉠(]/.test(t)?" hdq":"")+'" fill="'+col+'">'+t+'</text><text x="'+x+'" y="'+(row?236:222)+'" text-anchor="middle" class="hbn">'+nm+'</text>';}
 var Y="#f59f00",B="#4dabf7",Rd="#e8590c",Gr="#2f9e44";
 return '<div class="hdw"><svg viewBox="0 0 360 244" xmlns="http://www.w3.org/2000/svg"><defs>'+mk(Y)+mk(B)+mk(Rd)+mk(Gr)+'</defs>'+
 '<rect x="0" y="0" width="360" height="56" class="hds"/><text x="6" y="50" class="hdl hdl2">우주</text><circle cx="22" cy="20" r="11" fill="#ffd43b"/>'+
 '<rect x="0" y="56" width="360" height="92" class="hda"/><text x="6" y="142" class="hdl">대기</text>'+
 '<rect x="0" y="148" width="360" height="62" class="hdg"/><text x="6" y="204" class="hdl">지표</text>'+
 ar(52,12,48,Y,"100",32,"태양",0)+
 ar(88,138,12,B,val("r"),100,"반사",1)+
 ar(122,12,104,Y,val("A"),86,"대기 흡수",0)+
 ar(156,12,190,Y,val("S"),178,"지표 흡수",1)+
 ar(190,196,12,Rd,val("Us"),40,"지표→우주",0)+
 ar(224,196,98,Rd,val("Ga"),130,"지표→대기",1)+
 ar(258,196,108,Gr,val("L"),168,"전도·대류·숨은열",0)+
 ar(292,92,196,Rd,val("D"),178,"대기→지표",1)+
 ar(326,104,12,Rd,val("Ua"),40,"대기→우주",0)+
 '</svg></div>';}
function heatDia0(c){var r=c.r,A=c.A,G=100-r-A,qG=c.m?"?":G,qO=c.m?"":"?";
 function ar(x1,y1,x2,y2,col){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="5" stroke-linecap="round" marker-end="url(#hd'+col.slice(1)+')"/>';}
 function mk(col){return '<marker id="hd'+col.slice(1)+'" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+col+'"/></marker>';}
 var Y="#f59f00",B="#4dabf7",Rd="#e8590c",Gr="#2f9e44";
 return '<div class="hdw"><svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg"><defs>'+mk(Y)+mk(B)+mk(Rd)+mk(Gr)+'</defs>'+
 '<rect x="0" y="0" width="360" height="64" class="hds"/><text x="8" y="58" class="hdl hdl2">우주</text><circle cx="40" cy="26" r="14" fill="#ffd43b"/>'+
 '<rect x="0" y="64" width="360" height="72" class="hda"/><text x="8" y="130" class="hdl">대기</text>'+
 '<rect x="0" y="136" width="360" height="74" class="hdg"/><text x="8" y="204" class="hdl">지표</text>'+
 ar(70,24,70,188,Y)+'<text x="76" y="54" class="hdn" fill="'+Y+'">태양 100</text>'+
 ar(140,150,140,14,B)+'<text x="146" y="40" class="hdn" fill="'+B+'">반사 '+r+'</text>'+
 ar(220,22,220,104,Gr)+'<text x="226" y="98" class="hdn" fill="'+Gr+'">대기 흡수 '+A+'</text>'+
 '<text x="90" y="182" class="hdn hdq" fill="'+Gr+'">지표 흡수 '+qG+'</text>'+
 (c.m?'':ar(318,192,318,14,Rd)+'<text x="310" y="40" text-anchor="end" class="hdn hdq" fill="'+Rd+'">지구 복사 '+qO+'</text>')+
 '</svg></div>';}

/* 탭 넘어갈 때 로딩 화면: 먼저 그려 보이고(두 번 rAF) 다음 틱에 탭을 그림, 최소 0.22초 */
function tabGo(fn){if(TAB==="learn"&&!window._tbBusy){var an=anDue("");if(an){window._tbBusy=1;var ov=anShow("tbld",an),t0=Date.now();requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(function(){try{fn();}catch(e){console.error(e);}ov._rdy=Date.now();setTimeout(function(){anHide(ov);window._tbBusy=0;},Math.max(ANAFT,ANMIN-(Date.now()-t0)));},0);});});return;}}if(window._tbBusy){fn();return;}window._tbBusy=1;var o=document.getElementById("tbld");if(!o){o=document.createElement("div");o.id="tbld";o.innerHTML='<img class="spf fl" src="img/fa/load.webp" alt="" aria-hidden="true"><div class="spl">불러오는 중</div>';document.body.appendChild(o);}o.className="";var t0=Date.now();
 requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(function(){try{fn();}catch(e){console.error(e);}var w=Math.max(0,220-(Date.now()-t0));setTimeout(function(){o.className="out";window._tbBusy=0;},w);},0);});});}

/* 희성: 일반 레슨은 쉬운 문제 → 맨 뒤에 심화 2~3개, 심화(+) 레슨은 심화 문제 → 맨 뒤에 극난도 2~3개 (통합과학2) */
function tierTail(q,key,nd){try{var uid=baseId(key),u=unitOf(uid);if(!u||!u.is2||isCg(key)||isX(key)||(nd.t!=="lesson"&&nd.t!=="trophy"))return q;scFill(uid);var adv=isAdv(key);
 function hard(x){return adv?(x.stp==="gx"||x.lv>=3):(x.stp==="gh"||x.stp==="gx"||(x.d||0)>=4);}
 function easyOK(x){return adv?(x.stp==="gh"&&!(x.lv>=3)):(x.stp==="g"&&(x.d||0)<=3);}
 function hardOK(x){return adv?x.stp==="gx":((x.stp==="gh"||x.stp==="g"&&(x.d||0)>=4)&&!(x.lv>=3));}
 var n=q.length,want=nd.t==="trophy"?3:(Math.random()<0.5?2:3),have={};q.forEach(function(x){have[x.id]=1;});
 var sk=skipIds(),base=q.filter(function(x){return !hard(x);}),hd=q.filter(hard);
 if(hd.length<want){var hp=BANK.filter(function(x){return x.u===uid&&hardOK(x)&&!have[x.id]&&!sk[x.id];});hd=hd.concat(pickFresh(hp,want-hd.length));}
 hd=hd.slice(0,want).sort(function(a,b){return (a.d||0)-(b.d||0);});
 var need=Math.max(0,n-hd.length)-base.length;if(need>0){hd.forEach(function(x){have[x.id]=1;});var ep=BANK.filter(function(x){return x.u===uid&&easyOK(x)&&!have[x.id]&&!sk[x.id];});base=base.concat(pickFresh(ep,need));}
 base=base.slice(0,Math.max(1,n-hd.length));var out=shuf(base).concat(hd);out._tail=hd.length;return out;}catch(e){return q;}}

/* 2.17.1.t10 심화·극난도 자세한 해설: 정답 · 풀이(보기마다 이유) · 오답 보기의 뜻 · 관련 개념 */
function edOK(x){return !!x&&!L.exam&&x.t!=="learn"&&!x.pick&&((x.lv||0)>=2||x.stp==="gh"||x.stp==="gx");}
var EDCI=null;function edCI(){if(EDCI)return EDCI;EDCI={};[typeof SC2!=="undefined"?SC2:null,typeof HK2!=="undefined"?HK2:null].forEach(function(E){if(E&&E.KB)E.KB.C.forEach(function(c){EDCI[c[1]]={n:c[1],d:c[4]};(c[7]||[]).forEach(function(a){EDCI[a]=EDCI[c[1]];});});});return EDCI;}
function edLines(x){var R=[],ans="";
 if(x.t==="mcq"||x.t==="cloze")ans=x.t==="mcq"?x.o[x.a]:x.a;else if(x.t==="bogi")ans=x.a.length?x.a.map(function(i){return BG[i];}).join(", "):"옳은 것 없음";else if(x.t==="ox")ans=x.a?"⭕":"❌";else if(x.t==="calc")ans=x.a+(x.un?" "+x.un:"");else if(typeof x.a==="string")ans=x.a;
 if(ans)R.push(["✅ 정답",[ans]]);
 var st=[];if(x.ed)st=x.ed.slice();else if(x.t==="bogi")st=x.st.map(function(t,i){return BG[i]+". "+(x.a.indexOf(i)>=0?"옳아.":"틀려.")+" "+t;});
 var ex=String(explain(x)||"");if(!x.ed)ex.split(/\n+| \/ /).forEach(function(t){t=t.trim();if(t&&st.indexOf(t)<0)st.push(t);});if(st.length)R.push(["🧭 풀이",st]);
 var C=edCI(),txt=[x.q,x.p||"",(x.o||[]).join(" "),(x.st||[]).join(" "),String(x.a)].join(" "),seen={};
 if(x.t==="mcq"){var wr=[];x.o.forEach(function(o,i){if(i===x.a)return;var c=C[o];if(c&&!seen[c.n]){seen[c.n]=1;wr.push("'"+o+"' → "+c.d);}});if(wr.length)R.push(["❌ 다른 보기는",wr]);}
 var rel=[];if(UNIT_OF[x.u]==="sc"){Object.keys(C).sort(function(a,b){return b.length-a.length;}).forEach(function(k){var c=C[k];if(rel.length>=4||seen[c.n]||txt.indexOf(k)<0)return;seen[c.n]=1;rel.push(c.n+": "+c.d);});}
 else if(typeof cgTerms0==="function"){try{cgTerms0(x.u).slice().sort(function(a,b){return b.a.length-a.a.length;}).forEach(function(t){if(rel.length>=4||seen[t.a]||txt.indexOf(t.a)<0)return;seen[t.a]=1;rel.push(t.a+": "+t.q);});}catch(e){}}
 if(rel.length)R.push(["📖 관련 개념",rel]);return R;}
function edSheet(x){var h='<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct" style="margin-bottom:10px">🔍 자세한 해설</div>';
 edLines(x).forEach(function(g){h+='<div class="edg"><div class="edt">'+esc(g[0])+'</div>'+g[1].map(function(t){return '<div class="edl">'+esc(t)+'</div>';}).join("")+'</div>';});
 h+='<button class="btn" style="margin-top:14px">닫기</button></div></div>';var sh=$(h);sh.querySelectorAll(".shx,.btn").forEach(function(z){z.onclick=function(){sh.remove();};});sh.onclick=function(e){if(e.target===sh)sh.remove();};document.body.appendChild(sh);}
setTimeout(function(){try{hkMig();}catch(e){}},1200);
/* 2.17.2.t3 교과서 고르기(희성): 교과서 쪽수가 매핑된 과목(통합과학2·한국사2)은 처음 들어올 때 어떤 교과서인지 물어봄.
   S.tbk[과목] = vs·mr·dg·jh. 통합과학2는 쪽수 범위 책(S.pgBk)과 같이 씀, 한국사2는 교과서마다 다른 개념 이름(HK2KB.BN) → 바꾸면 다시 불러옴 */
var TBKS={hk:[["vs","비상"],["mr","미래엔"],["dg","동아"]],sc:[["vs","비상"],["mr","미래엔"],["dg","동아"],["jh","지학사"]]};
function tbkName(c){var k=(S.tbk||{})[c]||(c==="sc"?S.pgBk:"")||"";var L0=TBKS[c]||[];for(var i=0;i<L0.length;i++)if(L0[i][0]===k)return L0[i][1];return "정하지 않음";}
function tbkAsk(force){try{var c=S.course,L0=TBKS[c];if(!L0)return;S.tbk=S.tbk||{};if(S.tbk[c]&&!force)return;if(document.getElementById("tbksh"))return;if(!force&&(L||document.querySelector(".sheet,#spov,#splash,#lsld,#tbld")||!document.querySelector(".nav")))return setTimeout(function(){tbkAsk();},2500);
 var cn=(course()||{}).name||"";var h='<div class="sheet" id="tbksh"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct" style="color:var(--ink)">📚 '+esc(cn)+' 교과서가 뭐야?</div><p class="small">학교에서 쓰는 교과서를 고르면 개념 이름을 그 교과서 표현에 맞추고, 나중에 교과서 쪽수로 시험 범위를 정할 수 있어.</p><div class="tbkl">'+L0.map(function(b){return '<button class="btn ghost tbkb'+(S.tbk[c]===b[0]?" on":"")+'" data-tb="'+b[0]+'">'+b[1]+'</button>';}).join("")+'</div><button class="btn ghost" id="tbkno" style="margin-top:8px">잘 모르겠어 (비상으로 할게)</button><div class="small" style="margin-top:8px">시험 범위 설정에서 언제든 바꿀 수 있어.</div></div></div>';
 var sh=$(h);document.body.appendChild(sh);
 function pick(k){var old=S.tbk[c];S.tbk[c]=k;S.tbkAt=Date.now();if(c==="sc"){S.pgBk=k;}save();sh.remove();toast("📚 "+tbkName(c)+" 교과서로 맞췄어");if(c==="hk"&&old!==k&&typeof HK2KB!=="undefined"&&HK2KB.BN&&(HK2KB.BN[k]||HK2KB.BN[old||"vs"]))setTimeout(function(){location.reload();},700);}
 sh.querySelectorAll("[data-tb]").forEach(function(b){b.onclick=function(){pick(b.getAttribute("data-tb"));};});
 sh.querySelector("#tbkno").onclick=function(){pick(S.tbk[c]||"vs");};sh.querySelector(".shx").onclick=function(){if(!S.tbk[c]){S.tbk[c]="vs";save();}sh.remove();};}catch(e){}}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#tbkch");if(b){e.stopPropagation();tbkAsk(true);}},true);
setTimeout(function(){try{if(S&&TBKS[S.course]&&!(S.tbk||{})[S.course]){if(S.course==="sc"&&S.pgBk){S.tbk=S.tbk||{};S.tbk.sc=S.pgBk;save();return;}tbkAsk();}}catch(e){}},3500);

/* 2.17.2.t10 흐름 띠(희성: 흐름 잡기를 더 직관적으로): 섹션 흐름을 시기 순 칸으로 — 지난 칸은 내가 붙인 이름, 지금 칸은 강조, 앞으로 칸은 ?. q=예상 문제(지금 칸이 ❓) nm=이름 붙이기(지금 칸 '이름은?') */
function flTL(o){var F=(typeof OVF!=="undefined"&&OVF[o.u])||[];if(!F.length)return "";var h='<div class="ftl">';F.forEach(function(f,i){var c=i<o.i?"pst":i===o.i?"cur":"fut",t=i<o.i?flName(f):i===o.i?(o.q?"❓":o.nm?"이름은?":"지금 여기"):"?",ic=(i<o.i||(i===o.i&&!o.q))?'<img class="ftli" src="img/flow/'+f.id+'.png" alt="">':'';h+=(i?'<span class="ftla">→</span>':'')+'<div class="ftlc '+c+'">'+ic+'<b>'+esc(f.per)+'</b><span>'+esc(t)+'</span></div>';});return h+'</div>';}

/* 2.17.2.t11 두 사건 사이 문제: 연표 띠에 두 사건을 찍고 그 사이를 칠해 보여 줌 */
function tlvSVG(v){var a=v[0][0],b=v[1][0],lo=a-(b-a)*.35-1,hi=b+(b-a)*.35+1,W=320,X=function(y){return 18+(y-lo)/(hi-lo)*(W-36);},sh=function(t){t=String(t);return t.length>9?t.slice(0,8)+"…":t;};
 var s='<div class="tlvw"><svg viewBox="0 0 '+W+' 86" class="tlv"><line x1="10" y1="44" x2="'+(W-10)+'" y2="44" class="tla"/><rect x="'+X(a)+'" y="34" width="'+(X(b)-X(a))+'" height="20" rx="6" class="tlb"/><text x="'+(X(a)+X(b))/2+'" y="48.5" class="tlq">❓ 이 사이</text>';
 [[a,v[0][1]],[b,v[1][1]]].forEach(function(e,i){var x=X(e[0]);s+='<circle cx="'+x+'" cy="44" r="6" class="tlc"/><text x="'+x+'" y="22" class="tly">'+e[0]+'</text><text x="'+x+'" y="74" class="tln">'+esc(sh(e[1]))+'</text>';});return s+'</svg></div>';}

/* 2.17.2.t20 역사 TMI 로딩 화면: 한국사2에서 레슨 시작·학습 탭 들어갈 때, 3분에 한 번만, 4초(누르면 넘김) */
var ANMIN=4000,ANAFT=2500,ANLAST=0;
function anSeenN(){var m=S.anS||{};return ANEC.filter(function(a){return m[a.id];}).length;}
function anDue(key){try{if(S.anOff||S.course!=="hk"||L||!ANEC.length)return null;if(Date.now()-ANLAST<180000)return null;var u=key.replace(/^[a-z]:/,"").replace(/[+!]$/,"");var m=S.anS||{};
 var linked=ANEC.filter(function(a){return a.u&&a.u.indexOf(u)>=0;}),pool=linked.filter(function(a){return !m[a.id];});
 if(!pool.length&&Math.random()<.3)pool=ANEC.filter(function(a){return a.pre&&!m[a.id];});
 if(!pool.length)pool=ANEC.filter(function(a){return !m[a.id];});
 if(!pool.length)pool=linked.length?linked:ANEC;
 return pool[Math.floor(Math.random()*pool.length)];}catch(e){return null;}}
function anShow(id,a){ANLAST=Date.now();S.anS=S.anS||{};var nw=!S.anS[a.id];S.anS[a.id]=Date.now();save();var old=document.getElementById(id);if(old)old.remove();
 var o=$('<div id="'+id+'" class="anld"><div class="ancard"><div class="antop">📜 역사 TMI'+(nw?' <span class="annew">NEW</span>':'')+(a.pre?' <span class="anpre">근현대 이전 · 덤</span>':'')+'</div><div class="anp">'+esc(a.p)+'</div><div class="ant">'+esc(a.t)+'</div><div class="ans">출처 · '+esc(a.s)+'</div></div><div class="anbar"><i></i></div><div class="anskip">'+(id==="lsld"?"레슨 준비 중 · ":"")+'화면을 누르면 넘어가</div><img class="anfin fl" src="img/fa/load.webp" alt="" aria-hidden="true"></div>');
 document.body.appendChild(o);var t0=Date.now();o.onclick=function(){if(!o._rdy||Date.now()-t0<1500)return;anHide(o);};return o;}
function anHide(o){if(!o||!o.parentNode)return;o.classList.add("out");setTimeout(function(){if(o.parentNode)o.remove();},300);}
function anSheet(){var m=S.anS||{};var sh=$('<div class="sheet"><div class="sh-in"><button class="shx" aria-label="닫기">✕</button><div class="nct">😄 역사 TMI 모음</div><div class="small" style="margin:4px 0 10px">레슨을 시작할 때 가끔 나오는 역사 인물 이야기야. 본 것만 열려.</div><div class="anls"></div></div></div>');document.body.appendChild(sh);
 function close(){sh.remove();}sh.querySelector(".shx").onclick=close;sh.onclick=function(e){if(e.target===sh)close();};
 var ls=sh.querySelector(".anls"),h="";ANEC.forEach(function(a){var un=(a.u||[]).map(function(x){var U=unitOf(x);return U?U.name:"";}).filter(Boolean)[0]||"";
  if(m[a.id])h+='<div class="anit"><div class="anp">'+esc(a.p)+(a.pre?' <span class="anpre">덤</span>':'')+'</div><div class="ant">'+esc(a.t)+'</div><div class="ans">출처 · '+esc(a.s)+'</div></div>';
  else h+='<div class="anit lock"><div class="anp">???</div><div class="ant">'+(a.pre?'근현대 이전 이야기 · 아무 레슨에서나 나와':(un?esc(un)+' 레슨에서 만날 수 있어':'레슨에서 만날 수 있어'))+'</div></div>';});
 ls.innerHTML=h;}
