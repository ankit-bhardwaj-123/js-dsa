class Node {
  constructor(value) {
    this.left = null;
    this.right = null;
    this.value = value;
  }
}

function insert(root, value) {
  if (!root) return new Node(value);
  if (root.value === value) return root;

  if (root.value > value) {
    root.left = insert(root.left, value);
  } else {
    root.right = insert(root.right, value);
  }

  return root;
}

function search(root, value) {
  if (!root) {
    console.log("element not found");
    return null;
  }
  if (root.value === value) {
    console.log("element found");
    return value;
  }
  if (root.value > value) {
    return search(root.left, value);
  } else {
    return search(root.right, value);
  }
}

function getSuccessor(root) {
  root = root.right;
  while (root && root.left) {
    root = root.left;
  }
  return root;
}

function deleteNode(root, value) {
  if (!root) return root;

  if (root.value > value) {
    root.left = deleteNode(root.left, value);
  } else if (root.value < value) {
    root.right = deleteNode(root.right, value);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;

    const succ = getSuccessor(root);
    root.value = succ.value;
    root.right = deleteNode(root.right, succ.value);
  }

  return root;
}