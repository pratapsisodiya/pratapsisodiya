import {writeFile} from 'node:fs/promises'
const user='pratapsisodiya'
async function get(url){
 const r=await fetch(url,{headers:{'User-Agent':'pratapsisodiya-profile'}})
 if(!r.ok) throw Error(url+' '+r.status)
 return r
}
const html=await (await get('https://github.com/users/'+user+'/contributions')).text()
const days=[...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*data-level="(\d)"[^>]*>/g)]
 .map(([,date,level])=>({date,level:Number(level)})).sort((a,b)=>a.date.localeCompare(b.date))
if(days.length<355 || days.length>371) throw Error('Unexpected calendar')
const repos=[]
for(let page=1;page<=10;page++){
 const items=await (await get('https://api.github.com/users/'+user+'/repos?type=owner&per_page=100&page='+page)).json()
 repos.push(...items)
 if(items.length<100)break
}
const counts=new Map()
for(const r of repos)if(!r.fork&&r.language)counts.set(r.language,(counts.get(r.language)||0)+1)
const top=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,4)
if(top.length!==4)throw Error('Missing language data')
const offset=new Date(days[0].date).getUTCDay()
const paths=['','','','',''], months=[]
let active=0
for(const [i,{date,level}] of days.entries()){
 const col=Math.floor((i+offset)/7),row=(i+offset)%7
 if(level)active++
 paths[level]+='M'+(31+col*18)+' '+(75+row*18)+'h14v14h-14Z'
 if(date.endsWith('-01')&&col<51)months.push('<text x="'+(31+col*18)+'" y="61">'+new Date(date).toLocaleDateString('en-US',{month:'short',timeZone:'UTC'})+'</text>')
}
const colors=['#1a2b35','#154f4d','#218676','#44b79a','#91f6cb']
const route='M-80 82H974'+Array.from({length:6},(_,i)=>'v18H'+(i%2?974:38)).join('')+'H1150'
const total=1054+6*954+176
const languageColors=['#80ecc2','#86baff','#deb4ff','#ffd08a']
const stats=top.map(([name,n],i)=>{
 const x=31+i*242
 return '<g transform="translate('+x+' 0)"><text y="291" fill="#f4f8fc" font-size="19">'+name.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text><text x="204" y="291" text-anchor="end">'+n+'</text><rect y="307" width="204" height="7" rx="3" fill="#25353c"/><rect class="bar" y="307" width="'+Math.round(204*n/top[0][1])+'" height="7" rx="3" fill="'+languageColors[i]+'"/></g>'
}).join('')
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1010 342" width="1010" height="342">
<title>${active} active days through ${days.at(-1).date}. Primary languages by non-fork repository count: ${top.join(' · ')}</title>
<style>
text{font-family:Arial,sans-serif}
@keyframes slither{from{stroke-dashoffset:0}to{stroke-dashoffset:-${total+120}}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.snake{animation:slither 39s linear infinite;stroke-linecap:round;stroke-linejoin:round;fill:none}
.bar{animation:grow 1.1s ease-out}
@keyframes spark{0%,100%{opacity:.25}50%{opacity:.98}}
.spark{animation:spark 2.8s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){.snake,.bar,.spark{animation:none}}
</style>
<rect width="1010" height="342" rx="18" fill="#091219"/>
<g fill="#a6bbc5" font-size="15">
<text x="31" y="32" font-size="20" fill="#f2f8fb" font-weight="bold">Contribution activity</text>
<text x="978" y="32" text-anchor="end" fill="#80ecc2" font-size="17">${active} active days · through ${days.at(-1).date}</text>
${months.join('')}
${paths.map((d,i)=>'<path d="'+d+'" fill="'+colors[i]+'"/>').join('\n')}
<svg x="24" y="70" width="962" height="132" viewBox="24 70 962 132" overflow="hidden">
<g class="spark"><path class="snake" d="${route}" stroke="#9effda" stroke-width="5" stroke-dasharray="1 14 1 20 1 22 1 9000" style="animation-delay:-2.52s"/></g>
${['#a990ff','#c7b4ff','#eee4ff','#ffce79'].map((color,i)=>'<path class="snake" d="'+route+'" stroke="'+color+'" stroke-width="'+(i===3?14:10)+'" stroke-dasharray="'+[76,52,24,2][i]+' 9000" style="animation-delay:-'+(3+i*.139)+'s"/>').join('')}
</svg>
<path d="M31 222H979" stroke="#243740"/>
<text x="31" y="254" font-size="20" fill="#f2f8fb" font-weight="bold">Top languages</text>
<text x="978" y="254" text-anchor="end">Public repositories by primary language · forks excluded</text>
${stats}
</g></svg>`
console.log(active,days.at(-1).date,top)
await writeFile('assets/activity.svg',svg+'\n')

await writeFile('assets/activity-still.svg',svg.replace('</style>','*{animation:none!important}</style>')+'\n')
