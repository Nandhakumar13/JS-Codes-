function arrFlat(arr,res = []){
    for(const elem of arr){
        if(Array.isArray(elem)){
            arrFlat(elem,res);
        }else{
            res.push(elem);
        }
    }

    return res;
}

let arr1 = [1,[2,3,[4,5],6],7,8,[9]]
// console.log("Flattening the array", arrFlat(arr1));

Array.prototype.arrFlat = function(){
    return arrFlat(this);
};

// console.log("Array Flattening prototype", arr1.arrFlat());


// method 02 :: Group By Property name


const users = [
  { id: 1, name: "John", department: "IT" },
  { id: 2, name: "Alice", department: "HR" },
  { id: 3, name: "Bob", department: "IT" },
  { id: 4, name: "Emma", department: "Finance" },
  { id: 5, name: "Mike", department: "HR" }
];

function grpByProperty(arr,key){
    // let keyVal = key;
    return arr.reduce((acc,obj)=>{
        let newKey = obj[key];
        if(!acc[newKey]){
            acc[newKey] = [];
        }
         acc[newKey].push(obj)

         return acc;
    },{})
}


console.log("Group By Property", grpByProperty(users,"department"));


