// // reverse a string

// let a='snd fgdzfgs  cgvsdfgd';

// let b=a.split("").reverse().join("");

// // console.log(b);


// // const len= a.length;
// // console.log(len);

// //reverse string using for loop

// let Str1='aaru';

// let Rstr1='';

// for(let i=(Str1.length)-1;i>=0;i--){

//      Rstr1=Rstr1 + Str1[i];


// }

// // console.log(Rstr1);

// // reverse a string with spread operator

// let s='mahi';

// const s1=[...s].reverse().join("");
// // console.log(s1);

// // copy string to aarray

// let m1=[...s];
// // console.log(m1);

// //copy one aaray to another array

// let m2=[4,5,5,5,4,5];

// let m3=[...m2];

// // console.log(m3);

// let m4=[...m2,...m3];
// console.log(m4);

// // let strings1='Hello Aarati';

// // let st1=[...strings1];
// // console.log(st1);

// // //  find length of string

// // let str1='xcsdfs';

// // console.log(str1.length);

// //acess each character using loop

// let g1='Aaru Dhalange';

// for(let i=0;i<=g1.length-1;i++){
     
//      if(g1[i]=='u'){
//      console.log(g1[i]);
// }
// }
// count upper case letter from string by using loop

let h1='AARU Dhalange frOm CPSN';

let count=0;

for(let c of h1){

     if(c>='A' && c<='Z'){

          count++;
     }
}

 console.log(count);

let count1=0; 


for(let j=0;j<=h1.length-1;j++){

  if(h1[j]!==' '){

     if(h1[j]>='A' && h1[j]<='Z'){
        count1++
     
     } 
  }

}

console.log(count1);

let county=0;


for(let j=0;j<=h1.length-1;j++){

    if(h1[j]>='A' && h1[j]<='Z'){
        county++
     
     } 
  }

console.log(county);

const count11=(h1.match(/[A-Z]/g || [])).length;

console.log(count11);



