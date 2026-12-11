export const keyOf=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export function fromKey(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12);}
export const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
export const endDate=(start,duration)=>keyOf(addDays(fromKey(start),Number(duration)-1));
export function challengeDay(date,challenge){if(!challenge?.start||!challenge?.duration)return null;const n=Math.round((fromKey(date)-fromKey(challenge.start))/86400000)+1;return n>=1&&n<=Number(challenge.duration)?n:null;}
export const prettyDate=s=>fromKey(s).toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
