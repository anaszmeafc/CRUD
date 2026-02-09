function removeElement(nums, val){
    let k = 0; // ici nous avons le nombres d'elements conserver

    for (let i = 0; i < nums.length; i++){
        if (nums[i] !== val){
            nums[k] = nums[i]; //ici nous deplacons la varible vers l3 debut
        }

    }
return k;
}

//nous aosn quelques exemples
let nums1 =[3, 2, 2, 3];
let k1 = removeElement(nums1, 3);
console.log(k1);
console.log(nums1);

// deuxieme
let nums2 = [0, 1, 2, 2, 3, 0, 4, 2];
let k2 = removeElement(nums2, 2);
console.log(k2);     // 5
console.log(nums2);