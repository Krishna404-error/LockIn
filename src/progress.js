export const dayTasks=(state,date)=>state.tasks.filter(t=>t.date===date);
export function stats(tasks){const done=tasks.filter(t=>t.completed), total=tasks.length;return {total,done:done.length,points:done.reduce((n,t)=>n+(Number(t.points)||0),0),pct:total?Math.round(done.length/total*100):0,dsa:tasks.filter(t=>t.category==='DSA'),python:tasks.filter(t=>t.category==='Python')};}
