
let mul=(a,b)=>{
    return a*b;
}

let add=(a,b)=>{
    return a+b;
}
const g=9.8;
const pi=3.14;
/*
module.exports.add =(a,b)=>a+b
module.exports.mul =(a,b)=>a*b
module.exports.g=9.8;
module.exports.pi=3.14;

or

exports.add =(a,b)=>a+b
exports.mul =(a,b)=>a*b
exports.g=9.8;
exports.pi=3.14;

//the above both are valid but

//INVALID
exports = 5;
here js treat it as variables

*/
let obj={
    sum:add,mul:mul,g:g,pi:pi
}
module.exports=obj;