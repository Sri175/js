// when we copy array it copies shallow copy 
// deep copy creates another copy 
let m_a=["ms",'ss']
let mya2=new Array(1,2,3,4,5);
console.log(mya2);
mya2.push(4);console.log(mya2);
// pushes at the end 
mya2.unshift(0) ;// adds at the front 
// time consuming operations 
console.log(mya2.includes(1));// finds weather the elemet is preset or not 
let newarr=mya2.join();console.log(newarr);
const slicearray=mya2.slice(1,3);
//slice doesnt include the range {get only 1,2 };
const splicearray=mya2.splice(1,3);
// splice also modifies the orginal  array
// and also include the range {1,2,3 } are gone 