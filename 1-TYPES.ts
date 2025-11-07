
// PRIMITIVE TYPES
let userName:string = "Reshma";
let isActive : boolean = false;
let decimal : number = 6;

//console.log(isActive);

// SPECIAL TYPES
let v: any = 3;
    v = "string";
    Math.round(v);
    console.log(v);

let u: unknown = "reshma";

if (typeof u == "string"){
    u.toUpperCase();
}
console.log(u);

//let z:null = null;

//console.log(z);
//console.log(typeof z);


// ts-node 1-TYPES.ts