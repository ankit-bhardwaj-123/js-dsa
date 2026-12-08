// DFS PREORDER

// root = [5,4,8,11,null,13,4,7,2,null,null,null,1]
// targetSum = 22

// var hasPathSum = function(root, targetSum) {
//     if(!root) return false
//     const reminder = targetSum - root.val
//     if (!root.left && !root.right){
//         return reminder===0
//     }
//     return (
//         hasPathSum(root.left, reminder) || hasPathSum(root.right, reminder)
//     )
// };









// DFS POSTORDER
// root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1];
// targetSum = 22;

// var hasPathSum = function (root, targetSum) {
//   if (!root) return false;

//   const getSum = function (node) {
//     if (!node) return [];
//     if (!node.left && !node.right) return [node.val];

//     const x = getSum(node.left);
//     const y = getSum(node.right);

//     return [...x, ...y].map((sum) => sum + node.val);
//   };

//   return getSum(root).includes(targetSum);
// };
