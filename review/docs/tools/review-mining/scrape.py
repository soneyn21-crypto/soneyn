import json, time, sys, urllib.request
from google_play_scraper import reviews, Sort
OUT="/tmp/rv/"
gp = {
 "Random Dice":"com.percent.royaldice","Rush Royale":"com.my.defense","Lucky Defense":"com.percent.aos.luckydefense",
 "Brawl Stars":"com.supercell.brawlstars","Clash Royale":"com.supercell.clashroyale","Cookie Run Kingdom":"com.devsisters.ck",
 "Royal Match":"com.dreamgames.royalmatch","Archero":"com.habby.archero","AFK Journey":"com.farlightgames.igame.gp",
 "Squad Busters":"com.supercell.squad","Lucky Raiders(운빨돌격대)":"com.percent.aos.luckyrolling","Coop TD(협타디)":"com.percent.aos.cooptd",
 "Random Dice 2":"com.percent.aos.randomdice2","Random Royale":"com.cookapps.randomroyale","Merge Tactics Kingdom Defense":"com.loadcomplete.mergedefense",
 "Kingdom Rush Battles":"com.ironhidegames.kingdomrush.mp",
}
rows=[]
for g,pid in gp.items():
    for lang,c in [("ko","kr"),("en","us")]:
        for srt,n in [(Sort.MOST_RELEVANT,150),(Sort.NEWEST,150)]:
            try:
                r,_=reviews(pid,lang=lang,country=c,sort=srt,count=n)
            except Exception as e:
                print("ERR",g,lang,e); r=[]
            for x in r:
                rows.append(dict(game=g,source="GooglePlay-"+c.upper(),sort=str(srt).split('.')[-1],id=x['reviewId'],rating=x['score'],lang=lang,text=x['content'] or "",thumbs=x.get('thumbsUpCount',0),date=str(x['at'])[:10],url=f"https://play.google.com/store/apps/details?id={pid}&hl={lang}&gl={c}"))
            time.sleep(0.5)
    print(g, len(rows), flush=True)
ios={"Random Dice":1462877149,"Rush Royale":1526121033,"Lucky Defense":6482291732,"Brawl Stars":1229016807,"Clash Royale":1053012308,
"Cookie Run Kingdom":1509450845,"Royal Match":1482155847,"Archero":1453651052,"AFK Journey":1628970855,"Squad Busters":1668983788}
for g,i in ios.items():
    for c,lang in [("kr","ko"),("us","en")]:
        for p in (1,2,3):
            u=f"https://itunes.apple.com/{c}/rss/customerreviews/page={p}/id={i}/sortby=mostrecent/json"
            try:
                d=json.load(urllib.request.urlopen(u,timeout=30))
                es=d['feed'].get('entry',[])
                if isinstance(es,dict): es=[es]
            except Exception as e:
                print("iosERR",g,c,p,e); es=[]
            for e in es:
                if 'im:rating' not in e: continue
                rows.append(dict(game=g,source="AppStore-"+c.upper(),sort="NEWEST",id=e['id']['label'],rating=int(e['im:rating']['label']),lang=lang,text=(e['title']['label']+" / "+e['content']['label']),thumbs=int(e.get('im:voteSum',{}).get('label',0) or 0),date=e.get('updated',{}).get('label','')[:10],url=f"https://apps.apple.com/{c}/app/id{i}"))
            time.sleep(0.3)
    print(g,len(rows),flush=True)
# steam LoKR
for lang in ["english","koreana"]:
    u=f"https://store.steampowered.com/appreviews/1904860?json=1&language={lang}&num_per_page=100&filter=all&purchase_type=all"
    try:
        d=json.load(urllib.request.urlopen(u,timeout=30))
        print("steam summary",lang,d.get('query_summary'))
        for x in d.get('reviews',[]):
            rows.append(dict(game="Legends of Kingdom Rush",source="Steam",sort="HELPFUL",id=x['recommendationid'],rating=5 if x['voted_up'] else 1,lang="en" if lang=="english" else "ko",text=x['review'],thumbs=x.get('votes_up',0),date="",url="https://store.steampowered.com/app/1904860/"))
    except Exception as e: print("steamERR",e)
# dedupe
seen=set(); out=[]
for r in rows:
    k=(r['game'],r['id'])
    if k in seen: continue
    seen.add(k); out.append(r)
json.dump(out,open(OUT+"raw.json","w"),ensure_ascii=False)
print("TOTAL",len(out))
