//EXERCICE 2 
function nextPermutation(nums) {
  // Trouver l'élément non croissant i le plus à droite
  let i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) {
    i--;
  }

  // Si i == -1, c'est la dernière permutation → on la trie (première)
  if (i === -1) {
    nums.sort((a, b) => a - b);
    return;
  }

  // Trouver le plus petit élément j à droite de i qui est > nums[i]
  let j = nums.length - 1;
  while (nums[j] <= nums[i]) {
    j--;
  }

  // Échanger i et j
  [nums[i], nums[j]] = [nums[j], nums[i]];

  // Trier la partie après i (inverse pour tri croissant)
  let left = i + 1;
  let right = nums.length - 1;
  while (left < right) {
    [nums[left], nums[right]] = [nums[right], nums[left]];
    left++;
    right--;
  }
}
let nums1 = [1, 2, 3];
nextPermutation(nums1);
console.log(nums1); // [1, 3, 2]

let nums2 = [3, 2, 1];
nextPermutation(nums2);
console.log(nums2); // [1, 2, 3] (cas limite : dernière → première)

let nums3 = [1, 1, 5];
nextPermutation(nums3);
console.log(nums3); // [1, 5, 1]
