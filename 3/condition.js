if(1== 1) {
    console.log("If block");
}else{
    console.log("else block");
}

// other way to write:
(1 == 2) ? console.log("If block") : console.log("else block"); 

// using switch 
let sw = prompt("Enter number", "0");
switch(sw){
    case "1": {
        alert(`you enter number : ${sw}`);
        break;
    }
    case "2": {
        alert(`you enter number : ${sw}`);
        break;
    }
    default: {
        alert(`enter number is not 0 and 1`);
    }
}