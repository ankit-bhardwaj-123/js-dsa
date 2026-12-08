// top-bottom dfs

// postorder
var invertTree = function (root) {
  if (root == null) {
    return null;
  }
  invertTree(root.left);
  invertTree(root.right);
  [root.left, root.right] = [root.right, root.left];
  return root;
};

// preorder
var invertTree = function (root) {
  if (root == null) {
    return null;
  }
  [root.left, root.right] = [root.right, root.left];
  invertTree(root.left);
  invertTree(root.right);
  return root;
};

// bfs

var invertTree = function (root) {
  if (!root) return null;
  queue = [root];
  head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    [node.left, node.right] = [node.right, node.left];
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return node;
};
