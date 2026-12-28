# 1~56, 61~75번 필살기 주문표. 번호: (기술 이름, 글자 색, 속성 말, 문양, 떠오르는 것, 큰 한 방, 흩어지는 조각)
# 몸은 그리지 않는다(요리몬 몸은 코덱스만). 무기와 음식으로만 연출한다.
M={
1:('황금창 일섬','#ffb84a','orange fire','a carrot emblem','roasted carrot spears with green tops','one giant golden-orange carrot lance','carrot slices and green leaves'),
2:('구미 양파 환영','#d59bff','purple magic flame','an onion ring emblem','nine golden fried onion rings like fox tails','one giant spinning crown of nine flaming onion rings','onion ring pieces and violet wisps'),
3:('김 그림자 표창','#9cf58a','dark green wind','a square seaweed emblem','crispy dark green seaweed shuriken','one giant four-point seaweed shuriken with sesame seeds','seaweed flakes and sesame seeds'),
4:('연어 삼지창','#7fd4ff','blue water','a fish emblem','pink salmon slices and water drops','one giant silver trident wrapped in a pink salmon wave','water drops and salmon pink petals'),
5:('회오리 나선창','#ffc05c','golden sand whirlwind','a spiral emblem','spiral-cut fried potato ribbons','one giant golden drill lance made of a spiral potato','potato chips and dust'),
6:('감튀 일제사격','#ffae42','orange fire','a french fry box emblem','golden french fries standing like missiles','a volley of giant french fry missiles with ketchup flame','fries and ketchup drops'),
7:('버터 뿔 돌진','#ffe07a','golden light','a corn cob emblem','buttered grilled corn cobs','one giant golden corn horn charging with butter shine','corn kernels and butter drops'),
8:('팝콘 포효','#fff0a0','golden light','a popcorn kernel emblem','corn kernels heating up and glowing','one giant roaring lion mane made of exploding popcorn, no face','popcorn pieces'),
9:('불고추 발도','#ff6a48','red fire','a chili pepper emblem','fried red chili peppers','one giant curved red chili blade slash with fire edge','chili seeds and tempura crumbs'),
10:('버섯꼬치 화염진','#ff9150','orange fire','a mushroom emblem','grilled mushroom skewers','one giant flaming mushroom skewer staff casting a fire circle','mushroom caps and embers'),
11:('토마토 방패 강타','#ff7d72','red fire','a tomato emblem','tomato slices, white mozzarella and basil leaves','one giant round red tomato shield with basil rim bashing forward','tomato drops, basil leaves and garlic chips'),
12:('노른자 팬 강타','#ffe25a','yellow light','a fried egg emblem','sunny-side-up eggs','one giant black frying pan swinging with a glowing egg yolk sun','egg white splashes and yolk drops'),
13:('치즈 송곳니','#ffd75a','golden light','a cheese wedge emblem','fried cheese sticks with stretching cheese','two giant golden cheese fangs biting down with melted cheese strings','cheese strings and crumbs'),
14:('불꼬치 부적','#ff8a5c','orange fire','a chicken skewer emblem','glazed chicken skewers and paper charms','one giant flaming chicken skewer wand with a ring of fire charms','sauce drops and embers'),
15:('닭다리 대망치','#ffb066','brown earth and dust','a drumstick emblem','golden fried chicken drumsticks','one giant fried drumstick hammer smashing down','crispy crumbs and rocks'),
16:('문어 소시지 난타','#7ff0ea','teal water','an octopus sausage emblem','small red octopus-cut sausages','eight giant red sausage tentacles whipping out of a water splash','sausage pieces and bubbles'),
17:('포크 대관통','#ff9a62','orange fire','a hot dog emblem','hot dogs with mustard zigzag','one giant silver fork lance with mustard and ketchup spiral','bun crumbs, mustard and ketchup drops'),
18:('새우 비룡승천','#ffae42','orange fire','a fried shrimp emblem','golden tempura shrimp','one giant tempura shrimp tail spiralling upward like a dragon, fire trail','tempura crumbs and embers'),
19:('오징어링 결계','#cfa6ff','purple magic','a squid ring emblem','golden fried squid rings','three giant interlocked glowing squid rings forming a magic circle','ring fragments and violet sparks'),
20:('파도 집게','#7fd4ff','blue water wave','a crab claw emblem','steamed red crab legs and wave crests','two giant red crab pincers closing inside a great wave','shell pieces and water drops'),
21:('주먹밥 철권','#ffb066','brown earth shock','a rice ball emblem','triangle rice balls wrapped in seaweed','one giant rice ball fist wrapped with a seaweed band punching right','rice grains and seaweed bits'),
22:('갈릭 성검','#ffe9a0','holy golden light','a garlic bulb emblem','garlic bread slices with parsley','one giant golden baguette holy sword with garlic butter glow','bread crumbs and parsley'),
23:('꼬불면 낙뢰','#ffe25a','yellow lightning','a ramen noodle swirl emblem','curly dried ramen noodles','giant curly noodle lightning bolts striking down from a noodle crown','noodle bits and sparks'),
24:('백호 연어 할퀴기','#9fe4ff','blue water','a salmon sushi emblem','salmon sushi pieces','three giant white tiger claw slashes carrying salmon pink water','rice grains and water drops'),
25:('흑김 이무기','#b48cff','dark purple magic','a seaweed roll emblem','fried seaweed rolls','one giant black seaweed serpent coil with glass noodle shine, no face','seaweed scales and violet wisps'),
26:('고추룡 화염숨','#ff6a48','red fire','a jalapeno emblem','green jalapeno poppers with cheese','one giant cone of green and red chili fire breath with melted cheese','jalapeno slices and embers'),
27:('탕후루 수정탄','#ff9ad0','pink crystal magic','a candied skewer emblem','glossy candied garlic balls on sticks','one giant glassy sugar crystal boulder cracking with pink light','sugar shards'),
28:('버섯 거인의 발','#ffc860','brown earth','a mushroom cap emblem','mushrooms topped with melted cheese','one giant mushroom cap stomp with cheese lava ripples','mushroom chunks and rocks'),
29:('육포 불채찍','#ff6a48','dark red fire','a jerky strip emblem','dark red beef jerky strips','one giant flaming jerky whip lash in an S curve','jerky shreds and embers'),
30:('토스트 대폭아','#ffd75a','golden light','a toast emblem','toast slices with fried egg','one giant toast jaw with egg yolk fangs chomping, no eyes','toast crumbs and yolk drops'),
31:('오색 김밥 승천','#b8f07a','green wind and five-colour ribbons','a gimbap slice emblem','gimbap slices showing colourful fillings','one giant spiralling gimbap roll dragon body with five-colour ribbon trail, no face','rice grains, carrot and spinach bits'),
32:('금빛말이 방울','#ffe07a','golden light','a rolled omelette emblem','golden rolled omelette slices','one giant golden bell with rolled omelette swirl ringing shockwaves','omelette pieces and light motes'),
33:('태양 오므라이스','#ffb84a','sun fire','a sun emblem','omelette rice with ketchup','one giant blazing sun wrapped in a golden omelette mane with ketchup flares','ketchup drops and embers'),
34:('새우버거 집게','#7fd4ff','blue water','a burger emblem','shrimp burger layers','one giant shrimp burger with a crab pincer snapping from a splash','bun crumbs, lettuce and water drops'),
35:('치즈버거 로켓권','#ffc05c','brown earth shock','a cheeseburger emblem','cheeseburger layers and bolts','one giant robot fist made of a cheeseburger rocket-punching right','sesame seeds, cheese and bolts'),
36:('콘치즈 잎새칼','#c4f07a','green nature wind','a corn leaf emblem','corn kernels and green husk leaves','giant green corn husk blades whirling with melted cheese trails','corn kernels and leaves'),
37:('치즈독침','#ffe07a','golden light','a potato cheese ball emblem','golden potato cheese balls','one giant scorpion tail stinger of cheese balls dripping molten cheese','cheese drops and crumbs'),
38:('강정 불새 깃','#ff8a5c','orange fire','a glazed chicken emblem','sweet-glazed fried chicken pieces with sesame','giant flaming feathers glazed red fanning out like a firebird tail','sesame seeds and glaze drops'),
39:('소떡 대회전','#ff7d72','red fire','a skewer emblem','rice cake and sausage skewers with red sauce','one giant sausage-and-rice-cake skewer spinning like a halberd','sauce drops and rice cake bits'),
40:('먹물 심해','#b48cff','black ink magic','a squid emblem','black squid ink pasta noodles','one giant black ink whirlpool with pasta tentacles rising','ink splashes'),
41:('크랩 기사 대집게','#ff8a5c','blue water splash with golden light','a crab crest emblem','golden crab cakes with lemon wedges','one giant red-and-gold armoured crab pincer smashing down','shell pieces, lemon slices and water drops'),
42:('파도창 관통','#7fd4ff','blue water','a salmon roll emblem','salmon roll slices','one giant water spear tipped with a salmon roll piercing right','rice grains and water drops'),
43:('갈릭새우 해일','#7ff0ea','teal water and hot oil','a shrimp emblem','red shrimp, garlic slices and chili in oil','one giant curled shrimp wave crashing with sizzling golden oil','garlic chips and oil drops'),
44:('버섯갈기 지진','#ffc860','brown earth','a mushroom risotto emblem','mushrooms and creamy rice','giant mushroom spikes erupting from cracked ground in a row','rice grains and rocks'),
45:('미트볼 유성권','#ff8a5c','red fire','a meatball emblem','meatballs in tomato sauce with spaghetti','giant flaming meatball meteors with spaghetti trails falling','sauce splashes and pasta bits'),
46:('당근뿔 돌진','#ffb84a','orange fire','a carrot cake emblem','carrot cake slices with cream','one giant carrot horn drill with whipped cream spiral','cake crumbs and cream drops'),
47:('양파깃 밤의 소용돌이','#cfa6ff','purple night magic','an owl feather emblem','onion soup bowls with toasted cheese','giant onion-layer feathers swirling in a purple night vortex','onion petals and cheese strings'),
48:('고로케 구르기','#ffc05c','brown earth and dust','a croquette emblem','golden potato croquettes','one giant armoured croquette ball rolling right with dust trail','breadcrumb pieces and rocks'),
49:('콘도그 전차포','#ffe25a','yellow lightning','a corn dog emblem','corn dogs on sticks with mustard','one giant corn dog cannon shell with lightning mustard zigzag','batter crumbs and sparks'),
50:('칠리 꼬리 채찍','#ff6a48','red fire','a chili bowl emblem','red beans, chili peppers and minced meat','one giant spiked chili tail whip sweeping with lava-like chili sauce','beans and embers'),
51:('보라날개 철판풍','#cfa6ff','purple magic wind','a noodle emblem','stir-fried brown noodles with cabbage','two giant purple wings made of noodle strands flapping a sauce gale','noodle bits, cabbage and bonito-like flakes'),
52:('홍련 떡 지네','#ff6a48','red fire','a rice cake emblem','red spicy cylinder rice cakes','one giant centipede chain of red rice cakes whipping in a fiery arc, no face','rice cake pieces and sauce drops'),
53:('황금날개 축복','#ffe9a0','holy golden light','an egg emblem','poached eggs on muffins with yellow sauce','two giant golden wings of hollandaise sauce with a glowing poached egg halo','sauce drops and light feathers'),
54:('분홍 먹물 탄','#ff9ad0','pink magic ink','a small seaweed roll emblem','small plain seaweed rice rolls and spicy squid','one giant pink ink bomb with squid tentacle swirls','pink ink splashes and radish cubes'),
55:('송이 방패 진격','#ffc860','brown earth','a mushroom shield emblem','thick grilled mushroom steaks','one giant mushroom cap shield wall slamming forward with grill marks','mushroom pieces and rocks'),
56:('톱니 피자 원반','#ff8a5c','orange fire','a pizza emblem','pizza slices with pepperoni','one giant spinning pizza saw blade with melted cheese teeth','pepperoni, olives and cheese strings'),
61:('텐동 연발포','#ffae42','orange fire','a rice bowl emblem','tempura shrimp and vegetables on rice','a rapid volley of giant tempura shrimp shells from a bowl cannon','tempura crumbs and sauce drops'),
62:('오징어 대포','#cfa6ff','purple magic','a stuffed squid emblem','stuffed squid slices','one giant cannonball of stuffed squid slice with purple shockwave','squid rings and ink drops'),
63:('간장 집게 강습','#c9a26a','dark soy brown earth','a crab shell emblem','soy-marinated crabs with dark sauce','two giant dark crab pincers crossing with glossy soy sauce slashes','shell pieces and soy drops'),
64:('포자 산탄','#d59bff','purple spore magic','a stuffed mushroom emblem','stuffed mushrooms','a shotgun burst of giant glowing mushroom spores from a mushroom barrel','spore puffs and mushroom bits'),
65:('덩굴 칼춤','#9cf58a','green nature','a tomato vine emblem','stuffed tomatoes with garlic and green vines','giant thorny tomato vine blades slashing in an X','tomato drops and leaves'),
66:('금물결 꼬리치기','#7fd4ff','blue water with golden crumbs','a fish emblem','fried fish fillets and potato chips','one giant golden fried fish tail slapping a wave','batter crumbs, chips and water drops'),
67:('타코 금빛 선풍','#ffe07a','golden light wind','a taco emblem','tacos with lettuce, tomato and cheese','two giant golden taco shell wings whirling a salsa tornado','lettuce, tomato cubes and cheese shreds'),
68:('달꽃 칼날','#cfa6ff','purple moon magic','a blooming onion emblem','fried blooming onion petals','one giant blooming onion flower of crescent blades under a crescent moon','onion petals and violet sparks'),
69:('소시지 장갑 포격','#ffae42','orange fire','a sausage emblem','grilled sausages with grill marks','giant sausage artillery shells firing in a row with smoke','sausage slices and embers'),
70:('노른자 철갑 돌파','#ffe25a','yellow light','a scotch egg emblem','scotch eggs cut in half showing yolk','one giant armoured scotch egg cannonball with glowing yolk core','breadcrumb shell pieces and yolk drops'),
71:('무스비 철권','#ffb066','brown earth shock','a musubi emblem','rice blocks with grilled ham wrapped in seaweed','one giant musubi gauntlet fist with seaweed strap punching right','rice grains and seaweed bits'),
72:('면발 독침','#ffe25a','yellow lightning','a noodle emblem','fried noodles with a fried egg','one giant wasp stinger of twisted noodles crackling with lightning','noodle bits and sparks'),
73:('퐁듀 대마법','#ffe07a','golden light magic','a fondue pot emblem','bread cubes on long forks and melted cheese','one giant cheese fondue wave rising from a pot with a fork staff','cheese drops and bread cubes'),
74:('규카츠 황소 뿔','#ff8a5c','red fire','a beef cutlet emblem','crispy beef cutlet slices pink inside','two giant bull horns of crispy cutlet charging with hot stone fire','breadcrumbs and embers'),
75:('칠리 쌍포','#ff6a48','red fire','a chili crab emblem','red crab claws in chili sauce','two giant crab claw cannons firing chili sauce fireballs','shell pieces and sauce splashes'),
}
def prompt(n):
    _,_,el,emb,obj,big,bits=M[n]
    return ("Create one image: a 16:9 game skill sprite sheet, 3 columns x 2 rows, six separate pictures with wide empty gaps between them, on a flat pure green #00FF00 background. "
    "No text, no numbers, no grid lines, no borders, no characters, no faces. Every picture is centred in its cell and stays fully inside it. "
    "Style: hand-painted 2D mobile game skill effect, bold dark brown outline, bright warm glossy cel shading with golden rims, big readable shapes, same style in all six. Do not use green in the effect glow. "
    f"Theme: {el}. Read left to right, top to bottom, one continuous motion: "
    f"(1) a glowing round magic seal with {emb} gathering sparks inward; "
    f"(2) {obj} rise and circle in a ring of {el}; "
    f"(3) {big}, heading right, the whole thing visible, trailing {el}; "
    f"(4) the biggest picture: a huge burst, {big} hitting inside a bright {el} explosion with radiating streaks; "
    f"(5) aftermath: {bits} flying outward in a ring, empty centre; "
    f"(6) almost gone: a few faint wisps and tiny sparks.")
if __name__=="__main__":
    import sys,json
    print(json.dumps({n:prompt(n) for n in map(int,sys.argv[1:])},ensure_ascii=False))
