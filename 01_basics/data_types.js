//primitive
// 7 types string ,number ,boolean ,null, undefined,Symbol.Bigint 
const bignum=8789871397813;
let a="a"
let nboo=true;

//Reference (non -primtive )
// array ,objects ,Functions 

const her=['a','b','c',3];
let myobj={
    name:"sri",
    age:21,

}
//stack (primitive) heap (non -promitive )
let user1="sri"
let user2=user1;
user2="hari";
console.log(user1);console.log(user2);
/// both are diffrent its a complteet copy 
let uu={
    name :"sri",
    age:19,
}
let uu2=uu;// here copy by refrence 
// chnaging in uu2 also changes in uu vice -cers
 