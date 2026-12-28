// Volume three: who stands in the way, chapter by chapter. Every name is from the book; nobody is "a demon soldier".
// Data only (not imported yet). `art` is the unit sheet in tools/gongchaek-art/west when one exists.
export type Rank="small"|"middle"|"large"|"boss"
export type Foe={chapter:number,rank:Rank,name:string,art?:string,note?:string}
const row=(chapter:number,rank:Rank,list:string):Foe[]=>list.split(", ").map(t=>{const [name,art,note]=t.split("/");return {chapter,rank,name,art:art||undefined,note:note||undefined}})
export const foes:Foe[]=[
 ...row(1,"small","새우 병사/shrimp, 게 장수/crab, 구혼사자/soulreaper, 천병/soldier"),
 ...row(1,"middle","순해야차/yaksha, 혼세마왕/hunshi, 구요성/starlord, 왕령관/wangguard/금채찍"),
 ...row(1,"large","거령신/giant/도끼, 사대천왕/heavenking, 나타/nezha/세 머리 여섯 팔"),
 ...row(1,"boss","이랑진군/erlang/매산 여섯 형제와 효천견, 여래/rulai/이길 수 없는 판"),
 ...row(2,"small","육적/bandit/눈·귀·코·혀·뜻·몸의 이름을 가진 여섯 도적, 관음원의 중/templemonk"),
 ...row(2,"middle","인장군/tiger/범, 웅산군/bear/곰, 특처사/bull/들소, 능허자/wolfpriest/이리 도사, 백의수사/snakescholar/흰 뱀"),
 ...row(2,"large","백룡/whitedragon/응수간"),
 ...row(2,"boss","흑웅정/blackbear"),
 ...row(3,"small","황풍령 졸개/weaselmob, 유사하 물귀신/rivermob"),
 ...row(3,"middle","호선봉/tigervan/범, 청풍/qingfeng, 명월/mingyue"),
 ...row(3,"large","저팔계/zhubajie/싸운 뒤 길동무, 사오정/shawujing/해골 아홉 목걸이"),
 ...row(3,"boss","황풍괴/weasel/삼매신풍, 진원대선/zhenyuan/소매 속 건곤"),
 ...row(4,"small","연화동 졸개/lotusmob"),
 ...row(4,"middle","정세귀/jingxigui, 영리충/lingli, 파산호/bashanhu, 의해룡/yihailong, 호아칠/huaqi"),
 ...row(4,"large","백골부인/bone/세 탈, 압룡동 구미호/ninetail"),
 ...row(4,"boss","황포괴/wolf/규목랑, 금각/gold, 은각/silver, 청모사자/lion/오계국"),
 ...row(5,"small","화운동 졸개/firemob, 통천하 물고기 병사/fishmob"),
 ...row(5,"middle","운리무/yunliwu, 무리운/wuliyun, 급여화/jiruhuo, 쾌여풍/kuairufeng, 흥홍흔/xinghongxin, 흔홍흥/xinhongxing, 쏘가리 할멈/mandarinfish"),
 ...row(5,"large","타룡/tuolong/흑수하, 호력대선/tigerpriest, 녹력대선/deerpriest, 양력대선/goatpriest"),
 ...row(5,"boss","홍해아/redboy, 영감대왕/goldfish/금붕어, 독각시대왕/unicornox/금강탁"),
 ...row(6,"small","여인국 군사/womansoldier/벨 수 없다, 화염산 불졸개/flamemob"),
 ...row(6,"middle","여의진선/ruyi, 옥면공주/jademien/여우"),
 ...row(6,"large","전갈 요괴/scorpion/도마독, 나찰녀/fanlady/파초선"),
 ...row(6,"boss","육이미후/sixear/가짜 오공, 우마왕/bullking/흰 소"),
 ...row(7,"small","분파아패/catfishmob/메기, 패파아분/snakeheadmob/가물치, 유래유거/bellmob, 거미 새끼/spiderling"),
 ...row(7,"middle","십팔공/shibagong, 고직공/guzhigong, 능공자/lingkongzi, 불운수/fuyunsou, 행선/xingxian, 일곱 거미/sevenspider"),
 ...row(7,"large","구두충/ninehead, 붉은 구렁이/redpython/희시동"),
 ...row(7,"boss","황미대왕/yellowbrow/자루와 바라, 새태세/goldmane/방울 셋, 다목괴/centipede/천 개의 눈"),
 ...row(8,"small","소찬풍/patrol, 은무산 졸개/mistmob"),
 ...row(8,"middle","비구국 국장/whitedeer/흰 사슴, 여우 왕비/foxqueen, 지용부인/diyong/무저동 쥐"),
 ...row(8,"large","황아백상/elephant/코로 감는다, 남산대왕/nanshan/표범"),
 ...row(8,"boss","청모사자/lion, 대붕/peng"),
 ...row(9,"small","구원외를 턴 강도/robber, 등유 도둑 졸개/oilmob"),
 ...row(9,"middle","황사정/yellowlion, 여섯 사자/sixlions, 옥토끼/jaderabbit/절굿공이"),
 ...row(9,"large","벽한대왕/bihan, 벽서대왕/bishu, 벽진대왕/bichen"),
 ...row(9,"boss","구령원성/ninelion/머리 아홉 사자")
]
// What a foe does that a reader of the book will recognise. One line each; the battle rules come when the pictures do.
export const habits:Record<string,string>={
 "정세귀":"진짜 호리병을 '하늘을 담는 호리병'과 바꿔 준다. 이 판은 싸우지 않고 속여서 보물을 빼낸다.",
 "소찬풍":"패를 차고 산을 돈다. 패를 뺏으면 무명이 소찬풍 차림으로 숨어든다.",
 "유래유거":"싸움 편지를 든 심부름꾼. 잡으면 다음 판 적의 수가 줄어든다.",
 "분파아패":"패파아분과 늘 같이 나오고, 하나가 잡히면 하나가 다 분다.",
 "운리무":"여섯 건장이 수레 다섯을 오행 자리에 놓는다. 수레 순서가 삼매진화의 차례다.",
 "백골부인":"같은 판을 세 번 한다. 세 번째에야 뼈가 남는다.",
 "여인국 군사":"적이 아니다. 벨 수 없는 사람들 사이를 지나간다.",
 "은각":"이름을 불러 대답하면 병에 갇힌다. 이름 없는 무명에게는 병이 조용하다.",
 "육이미후":"책에 적힌 다섯만 베꼈다. 무명을 보지 못한다."
}
// Half the great demons have a master in heaven who comes to fetch them once they are beaten.
export const masters:Record<string,string>={"금각":"태상노군","은각":"태상노군","독각시대왕":"태상노군","청모사자":"문수보살","황아백상":"보현보살","대붕":"여래","영감대왕":"관음","새태세":"관음","황미대왕":"미륵","황포괴":"하늘의 별자리","비구국 국장":"남극 수성","옥토끼":"태음성군","구령원성":"태을구고천존","타룡":"서해 용왕","지용부인":"탁탑 이천왕"}
