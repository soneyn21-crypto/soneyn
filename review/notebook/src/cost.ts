// What the gold shelves ask for. One full walk through volume one earns about 12,000 gold on the easiest road, and an hour of war pays from
// 3,000 for a newcomer to 12,000 for an old hand. The first two grades are days one and two; a grade-four blade is a week's goal and the whole shop is months.
// The story is winnable with the spear it gives away, so nothing here is a toll. The armours and first shields a page expects stay within reach.
const plain:Record<string,number>={paper:45,plate:240,rune:950,wood:30,round:60,spike:60,wheel:75,wall:420}
const steps:Record<string,[number,number][]>={
 weapon:[[0,0],[130,250],[350,1800],[720,6500],[1250,16000],[1980,20000]],
 armor:[[0,0],[50,120],[100,600],[200,3600],[260,5400],[820,12000]],
 shield:[[0,0],[50,90],[100,500],[175,2800]],
 look:[[0,0],[30,200],[100,2000],[200,6000],[320,12000]],
 cut:[[0,0],[60,1200],[80,2000],[160,6500],[280,14000]],
 trail:[[0,0],[70,1800],[150,8000]],
 part:[[0,0],[90,140],[215,900],[490,4500],[620,8500]],
 horse:[[0,0],[120,1000],[350,4500],[720,12000],[980,20000],[1250,35000]]
}
export function dear(kind:keyof typeof steps|string,base:number,id=""){
 if(id in plain)return plain[id]
 const row=steps[kind];let i=1;while(i<row.length-1&&base>row[i][0])i++
 const [a,p]=row[i-1],[b,q]=row[i];return Math.round((p+(q-p)*(base-a)/(b-a))/10)*10
}
