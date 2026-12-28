import {brand} from "./brand"
import company from "./business_info.json"
// The address is supplied by the release machine, never by the repository.
declare const CONTACT_MAIL:string
const info={...company,email:company.email||CONTACT_MAIL}
export function information(){
 const d=document.createElement("details")
 d.id="information"
 d.innerHTML='<summary>정보</summary><p><a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a> · <a href="terms.html" target="_blank" rel="noopener">이용약관</a></p><small>사업자 정보<br>'+[info.name,info.registration].filter(Boolean).join(' · ')+'<br><a href="mailto:'+info.email+'">'+info.email+'</a><br>이용등급 12세이용가 · 폭력성 · 확률형 아이템 포함<br>'+info.refund+'</small>'
 d.querySelector("summary")!.insertAdjacentHTML("afterend",'<div class="brand">'+brand+"</div>")
 if(!info.email) d.querySelector("small")?.remove()
 return d
}
