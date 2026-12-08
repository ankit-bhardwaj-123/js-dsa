root = [3, 3, null, 4, 2];

var goodNodes = function (root) {
  if (!root) return 0;
  let total = 0;
  const dfs = function (node, maxSoFar) {
    if (!node) return;
    if (node.val >= maxSoFar) {
      maxSoFar = node.val;
      total += 1;
    }
    dfs(node.left, maxSoFar);
    dfs(node.right, maxSoFar);
  };
  dfs(root, root.val);
  return total;
};
