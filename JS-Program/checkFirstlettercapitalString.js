// check if first letter is capital or not

let s='Aaru';

if(/[A-Z]/.test(s[0])){

    console.log('yes first letter is capital'+ s[0]);
}

//covert string to upper case

let s1='fwwdwe ASDDS';

console.log(s1.toUpperCase());

// check how many upper case and how many lowetr case character in string

let count1=0;
let count2=0;


for(let g of s1){


    if(g>='A' && g<='Z'){
        count1++;
    }

    if(g>='a'&& g<='z'){

        count2++;
    }
}

console.log(`number of upper case in string = '${s1}' is ${count1}`);

console.log(`number of lower case in string ='${s1}' is ${count2}`);

// toogle case

let s2='fwwdwe ASDDS';

let result='';

for(let k of s2){


    if(k>='A' && k<='Z'){
         
        result=result+ k.toLowerCase();
    }

    else if(k>='a'&& k<='z'){

        result=result+k.toUpperCase();
    }

    else{
        result=result+k;
    }
}

console.log(result);