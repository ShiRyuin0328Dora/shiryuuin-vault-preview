// Preview only. No network, authentication or real rewards.
export const gems = Object.freeze(['紫水晶','紅玉','蒼玉','翠玉','黄玉']);
export function transition(records,id,from,to,pick){
 const allowed={stored:['ready'],ready:['stored','redeemed'],redeemed:[]};
 if(!allowed[from]?.includes(to)) throw new Error('Invalid transition');
 return records.map(e=>{
  if(e.id!==id||e.state!==from)return e;
  if(to!=='redeemed')return {...e,state:to};
  const gem=pick(gems);
  if(!gems.includes(gem))throw new Error('Invalid gem');
  return {...e,state:to,gem};
 });
}
export function randomGem(options){
 const n=new Uint32Array(1),limit=2**32-(2**32%options.length);
 do{crypto.getRandomValues(n);}while(n[0]>=limit);
 return options[n[0]%options.length];
}
