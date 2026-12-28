// lang/<tongue>/*.txt -> lang-<tongue>.json. One pair a line: "Korean | English" with " | " between; "~" starts a rule (regular expression).
import fs from "node:fs"
for(const t of fs.readdirSync("lang")){
 const exact={},rules=[],twice=[]
 for(const f of fs.readdirSync("lang/"+t).sort())for(const [i,row] of fs.readFileSync("lang/"+t+"/"+f,"utf8").split("\n").entries()){
  if(!row.trim()||row[0]==="#"&&row[1]===" ")continue
  const at=row.indexOf(" | ");if(at<0)throw Error(f+":"+(i+1)+" "+row)
  const ko=row.slice(0,at).replaceAll("⏎","\n"),to=row.slice(at+3).replaceAll("⏎","\n")
  if(ko[0]==="~")rules.push([ko.slice(1),to]);else{if(exact[ko]!==undefined&&exact[ko]!==to)twice.push(ko+": "+exact[ko]+" / "+to);exact[ko]=to}
 }
 fs.writeFileSync("lang-"+t+".json",JSON.stringify({exact,rules}));console.log(t,Object.keys(exact).length,"lines",rules.length,"rules");if(twice.length)console.log("differs:\n"+twice.join("\n"))
}
