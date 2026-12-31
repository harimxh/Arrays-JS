let shoppinglist=[];
function additem(item){
    shoppinglist.push(item);
    console.log(item+"added to the shopping list.");
}
function removeitem(item){
    let index=shoppinglist.indexOf(item);
    if(index!==-1) {
        shoppinglist.splice(index,1);
        console.log(item+"removed from the shopping list.");
    }
    else{
        console.log(item+"is not in the shopping list.");
    }
}
function printlist(){
    console.log("\nYour Shopping List:");

    if(shoppinglist.length===0){
        console.log("Your shopping list is empty.");
    } 
    else{
        for(let i=0;i<shoppinglist.length;i++){
            console.log((i+1)+". "+shoppinglist[i]);
        }
    }
}
additem("Milk");
additem("Bread");
additem("Eggs");
additem("Rice");
printlist();
removeitem("Bread");
printlist();