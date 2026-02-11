// Control Flow
// if else else if
// early return pattern

if (12<30){
    console.log("True");
}
else{
    console.log("False");
}   // It will give True output bacuse 12 is smaller than 30

if (12<30){
    console.log("True");
}
else if (12>30){
    console.log("False");
} 
else{
    console.log("Invalid");
}
// Switch
switch (3){
    case 1:      // switch condition gives case number
        break;
    case 2:
        break;
    case 3:
        console.log("Hello");
        break; 
    default:           
}

// Early Return Pattern

function getVal(val){
    if(val<100) return 'A';
    else if(val<75) return 'B';
    else if(val<50) return 'C';
    else return 'D';
} 
console.log((getVal(50)));