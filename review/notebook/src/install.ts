type Prompt=Event & {prompt:()=>Promise<void>}
let pending:Prompt|undefined
const buttons=document.querySelectorAll<HTMLButtonElement>("[data-install]")
const dialog=document.querySelector<HTMLDialogElement>("#installHelp")!
const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1
const installed=()=>matchMedia("(display-mode: standalone)").matches||(navigator as Navigator&{standalone?:boolean}).standalone
function done(){
  pending=undefined
  buttons.forEach(b=>{b.textContent="설치됨";b.disabled=true})
}
if(installed())done()
window.addEventListener("appinstalled",done)
window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault()
  pending=event as Prompt
})
buttons.forEach(b=>b.onclick=async()=>{
  if(pending){
    const prompt=pending
    pending=undefined
    try{await prompt.prompt();return}catch{}
  }
  dialog.querySelector("p")!.textContent=apple?
    "Safari에서 공유 버튼을 누르고 ‘홈 화면에 추가’를 선택한 뒤 ‘추가’를 누르세요.":
    /Android/.test(navigator.userAgent)?"Chrome 오른쪽 위 ⋮ 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택하세요. 다른 앱에서 열었다면 Chrome에서 다시 열어 주세요.":
    "Chrome이나 Edge 주소창의 설치 아이콘을 누르세요. 휴대폰에서는 아래 주소를 Safari 또는 Chrome으로 여세요."
  dialog.showModal()
})
document.querySelector<HTMLButtonElement>("#copyLink")!.onclick=async e=>{
  const button=e.currentTarget as HTMLButtonElement
  try{await navigator.clipboard.writeText(location.origin+location.pathname);button.textContent="복사 완료"}
  catch{button.textContent="주소를 길게 눌러 복사하세요"}
}
