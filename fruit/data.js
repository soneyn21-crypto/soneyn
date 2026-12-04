// 냠냠 디펜스 데이터: 유닛 50종, 몬스터, 보스, 맵, 시너지, 꾸미기, 퀘스트
const GN=['일반','희귀','영웅','전설','신화','초월','히든'];
const GC=['#9aa6b2','#3d9bff','#a35cff','#ffb000','#ff4fa0','#22c4d6','#ff6a3d'];
const TAGS={
 fruit:{n:'과일',ic:'f0',c:'#ff6b8a',th:[2,4,6],d:['공격력 +10%','공격력 +25%','공격력 +45%'],v:[.1,.25,.45]},
 magic:{n:'마법',ic:'fx_star',c:'#a35cff',th:[2,4,6],d:['스킬 충전 +25%','스킬 충전 +50%','스킬 충전 +100%'],v:[.25,.5,1]},
 mecha:{n:'메카',ic:'u_ic2_gear',c:'#3d9bff',th:[2,4,6],d:['공격속도 +10%','공격속도 +20%','공격속도 +35%'],v:[.1,.2,.35]},
 wild:{n:'야생',ic:'u_jd_bear',c:'#f0a000',th:[2,4,6],d:['치명타 확률 +8%','치명타 확률 +15%','치명타 확률 +25%'],v:[.08,.15,.25]},
 sky:{n:'하늘',ic:'fx_puff',c:'#22b8a0',th:[2,3,4],d:['비행 몬스터 피해 +50%','비행 몬스터 피해 +100%','비행 피해 +200%, 모두 비행 감소 무시'],v:[.5,1,2]}
};
// sp: 기본 공격 방식 / pas: 패시브 / sk: 스킬(전설 이상, 마나 100 차면 자동 발동)
const UD=[
 // 일반
 {id:'u01',n:'딸기 펜서',g:0,t:'fruit',dmg:12,rate:1.1,sp:'single',p:'f0',d:'빠른 찌르기'},
 {id:'u02',n:'체리 쌍둥이',g:0,t:'fruit',dmg:6,rate:2.2,sp:'single',p:'fx_heart',d:'쌍권총 연사'},
 {id:'u03',n:'블루베리 궁수',g:0,t:'fruit',dmg:6,rate:1,sp:'multi',n2:3,p:'u_ic2_drop',d:'화살 3발 동시 발사'},
 {id:'u04',n:'완두콩 저격수',g:0,t:'wild',dmg:24,rate:.5,rng:330,sp:'snipe',p:'fx_spark',d:'체력 가장 많은 적 저격'},
 {id:'u05',n:'바나나 부메랑',g:0,t:'fruit',dmg:9,rate:.9,sp:'pierce',p:'fx_spark',d:'부메랑 관통'},
 {id:'u06',n:'물뿌리개 코끼리',g:0,t:'wild',dmg:7,rate:1,sp:'slow',p:'fx_drop',d:'물줄기 · 느리게'},
 {id:'u07',n:'호두까기 수달',g:0,t:'wild',dmg:8,rate:.9,sp:'aoe',r:38,p:'u_jbc0',d:'호두 파편 · 작은 범위'},
 {id:'u08',n:'프로펠러 비둘기',g:0,t:'sky',dmg:9,rate:.8,sp:'aoe',r:40,aa:1,p:'fx_bubble',d:'블루베리 폭탄 · 비행 정상 피해'},
 {id:'u09',n:'냄비뚜껑 병아리',g:0,t:'mecha',dmg:7,rate:1,sp:'stun',ch:.12,p:'fx_star',d:'쨍! 가끔 기절'},
 {id:'u10',n:'우쿨렐레 개구리',g:0,t:'magic',dmg:6,rate:1,sp:'single',pas:'auraSpd',pv:.12,p:'fx_heart',d:'패시브: 붙어 있는 칸 공격속도 +12%'},
 // 희귀
 {id:'u11',n:'고추 닌자',g:1,t:'wild',dmg:18,rate:1.2,sp:'burn',p:'fx_fire',d:'화상 · 3초간 추가 피해'},
 {id:'u12',n:'옥수수 개틀링',g:1,t:'mecha',dmg:9,rate:3.5,sp:'single',p:'u_jbc0',d:'팝콘 초연사'},
 {id:'u13',n:'아보카도 방패곰',g:1,t:'fruit',dmg:30,rate:.8,sp:'push',p:'fx_puff',d:'방패 밀치기 · 뒤로 밀어냄'},
 {id:'u14',n:'민트초코 펭귄',g:1,t:'magic',dmg:20,rate:1,sp:'freeze',ch:.15,p:'u_ic2_drop',d:'얼음 결정 · 가끔 빙결'},
 {id:'u15',n:'수박바 곰돌이',g:1,t:'fruit',dmg:34,rate:.7,sp:'aoe',r:55,p:'f10',d:'내려찍기 · 범위 피해'},
 {id:'u16',n:'꿀단지 날다람쥐',g:1,t:'sky',dmg:16,rate:1,sp:'pool',aa:1,p:'u_st_drop',d:'꿀 웅덩이 · 밟으면 느려짐'},
 {id:'u17',n:'버블티 오리',g:1,t:'mecha',dmg:14,rate:1.8,sp:'pierce',p:'u_jbc0',d:'펄 연사 · 관통'},
 {id:'u18',n:'토스터 강아지',g:1,t:'mecha',dmg:28,rate:.9,sp:'pen',p:'f6',d:'불 식빵 · 방어 무시'},
 {id:'u19',n:'캔디케인 여우',g:1,t:'wild',dmg:16,rate:1.1,sp:'chain',n2:3,p:'fx_spark',d:'튕기는 사탕 · 3마리 연쇄'},
 {id:'u20',n:'클로버 아기양',g:1,t:'magic',dmg:14,rate:1,sp:'single',pas:'coinKill',pv:1,p:'fx_star',d:'패시브: 처치 코인 +1'},
 // 영웅
 {id:'u21',n:'바나나 쌍검 원숭이',g:2,t:'fruit',dmg:60,rate:1.3,sp:'aoe',r:46,p:'fx_spark',d:'초승달 참격 · 범위'},
 {id:'u22',n:'파인애플 록스타',g:2,t:'wild',dmg:55,rate:1,sp:'chain',n2:4,p:'fx_spark',d:'번개 음파 · 4마리 연쇄'},
 {id:'u23',n:'칠리 아기용',g:2,t:'wild',dmg:45,rate:1.2,sp:'burnAoe',r:50,p:'fx_fire',d:'불덩이 브레스 · 범위 화상'},
 {id:'u24',n:'사이보그 사마귀',g:2,t:'mecha',dmg:80,rate:.9,sp:'armorBreak',p:'fx_spark',d:'X자 베기 · 방어력 파괴'},
 {id:'u25',n:'선인장 건슬링거',g:2,t:'wild',dmg:30,rate:3,sp:'single',p:'fx_star',d:'가시 총알 난사'},
 {id:'u26',n:'장수풍뎅이 기사',g:2,t:'wild',dmg:110,rate:.7,sp:'pierce',push:30,p:'fx_puff',d:'뿔창 돌진 · 관통+밀치기'},
 {id:'u27',n:'도넛 바퀴 고릴라',g:2,t:'mecha',dmg:22,rate:4,sp:'multi',n2:2,p:'fx_star',d:'스프링클 난사'},
 {id:'u28',n:'연금술사 까마귀',g:2,t:'magic',dmg:50,rate:.9,sp:'poison',p:'fx_bubble',d:'독구름 · 지속 피해, 회복 막음'},
 {id:'u29',n:'드릴 두더지',g:2,t:'mecha',dmg:85,rate:.8,sp:'under',p:'fx_puff',d:'땅속 공격 · 숨은 적도 때림'},
 {id:'u30',n:'종이비행기 생쥐',g:2,t:'sky',dmg:60,rate:1.1,sp:'multi',n2:2,aa:1,air:1,p:'fx_fire',d:'크레용 미사일 · 비행 피해 2배'},
 // 전설 (스킬)
 {id:'u31',n:'장미 백조 검객',g:3,t:'magic',dmg:190,rate:1,sp:'aoe',r:50,sk:'storm',sm:6,p:'fx_heart',d:'스킬: 장미 꽃잎 폭풍 (넓은 범위 큰 피해)'},
 {id:'u32',n:'달빛 여우 무녀',g:3,t:'magic',dmg:230,rate:.9,sp:'single',sk:'beam',sm:15,p:'fx_star',d:'스킬: 달빛 광선 (가장 강한 적에게 초강력)'},
 {id:'u33',n:'단풍 쿵푸 판다',g:3,t:'wild',dmg:170,rate:1.1,sp:'pierce',sk:'wave',sm:5,p:'fx_fire',d:'스킬: 단풍 파도 (한 줄 전체 피해+밀어냄)'},
 {id:'u34',n:'번개구름 천사',g:3,t:'sky',dmg:150,rate:1.1,sp:'chain',n2:3,aa:1,sk:'thunder',sm:5,p:'fx_spark',d:'스킬: 낙뢰 10줄기'},
 {id:'u35',n:'인형뽑기 골렘',g:3,t:'mecha',dmg:160,rate:.9,sp:'single',sk:'claw',sm:4,p:'fx_star',d:'스킬: 선두 적 3마리를 집어 출발점으로'},
 {id:'u36',n:'오르골 토끼',g:3,t:'magic',dmg:120,rate:1,sp:'single',pas:'auraDmg',pv:.25,sk:'dome',sm:2,p:'fx_heart',d:'패시브: 붙은 칸 공격력 +25% · 스킬: 모든 적 2초 정지'},
 {id:'u37',n:'믹서기 탱크',g:3,t:'mecha',dmg:200,rate:.8,sp:'aoe',r:60,sk:'vortex',sm:4,p:'f8',d:'스킬: 과즙 소용돌이 (적을 한곳에 모아 갈아버림)'},
 {id:'u38',n:'오로라 북극여우',g:3,t:'magic',dmg:140,rate:1,sp:'aoe',r:45,pas:'reveal',sk:'aurora',sm:3,p:'fx_star',d:'패시브: 숨은 적 노출 · 스킬: 오로라 (전체 피해+느리게)'},
 {id:'u39',n:'모래시계 부엉이',g:3,t:'magic',dmg:150,rate:1,sp:'single',pas:'gSlow',pv:.08,sk:'stop',sm:3,p:'fx_star',d:'패시브: 모든 적 8% 느리게 · 스킬: 시간 정지 3초'},
 {id:'u51',n:'수정 꼬리여우',g:3,t:'magic',dmg:170,rate:1,sp:'aoe',r:45,sk:'crystal',sm:5,p:'fx_star',d:'스킬: 수정 회오리 (넓은 범위 피해+느리게)'},
 {id:'u52',n:'망고 앵무새',g:3,t:'sky',dmg:150,rate:1.2,sp:'single',aa:1,sk:'mango',sm:4,p:'f4',d:'스킬: 망고 소나기 12발 · 비행 정상 피해'},
 // 신화
 {id:'u40',n:'성기사 라이온',g:4,t:'fruit',dmg:600,rate:1,sp:'aoe',r:55,pas:'gDmg',pv:.1,sk:'cross',sm:8,p:'fx_star',d:'패시브: 모든 유닛 공격력 +10% · 스킬: 황금 십자 (전체 큰 피해)'},
 {id:'u41',n:'벚꽃 구미호',g:4,t:'magic',dmg:450,rate:1.2,sp:'single',sk:'orbs',sm:5,p:'fx_heart',d:'스킬: 영혼 구슬 9발 유도 발사'},
 {id:'u42',n:'번개 해태',g:4,t:'wild',dmg:520,rate:1,sp:'chain',n2:4,pas:'bossDmg',pv:.3,sk:'roar',sm:4,p:'fx_spark',d:'패시브: 보스 피해 +30% · 스킬: 천둥 포효 (전체 기절+피해)'},
 {id:'u43',n:'흑요석 아기용',g:4,t:'magic',dmg:700,rate:.8,sp:'pierce',pas:'gem',sk:'breath',sm:14,p:'fx_star',d:'패시브: 보스 처치 시 보석 +1 · 스킬: 수정 브레스 (한 줄 초강력)'},
 {id:'u44',n:'불사조 아기새',g:4,t:'sky',dmg:480,rate:1.1,sp:'burnAoe',r:55,aa:1,sk:'tornado',sm:6,p:'fx_fire',d:'스킬: 불꽃 회오리 (넓은 범위+화상)'},
 {id:'u45',n:'해적 크라켄',g:4,t:'wild',dmg:550,rate:1,sp:'aoe',r:65,sk:'tentacle',sm:8,p:'fx_bubble',d:'스킬: 촉수 4연타 (적이 많은 곳 강타)'},
 // 초월
 {id:'u46',n:'은하수 고래 샤먼',g:5,t:'sky',dmg:1500,rate:1,sp:'aoe',r:70,aa:1,pas:'mergeMana',sk:'meteor',sm:6,p:'fx_star',d:'패시브: 간식 합칠 때 모든 스킬 충전 · 스킬: 유성우 20발'},
 {id:'u47',n:'과수원 거신',g:5,t:'wild',dmg:2200,rate:.7,sp:'aoe',r:80,pas:'bossStun',sk:'quake',sm:10,p:'fx_puff',d:'패시브: 보스 등장 시 3초 기절 · 스킬: 대지진 (전체 피해+기절)'},
 {id:'u48',n:'찻주전자 지니',g:5,t:'magic',dmg:1300,rate:1,sp:'single',pas:'discount',pv:.25,sk:'wish',sm:8,p:'fx_heart',d:'패시브: 소환 비용 -25% · 스킬: 소원 (코인·전체 피해·빙결 중 랜덤)'},
 // 히든
 {id:'u49',n:'디스코 오렌지',g:6,t:'magic',dmg:1200,rate:1.5,sp:'chain',n2:5,pas:'gSpd',pv:.15,sk:'disco',sm:5,p:'f3',d:'패시브: 모든 유닛 공격속도 +15% · 스킬: 디스코 타임 (적이 거꾸로 걸음)'},
 {id:'u50',n:'티백 잠수부',g:6,t:'fruit',dmg:1400,rate:1,sp:'aoe',r:70,pas:'coinKill',pv:3,sk:'flood',sm:7,p:'u_st_drop',d:'패시브: 처치 코인 +3 · 스킬: 홍차 해일 (전체 피해+느리게)'}
];
const U={};UD.forEach(u=>{u.rng=u.rng||[175,185,205,225,250,270,270][u.g];U[u.id]=u});
// 조합: 신화는 전설2+영웅/희귀, 초월은 신화2+전설, 히든은 도감에 ??? (재료만 모이면 발견)
const RECIPES=[
 {k:'u40',need:['u31','u33','u26'],c:300},{k:'u41',need:['u32','u38','u19'],c:300},{k:'u42',need:['u34','u22','u36'],c:300},
 {k:'u43',need:['u35','u39','u23'],c:300},{k:'u44',need:['u31','u23','u11'],c:300},{k:'u45',need:['u37','u29','u30'],c:300},
 {k:'u46',need:['u42','u45','u38'],c:1200},{k:'u47',need:['u40','u43','u13'],c:1200},{k:'u48',need:['u41','u44','u39'],c:1200},
 {k:'u49',need:['u02','u09','u10','u22'],c:500,hid:1},{k:'u50',need:['u06','u18','u17'],c:500,hid:1}
];
const MERGE_OK=[1,1,.5,0,0,0,0]; // 등급별 합성 성공률(영웅→전설 50%)
const SUMMON_P=[70,25,4.5,.48,.02]; // 일반/희귀/영웅/전설/신화(%)
const DECK_SLOTS=[3,3,2,2]; // 덱: 일반3 희귀3 영웅2 전설2
const START_UNLOCK=['u01','u02','u03','u04','u05','u06','u07','u08','u09','u10','u11','u12','u13','u14','u15','u17','u21','u22','u23','u26','u31','u33'];
const UNLOCK_COST=[[0,0],[300,0],[900,0],[0,25],[0,60],[0,150],[0,0]]; // [진주,보석]

// 몬스터 특성: fly 비행(비행 유닛 아니면 60% 피해) dig 땅속(주기적 무적) regen 회복 armor 방어 split 분열 rage 분노 hop 점프 fog 주변 보호
const MT={
 cat:{n:'꼬물이',hp:1,spd:40,sz:38,u:1,d:'평범한 애벌레'},
 bean:{n:'콩알이',hp:.4,spd:50,sz:28,cnt:3,u:3,d:'셋이 떼로 몰려옴'},
 ant:{n:'달콤개미',hp:.55,spd:56,sz:30,cnt:2,u:5,d:'둘씩 짝지어 옴'},
 mouse:{n:'찍찍이',hp:.7,spd:74,sz:36,u:7,d:'아주 빠름'},
 hop:{n:'폴짝이',hp:.9,spd:36,sz:38,hop:1,u:9,d:'가끔 크게 점프'},
 beetle:{n:'데굴풍뎅이',hp:1.5,spd:34,sz:40,armor:.2,u:11,d:'단단한 등껍질 · 방어 20%'},
 crow:{n:'파랑새',hp:.9,spd:62,sz:38,fly:1,u:13,d:'비행 · 하늘 유닛에 약함'},
 snake:{n:'용수철뱀',hp:1,spd:44,sz:38,hop:1,u:15,d:'통통 튀며 점프'},
 mole:{n:'땅땅이',hp:1.2,spd:40,sz:38,dig:1,u:18,d:'땅속에 숨으면 무적 · 드릴·오로라에 약함'},
 mosq:{n:'주스모기',hp:.6,spd:70,sz:34,fly:1,u:20,d:'빠른 비행'},
 snail:{n:'달님달팽이',hp:1.6,spd:26,sz:40,regen:1,u:22,d:'체력 회복 · 독에 약함'},
 hedge:{n:'뾰족고슴',hp:1.3,spd:42,sz:38,armor:.3,u:25,d:'방어 30% · 방어 파괴에 약함'},
 earwig:{n:'빨래집게벌레',hp:1.3,spd:50,sz:38,armor:.15,u:28,d:'빠르고 단단함'},
 bee:{n:'꿀봉이',hp:1,spd:58,sz:36,fly:1,u:30,d:'비행'},
 cham:{n:'레몬카멜레온',hp:1.2,spd:44,sz:38,stealth:1,u:33,d:'가끔 투명해짐 · 오로라에 약함'},
 imp:{n:'파배비',hp:1.5,spd:44,sz:38,rage:1,u:36,d:'체력 반 이하면 빨라짐'},
 raccoon:{n:'나뭇잎라쿤',hp:1.2,spd:66,sz:40,thief:1,u:40,d:'빠름 · 잡으면 코인 5배'},
 stink:{n:'뿡뿡노린재',hp:1.4,spd:40,sz:38,fog:1,u:43,d:'방귀 구름 · 주변 몬스터 피해 30% 감소'},
 spider:{n:'통통거미',hp:1.2,spd:46,sz:38,split:1,u:46,d:'쓰러지면 둘로 갈라짐'},
 turtle:{n:'멜론거북',hp:2.2,spd:28,sz:42,armor:.25,shell:1,u:50,d:'가끔 껍질 속에 숨어 무적'},
 rabbit:{n:'심술산토끼',hp:1.1,spd:72,sz:38,hop:1,u:55,d:'빠르게 깡충'},
 bat:{n:'박쥐돌이',hp:1,spd:70,sz:38,fly:1,u:60,d:'빠른 비행'},
 moth:{n:'솜사탕나방',hp:1.3,spd:48,sz:40,fly:1,regen:1,u:65,d:'비행 · 체력 회복'},
 goat:{n:'우적염소',hp:2.4,spd:36,sz:42,armor:.2,u:70,d:'튼튼함'},
 sheep:{n:'핑키양',hp:1.8,spd:38,sz:42,healer:1,u:75,d:'주변 몬스터 회복'},
 toucan:{n:'큰부리새',hp:2,spd:50,sz:42,fly:1,u:80,d:'튼튼한 비행'},
 monkey:{n:'망고원숭이',hp:1.4,spd:64,sz:40,dodge:.2,u:90,d:'공격 20% 회피'},
 boar:{n:'꿀꿀이',hp:2.8,spd:32,sz:44,armor:.3,u:100,d:'아주 튼튼함'},
 cupcake:{n:'컵케이크몬',hp:1.6,spd:42,sz:42,armor:.15,regen:1,u:85,d:'크림 방패 · 방어+회복'},
 sdragon:{n:'딸기 아기용',hp:2.2,spd:54,sz:44,fly:1,rage:1,u:120,d:'비행 · 화나면 빨라짐'},
 cloud:{n:'뭉게구름',hp:2,spd:38,sz:46,fly:1,fog:1,u:110,d:'비행 · 주변 몬스터 피해 감소'},
 wmole:{n:'수박두더지',hp:1.5,spd:42,sz:40,dig:1,u:125,d:'땅속 무적 · 드릴·오로라에 약함'},
 jelly:{n:'물방울해파리',hp:1.1,spd:46,sz:40,fly:1,u:130,d:'둥둥 비행'},
 cheese:{n:'치즈쥐',hp:.8,spd:82,sz:38,u:135,d:'엄청 빠름'},
 rbfly:{n:'리본나비',hp:1,spd:60,sz:40,fly:1,u:140,d:'비행'},
 choco:{n:'초코고슴도치',hp:1.7,spd:40,sz:40,armor:.35,u:150,d:'방어 35%'},
 icecream:{n:'아이스크림슬라임',hp:1.4,spd:40,sz:40,split:1,regen:1,u:160,d:'회복 · 쓰러지면 갈라짐'},
 chest:{n:'밤토끼',hp:1,spd:76,sz:40,hop:1,u:170,d:'빠르게 깡충'},
 kowl:{n:'키위부엉이',hp:1.3,spd:52,sz:40,fly:1,u:180,d:'비행'},
 ccrab:{n:'코코넛게',hp:2.2,spd:34,sz:42,armor:.35,u:190,d:'단단한 껍질'},
 lduck:{n:'레몬오리',hp:1,spd:70,sz:38,u:200,d:'빠름'},
 hbear:{n:'꿀단지곰',hp:2,spd:44,sz:42,thief:1,u:210,d:'잡으면 코인 5배'},
 corn:{n:'옥수수메뚜기',hp:1.2,spd:44,sz:40,hop:1,u:220,d:'점프'},
 tmush:{n:'토마토버섯',hp:1.6,spd:38,sz:40,fog:1,u:230,d:'포자 구름 · 주변 피해 감소'},
 mbee:{n:'민트벌',hp:1.1,spd:64,sz:38,fly:1,u:240,d:'빠른 비행'},
 pboar:{n:'감자멧돼지',hp:2.6,spd:34,sz:44,armor:.3,u:250,d:'튼튼함'},
 rsnail:{n:'레인보우달팽이',hp:2,spd:28,sz:42,regen:1,u:260,d:'빠른 회복 · 독에 약함'},
 pfox:{n:'복숭아여우',hp:1.2,spd:62,sz:40,stealth:1,u:270,d:'투명해짐'},
 bfairy:{n:'블루베리요정',hp:1.2,spd:56,sz:38,fly:1,healer:1,u:280,d:'비행 · 주변 회복'},
 cpanda:{n:'체리판다',hp:2,spd:42,sz:42,rage:1,u:290,d:'화나면 빨라짐'},
 broc:{n:'브로콜리피그',hp:2.2,spd:36,sz:42,healer:1,u:300,d:'주변 회복'},
 moct:{n:'쫀득문어',hp:1.6,spd:42,sz:40,split:1,u:315,d:'쓰러지면 갈라짐'},
 mlizard:{n:'망고도마뱀',hp:1.4,spd:58,sz:40,stealth:1,u:330,d:'투명해짐'},
 llama:{n:'카라멜라마',hp:2,spd:48,sz:42,hop:1,u:345,d:'점프'},
 csheep:{n:'구름양',hp:2.2,spd:38,sz:42,healer:1,fog:1,u:360,d:'회복 · 보호 구름'},
 grape:{n:'포도유령',hp:1.5,spd:50,sz:40,fly:1,stealth:1,u:375,d:'비행 · 투명'},
 fturtle:{n:'꽃거북',hp:2.8,spd:28,sz:44,armor:.3,shell:1,u:390,d:'껍질 무적 · 방어'},
 cat2:{n:'솜뭉치고양이',hp:1.4,spd:66,sz:40,dodge:.2,u:405,d:'20% 회피'},
 meloct:{n:'메론문어',hp:2,spd:40,sz:42,split:1,regen:1,u:420,d:'회복 · 갈라짐'},
 aworm:{n:'사과벌레',hp:1.6,spd:46,sz:40,dig:1,u:435,d:'사과 속에 숨음'},
 hpony:{n:'하트망아지',hp:1.5,spd:74,sz:42,u:450,d:'아주 빠름'},
 swhale:{n:'별고래',hp:2.4,spd:40,sz:46,fly:1,u:465,d:'튼튼한 비행'},
 ipeng:{n:'얼음펭귄',hp:2,spd:46,sz:42,armor:.25,u:480,d:'얼음 갑옷'},
 tmonkey:{n:'감귤몽키',hp:1.6,spd:64,sz:42,dodge:.25,u:495,d:'25% 회피'},
 unicorn:{n:'솜사탕유니콘',hp:2,spd:62,sz:44,hop:1,u:510,d:'점프'},
 cbeaver:{n:'초코비버',hp:2.4,spd:40,sz:42,armor:.25,thief:1,u:525,d:'단단함 · 코인 5배'},
 kiwibird:{n:'키위키리',hp:1.6,spd:58,sz:40,fly:1,u:540,d:'비행'},
 pcat:{n:'호박고양이',hp:2.2,spd:48,sz:42,rage:1,u:555,d:'화나면 빨라짐'},
 ladybug:{n:'무당벌레',hp:2.4,spd:44,sz:42,armor:.3,fly:1,u:570,d:'단단한 비행'},
 mbear:{n:'마시멜로곰',hp:3,spd:34,sz:46,regen:1,u:585,d:'아주 튼튼 · 회복'},
 axolotl:{n:'분홍아홀로틀',hp:2,spd:46,sz:42,regen:1,split:1,u:600,d:'회복 · 갈라짐'},
 sdrg2:{n:'딸기드래곤',hp:2.6,spd:50,sz:46,fly:1,rage:1,u:620,d:'비행 · 분노'},
 ginkgo:{n:'은행나무요정',hp:1.8,spd:56,sz:40,fly:1,healer:1,u:640,d:'비행 · 회복'},
 pbear:{n:'북극곰',hp:3.4,spd:34,sz:48,armor:.35,u:660,d:'아주 단단함'},
 cryhedge:{n:'수정고슴도치',hp:2.6,spd:40,sz:42,armor:.45,u:680,d:'방어 45%'},
 mfox:{n:'단풍여우',hp:1.8,spd:70,sz:42,stealth:1,u:700,d:'빠름 · 투명'},
 wshark:{n:'수박상어',hp:3,spd:50,sz:46,rage:1,u:720,d:'화나면 빨라짐'},
 cfairy:{n:'밤요정',hp:2,spd:58,sz:40,fly:1,fog:1,u:745,d:'비행 · 보호'},
 mossbot:{n:'이끼로봇거북',hp:4,spd:28,sz:48,armor:.4,shell:1,u:770,d:'껍질 무적 · 방어 40%'},
 flame:{n:'불꽃정령',hp:2.6,spd:56,sz:44,rage:1,regen:1,u:800,d:'분노 · 회복'},
 bdrag:{n:'블루드래곤',hp:3.2,spd:52,sz:48,fly:1,armor:.2,u:840,d:'단단한 비행'},
 rbird:{n:'무지개새',hp:2.4,spd:68,sz:42,fly:1,dodge:.2,u:880,d:'빠른 비행 · 회피'},
 moon:{n:'달빛정령',hp:3,spd:50,sz:44,fly:1,stealth:1,healer:1,u:930,d:'비행 · 투명 · 회복'},
};
const MAPS=[
 {n:'딸기 언덕',bg:['#ffd6e4','#ff9ebd'],road:'#ffe2b8',in:'#fff4f8',boss:{n:'딸기 아기용 대왕',img:'sdragon',sk:'dash'}},
 {n:'사과 과수원',bg:['#d8f5c8','#8fd68a'],road:'#f3dcae',in:'#f4fff0',boss:{n:'꿀꿀이 장군',img:'boar',sk:'dash'}},
 {n:'포도 덩굴길',bg:['#e6d8ff','#b49cf0'],road:'#f0dcc0',in:'#faf6ff',boss:{n:'포도유령 여왕',img:'grape',sk:'web'}},
 {n:'바나나 정글',bg:['#fff1b8','#c9e27a'],road:'#e9d39a',in:'#fffbe8',boss:{n:'감귤몽키 두목',img:'tmonkey',sk:'stun'}},
 {n:'수박 해변',bg:['#bdf0ff','#5cc4ec'],road:'#f7e2ae',in:'#e9fbff',boss:{n:'수박상어 장군',img:'wshark',sk:'dash'}},
 {n:'파인애플 화산섬',bg:['#ffe0c2','#ff9f6b'],road:'#e8c39a',in:'#fff6ee',boss:{n:'불꽃정령 대마왕',img:'flame',sk:'stun'}},
 {n:'블루베리 늪',bg:['#cfe0ff','#7f9ce8'],road:'#d8c8a8',in:'#f2f6ff',boss:{n:'블루베리요정 여왕',img:'bfairy',sk:'web'}},
 {n:'레몬 사막',bg:['#fff5c2','#ffd75e'],road:'#f0d090',in:'#fffdf0',boss:{n:'레몬오리 선장',img:'lduck',sk:'dash'}},
 {n:'눈꽃 체리 설산',bg:['#eaf6ff','#b8dcf5'],road:'#e8eef5',in:'#ffffff',boss:{n:'북극곰 대장',img:'pbear',sk:'shell'}},
 {n:'별빛 과일 궁전',bg:['#e2d4ff','#8a78d8'],road:'#f3e2b5',in:'#f8f4ff',boss:{n:'달빛정령 황제',img:'moon',sk:'stun'}}
];
const DECO=[
 {id:'d1',n:'산호',img:'d_sd_coral1',c:40,b:'coin',v:.03,d:'처치 코인 +3%'},
 {id:'d2',n:'해초',img:'d_sd_kelp',c:40,b:'fruit',v:.05,d:'간식 코인 +5%'},
 {id:'d3',n:'불가사리',img:'d_sea_starfish',c:60,b:'crit',v:.02,d:'치명타 확률 +2%'},
 {id:'d4',n:'조개',img:'d_sd_shell',c:60,b:'pearl',v:.05,d:'진주 보상 +5%'},
 {id:'d5',n:'암초',img:'d_sd_reef',c:90,b:'dmg',v:.03,d:'모든 공격력 +3%'},
 {id:'d6',n:'조약돌',img:'d_sd_rock2',c:90,b:'start',v:30,d:'시작 코인 +30'},
 {id:'d7',n:'바다풀밭',img:'d_sd_grass',c:120,b:'spd',v:.03,d:'공격속도 +3%'},
 {id:'d8',n:'햇님',img:'u_ws3',c:200,b:'mana',v:.1,d:'스킬 충전 +10%'},
 {id:'d9',n:'선물상자',img:'u_rw_gift',c:250,b:'discount',v:.05,d:'소환 비용 -5%'},
 {id:'d10',n:'트로피',img:'u_utrophy',c:400,b:'boss',v:.1,d:'보스 피해 +10%'}
];
const QUESTS=[
 {id:'q1',n:'한 판 하기',k:'runs',goal:1,r:{pearl:60}},
 {id:'q2',n:'라운드 20 도달',k:'round',goal:20,r:{pearl:100}},
 {id:'q3',n:'간식 50번 합치기',k:'merges',goal:50,r:{shell:30}},
 {id:'q4',n:'유닛 30번 소환',k:'summons',goal:30,r:{pearl:80}},
 {id:'q5',n:'보스 2마리 처치',k:'bosses',goal:2,r:{gem:3}},
 {id:'q6',n:'미니게임 1번',k:'minis',goal:1,r:{shell:20}}
];
const ACH=[{r:30,gem:5},{r:50,gem:10},{r:100,gem:20},{r:200,gem:30},{r:300,gem:40},{r:500,gem:60},{r:700,gem:80},{r:1000,gem:200}];
const FD=[{n:'딸기',r:12},{n:'키위',r:15},{n:'레몬',r:19},{n:'귤',r:23},{n:'토마토',r:27},{n:'사과',r:32},{n:'식빵',r:37},{n:'햄버거',r:43},{n:'피자',r:49},{n:'케이크',r:55},{n:'생일케이크',r:62}];
const FCOIN=[0,1,2,3,5,7,10,14,20,28,40];
const BOSSHIT=[0,.006,.009,.013,.018,.025,.034,.046,.062,.082,.11];

/* 보스 38종 (B 시트) — 맵마다 4~5종이 돌아가며 나오고 100라운드째는 맵 대왕 */
const BOSS={
 b11:{n:'메가 꽃괴물',sk:'web'},b39:{n:'거대 슬라임',sk:'shell'},b13:{n:'가시 덩굴괴물',sk:'web'},b19:{n:'빅 와이번',sk:'dive'},
 b07:{n:'암석 골렘',sk:'shell'},b10:{n:'고대 로봇',sk:'stun'},b22:{n:'거대 게왕',sk:'shell'},b01:{n:'화염 드래곤',sk:'dash'},
 b33:{n:'유령 군주',sk:'dive'},b34:{n:'저주받은 기사',sk:'dash'},b43:{n:'암흑 마녀',sk:'web'},
 b29:{n:'야마왕',sk:'dash'},b30:{n:'천둥 코끼리',sk:'stun'},b44:{n:'정령의 여왕',sk:'shell'},b03:{n:'번개 드래곤',sk:'stun'},
 b23:{n:'심해 앵글러',sk:'dive'},b18:{n:'메카 상어',sk:'dash'},b47:{n:'바다의 여제',sk:'web'},b06:{n:'바다의 해룡',sk:'dash'},
 b09:{n:'화산 골렘',sk:'shell'},b42:{n:'불의 여왕',sk:'stun'},b24:{n:'용암 거미왕',sk:'web'},b48:{n:'태양의 거신',sk:'stun'},
 b31:{n:'외계 지배자',sk:'web'},b32:{n:'거대 타이탄',sk:'shell'},b45:{n:'폭풍의 신',sk:'stun'},b46:{n:'바람의 신수',sk:'dash'},
 b14:{n:'사막 모래왕',sk:'dive'},b15:{n:'미라 군주',sk:'web'},b38:{n:'시계탑 거인',sk:'stun'},b40:{n:'무지개 용왕',sk:'dash'},
 b08:{n:'얼음 골렘',sk:'shell'},b20:{n:'하늘의 거인',sk:'stun'},b37:{n:'별의 수호자',sk:'shell'},b02:{n:'빙결 드래곤',sk:'stun'},
 b36:{n:'달의 여왕',sk:'stun'},b49:{n:'달의 거신',sk:'dive'},b50:{n:'혼돈의 군주',sk:'dash'}};
const BOSS_MAP=[['b11','b39','b13','b19'],['b07','b10','b22','b01'],['b33','b34','b43'],['b29','b30','b44','b03'],['b23','b18','b47','b06'],
 ['b09','b42','b24','b48'],['b31','b32','b45','b46'],['b14','b15','b38','b40'],['b08','b20','b37','b02'],['b36','b49','b50']];
for(const k in BOSS)BOSS[k].img=k;
MAPS.forEach((m,i)=>{const p=BOSS_MAP[i];m.boss=BOSS[p[p.length-1]];m.pool=p.slice(0,-1).map(k=>BOSS[k])});
