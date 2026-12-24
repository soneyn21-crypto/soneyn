# spr4가 덮어쓰는 옛 그림(같은 이름)의 앞쪽 데이터를 비워 용량을 줄인다
import re,json
def run(b):
    n=0
    for k in json.load(open('spr4_alias.json')):
        for m in reversed(list(re.finditer(r"(?<![A-Za-z0-9_])(['\"]?)"+re.escape(k)+r"\1\s*:\s*(['\"])data:image/[a-z]+;base64,[A-Za-z0-9+/=]+\2",b))):
            b=b[:m.start()]+f'"{k}":""'+b[m.end():];n+=1
    print('옛 그림 비움',n);return b
