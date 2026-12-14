export function median(xs){const s=[...xs].sort((a,b)=>a-b);const m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2}
export function aggregate(reports){ // reports: [{station,cm,reporter}]
  if(!reports.length) return null;
  const med=median(reports.map(r=>r.cm));
  const kept=reports.filter(r=>Math.abs(r.cm-med)<=30); // reject >30cm outliers
  const value=Math.round(median(kept.map(r=>r.cm)));
  const level=value<20?'AMAN':value<50?'WASPADA':value<100?'SIAGA':'AWAS';
  return {value,level,used:kept.length,rejected:reports.length-kept.length};
}
export class TideGauge{
  constructor(){this.stations=new Map()}
  report(station,cm,reporter){
    if(!station||cm<0||cm>500) throw new Error('invalid report');
    const list=this.stations.get(station)||[];
    const i=list.findIndex(r=>r.reporter===reporter);
    if(i>=0) list[i]={station,cm,reporter}; else list.push({station,cm,reporter});
    this.stations.set(station,list);
    return aggregate(list);
  }
  status(station){return aggregate(this.stations.get(station)||[])}
}
