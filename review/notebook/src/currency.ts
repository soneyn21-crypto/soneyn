// Game balance only. Store prices keep their own KRW formatting.
export const gold=(value:number,earned=false)=>"금화 "+(earned?"+":"")+value.toLocaleString("ko-KR")
