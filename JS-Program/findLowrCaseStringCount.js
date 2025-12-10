// find lower case count from string by different way and also print that lower case character as well

// // 1. using match

 let s1= 'Hey Aaru';

// const LowCharacter=s.match(/[a-z]/g )|| [];

// const finString=LowCharacter.join('');

// // console.log(LowCharacter);

//  console.log(finString.length);

// for(let j of finString){

//     if(j=='e'){

//     console.log(j);
// }
// }

// // using of loop

// let count=0;

// for(let s1 of s){

//   if(s1>='a' && s1<='z'){
    
//     count++;
//     console.log(s1)
//   }
// }

// console.log(count);

// normal for loop

let s= 'Hey Aaru';

let count1=0

for(let a=0;a<=s.length-1;a++){

    if(s[a]>='a' && s[a]<='z'){

        count1++;
        console.log(s[a]);
    }
}

console.log(count1);
