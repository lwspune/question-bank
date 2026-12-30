"""drishti_month.py <YYYY-MM> <out>: Drishti's daily Maharashtra page for each day, one at a time, cached to <out>."""
import sys,re,html,time,calendar,urllib.request
ym,out=sys.argv[1:3]; y,m=map(int,ym.split('-'))
res=[]
for d in range(1,calendar.monthrange(y,m)[1]+1):
    u=f"https://www.drishtiias.com/statepcs/{d:02d}-{m:02d}-{y}/maharashtra"
    try:
        t=urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"}),timeout=15).read().decode('utf8','replace')
    except Exception as e:
        res.append(f"## {d:02d} ERROR {e}"); time.sleep(1); continue
    i=t.find('State PCS - Maharashtra'); i=max(i,0)
    b=re.sub(r'(?s)<(script|style).*?</\1>','',t[i:])
    b=b.split('Fill in your details')[0]
    b=re.sub(r'(?i)<h[1-3][^>]*>','\n### ',b); b=re.sub(r'(?i)</(p|li|h\d|tr|div)>|<br[^>]*>','\n',b)
    b=html.unescape(re.sub('<[^>]+>','',b)); b=re.sub(r'[ \t]+',' ',b); b=re.sub(r'\n\s*\n+','\n',b)
    res.append(f"## {d:02d} {u}\n{b.strip()}"); time.sleep(0.4)
open(out,'w',encoding='utf8').write('\n'.join(res)); print(ym,len(res),sum(len(r) for r in res))
