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
console.log("Flattening the array", arrFlat(arr1));

Array.prototype.arrFlat = function(){
    return arrFlat(this);
};

console.log("Array Flattening prototype", arr1.arrFlat());



