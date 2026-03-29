// var => global scop
// let => block level but can be reassigned
// const => block level but can't reassigned

    const aa = 10;
    let bb;
console.log(bb);
// let bb;
if  (true) {
    var c = 10;
    var c = "10";
}
// aa = 20;
console.log(c);

for(let i=0; i<10;i++) {
    console.log(i);
}

function abc() {
    return 
}