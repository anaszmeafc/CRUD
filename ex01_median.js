//EXERCICES 1
function findMedianSortedArrays(nums1, nums2) {
  // 1) Fusionner les deux tableaux triés
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] <= nums2[j]) {
      merged.push(nums1[i]);
      i++;
    } else {
      merged.push(nums2[j]);
      j++;
    }
  }

  // Ajouter le reste de nums1 ou nums2
  while (i < nums1.length) {
    merged.push(nums1[i]);
    i++;
  }
  while (j < nums2.length) {
    merged.push(nums2[j]);
    j++;
  }

  // 2) Calculer la médiane du tableau fusionné
  const n = merged.length;
  const milieu = Math.floor(n / 2);

  if (n % 2 === 1) {
    // nombre d'éléments impair : élément du milieu
    return merged[milieu];
  } else {
    // pair : moyenne des deux éléments du milieu
    return (merged[milieu - 1] + merged[milieu]) / 2;
  }
}


console.log(findMedianSortedArrays([1, 3], [2]));    // attendu : 2
console.log(findMedianSortedArrays([1, 2], [3, 4])); // attendu : 2.5
console.log(findMedianSortedArrays([], [5, 6, 7]));  // attendu : 6







