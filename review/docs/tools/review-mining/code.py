import json, re, collections, csv, random, sys
d=json.load(open('/tmp/rv/raw.json'))
C = {
# negatives
"N_P2W":("과금 격차/페이투윈", r"pay ?2 ?win|pay[- ]to[- ]win|p2w|\bwhales?\b|현질|과금(유도|러|충| 안하면| 없이는| 필수|겜|게임|차이|격차|압박)|돈 ?(안 ?쓰면|써야|을 ?써야|없으면)|지갑|무과금(은|으로는)? ?(불가|힘들|못|안됨|답이 없)|spend(ing)? money to|have to (pay|spend)|must pay|paywall"),
"N_PRICE":("가격 과다", r"expensive|overpric|too much money|\$\d{2,}|비싸|가격이|가격 ?너무|창렬|패키지 ?가격"),
"N_GACHA":("확률·뽑기 불만", r"gacha|drop rates?|\bodds\b|\brates\b|pull rate|pity|확률|뽑기|가챠|천장|소환 ?확률|픽업"),
"N_RNG":("운 의존 과다", r"\brng\b|too random|all luck|based on luck|pure luck|운빨|운 ?요소|운이 ?너무|운으로|운에 ?(의존|따라)|운만|랜덤(이|성)? ?(너무|심)"),
"N_MATCH":("매칭 불공정", r"matchmak|match ?making|matched (with|against)|opponents? (are|with) (much )?(higher|stronger)|매칭|매치메이킹"),
"N_BALANCE":("밸런스·메타 불만", r"balanc|nerf|overpowered|\bop\b|broken (card|unit|character|hero)|\bmeta\b|밸런스|밸패|너프|사기캐|사기 ?유닛|op캐|메타"),
"N_ADS":("광고 과다·강제", r"\bads?\b|advert|commercial|광고"),
"N_BUG":("버그·크래시·튕김", r"\bbugs?\b|bugg|crash|glitch|freez|won'?t (open|load)|doesn'?t (open|load)|black screen|버그|튕|오류|에러|멈춤|멈춰|실행이? ?안|접속이? ?안"),
"N_NET":("렉·서버·연결", r"\blag|disconnect|connection|server|ping|desync|렉|랙|끊[겨김기]|서버|핑(이|이 ?높|튀)|연결"),
"N_GRIND":("성장 정체·노가다", r"grind|progress(ion)? (is )?(too )?slow|slow progress|stuck at|hard to progress|노가다|성장 ?(이 )?(막|느|정체|불가)|막혀|벽이|정체(?!성)"),
"N_DIFF":("난이도 급등·불공정", r"too hard|too difficult|impossible|difficulty|unbeatable|unfair (boss|level)|난이도|너무 어려|불가능|못 ?깨|클리어가 ?안"),
"N_REWARD":("보상 박함", r"(rewards?|loot) (are|is) (too )?(low|bad|stingy|trash|garbage|terrible)|stingy|bad rewards|low rewards|보상(이)? ?(너무)? ?(짜|적|구리|별로|없|박)|짜다|창렬"),
"N_ACCOUNT":("계정·고객지원 문제", r"account|support|banned|\bban\b|refund|customer service|계정|고객센터|문의|정지|환불|복구|데이터 ?(날|삭제|초기화)"),
"N_CHEAT":("핵·어뷰징", r"hack|cheat|bots?\b|핵(?!잼|꿀|심)|매크로|(?<!로)봇"),
"N_REPEAT":("반복·콘텐츠 부족", r"boring|repetitive|repetitve|same thing|nothing to do|gets old|no content|lack of content|지루|노잼|재미(가)? ?없|할 ?게 ?없|콘텐츠 ?(부족|없)|컨텐츠 ?(부족|없)|반복"),
"N_UPDWORSE":("업데이트 후 악화", r"(since|after) the (last |latest |new )?update|used to (be|love)|ruined|업데이트 ?(후|이후|하고|되고)|패치 ?(후|이후)|예전(이|엔|에는)|망했|망겜|변질"),
"N_ENERGY":("스태미나·대기시간", r"energy|stamina|timer|wait(ing)? (time|for)|에너지|행동력|스태미나|기다려야|대기 ?시간|입장권|티켓 ?(부족|없)"),
"N_UI":("UI·조작 불편", r"\bui\b|interface|menu|clunky|controls?\b|navigation|불편|인터페이스|\bui\b|조작|버튼|가독성|눈이 ?아"),
"N_SPEED":("속도·배속 문제", r"too slow|speed ?up|2x speed|double speed|fast forward|배속|느려|너무 ?느|속도"),
"N_FAKEAD":("광고와 다른 게임", r"fake ads?|misleading|nothing like the ads?|false advertis|광고(랑|와|하고) ?(다|달라|전혀)|사기 ?광고|허위 ?광고"),
"N_GREED":("개발사 탐욕·소통 부재", r"greed|cash ?grab|money ?grab|don'?t (care|listen)|devs? (don'?t|never)|돈독|돈에 ?미|운영(이|진|자)? ?(최악|쓰레기|개판|안|못)|소통(이)? ?(안|없)|양심"),
"N_TEAMMATE":("협동 상대 이탈·트롤", r"leaver|afk (team|player|partner)|teammates?|partner (left|leave|quit)|탈주|트롤|팀원|파트너가|나가버|중간에 ?나가"),
"N_DEVICE":("발열·배터리·용량", r"battery|overheat|storage|\bgb\b|발열|배터리|용량|폰이 ?뜨"),
"N_CHILDISH":("유치함", r"childish|kiddy|for kids|baby game|유치"),
"N_POWERCREEP":("파워인플레·신캐 강요", r"power ?creep|new (characters?|units?|heroes?) (are|is) (always )?(op|stronger)|인플레|신캐 ?(강요|사기)|파워 ?인플"),
# positives
"P_FUN":("재미·중독성", r"\bfun\b|addict|enjoy|love (this|it|the game)|great game|amazing|재밌|재미있|재미 ?있|재밋|꿀잼|중독|존잼|핵잼|즐겁"),
"P_F2P":("무과금 친화", r"free to play friendly|f2p (friendly|player can|is)|without (paying|spending)|don'?t (need|have) to (pay|spend)|no need to (pay|spend)|not pay ?to ?win|isn'?t pay ?to ?win|not p2w|무과금(으로도|도|으로| 가능|도 ?할만|도 ?충분|친화)|무소과금|과금 ?(안 ?해도|없이도|유도 ?(없|적))|착한 ?과금"),
"P_STRAT":("전략·덱·조합", r"strateg|tactic|deck ?build|synerg|전략|덱 ?(짜|구성)|조합(이|을|하는)? ?(재|다양|짜)|머리 ?(써|쓰)|시너지"),
"P_ART":("그래픽·아트·귀여움", r"graphic|art ?style|\bart\b|visual|animation|cute|adorable|beautiful|gorgeous|그래픽|아트|일러|귀엽|귀여|그림체|디자인(이)? ?(좋|이쁘|예쁘)|이쁘|예쁘|연출"),
"P_SIMPLE":("간단·가벼움·시간때우기", r"simple|easy to (learn|play|pick)|relax|chill|kill time|time ?killer|casual|간단|쉽고|가볍|심심(할 ?때|풀이)|시간 ?(때우|순삭|가는)|힐링|킬링타임|부담 ?(없|없이)"),
"P_COOP":("협동·친구 플레이", r"co-?op|cooperat|with (my )?friends|play with friends|team ?up|협동|친구(랑|와|하고)|같이 ?(하|할)|협력"),
"P_PVP":("PvP·경쟁 언급", r"\bpvp\b|competitive|ranked|ladder|대전|랭크|경쟁|pvp"),
"P_GROWTH":("성장 만족", r"progress(ion)? (is )?(good|nice|satisfying|fair)|leveling|level(ing)? up|feel (stronger|progress)|성장(하는|이)? ?(재미|맛|느낌|쾌감)|키우는 ?(재미|맛)|강해지는"),
"P_MERGE":("합성·머지 쾌감", r"\bmerg|합성|머지|합치"),
"P_ADSOK":("광고 부담 적음", r"no (forced )?ads|not many ads|ads? (are|is) optional|optional ads|광고(가|도)? ?(없|적|강제 ?(없|안)|선택)|강제 ?광고 ?(없|안)"),
"P_DEVCARE":("운영·소통 호평", r"devs? (listen|care|are great|responsive)|listens? to (the )?(players|community|feedback)|good (dev|support|devs)|운영(이|을)? ?(잘|좋|굿|최고)|소통(을|이)? ?(잘|좋)|피드백 ?(반영|잘)|개발자(님)? ?(감사|최고)"),
"P_REWARD":("보상 넉넉", r"generous|lots of (free )?(rewards|gems)|rewards? (are|is) (good|great|generous)|보상(이|을)? ?(많|좋|넉넉|푸짐|빵빵|혜자)|퍼주|혜자"),
"P_CHAR":("캐릭터·스토리 매력", r"\bstory|characters? (are|is) (cute|great|amazing|lovable|well)|lore|스토리|캐릭터(가|들이)? ?(매력|귀|좋|이쁘|예쁘)|세계관"),
"P_SOUND":("음악·사운드", r"music|soundtrack|sound ?effects?|great sound|\bsound (is|design)|\bbgm\b|음악|사운드|브금|bgm|효과음|\bost\b"),
"P_VARIETY":("콘텐츠·모드 다양", r"variety|lots of (modes|content|things)|many modes|events? (are|is) (fun|great)|다양|이벤트(가|도)? ?(많|재|좋)|콘텐츠(가|도)? ?(많|풍부)|컨텐츠(가|도)? ?(많|풍부)"),
"P_SHORT":("짧은 판·출퇴근용", r"short (matches|games|sessions)|quick (matches|games|sessions)|bite-?sized|짧(은|게)|한 ?판(이)? ?(짧|금방)|출퇴근"),
# requests
"S_REQ":("기능·편의 요청", r"please add|would be nice|wish (there|they|it)|suggest|should add|could you add|추가(해|좀|됐|되었|했)|했으면|해주세요|해 ?주면|바랍니다|건의|요청|개선"),
}
G = {"P_GEN":("긍정 일반", r"\bgood\b|\bgreat\b|\bbest\b|\bnice\b|awesome|excellent|좋아|좋네|좋음|좋은 ?게임|최고|굿|짱|good|갓겜|명작|추천"),
     "N_GEN":("부정 일반", r"trash|garbage|worst|terrible|awful|sucks|horrible|쓰레기|최악|별로|구림|구려|노답|삭제|접[습음었]|지웁|탈주합|그만")}
comp={k:(v[0],re.compile(v[1],re.I)) for k,v in C.items()}
gcomp={k:(v[0],re.compile(v[1],re.I)) for k,v in G.items()}
# negative-adjacent fix: if P_F2P matched also remove N_P2W false? keep both but resolve: 'not pay to win' handled
for r in d:
    t=r['text']
    codes=[k for k,(n,rx) in comp.items() if rx.search(t)]
    # ads positives vs negatives
    if "P_ADSOK" in codes and "N_ADS" in codes: codes.remove("N_ADS")
    if "P_F2P" in codes and "N_P2W" in codes and r['rating']>=4: codes.remove("N_P2W")
    if "N_FAKEAD" in codes and "N_ADS" in codes: codes.remove("N_ADS")
    # rating gating for sentiment-ambiguous words
    if r['rating']<=2:
        for k in ["P_FUN"]:
            pass
    if not codes:
        codes=[k for k,(n,rx) in gcomp.items() if rx.search(t)]
        if not codes: codes=["P_GEN"] if r['rating']>=4 else (["N_GEN"] if r['rating']<=2 else ["UNCODED"])
    r['codes']=codes
json.dump(d,open('/tmp/work/coded.json','w'),ensure_ascii=False)
names={**{k:v[0] for k,v in C.items()},**{k:v[0] for k,v in G.items()},"UNCODED":"분류불가"}
json.dump(names,open('/tmp/work/names.json','w'),ensure_ascii=False)
print(len(d))
