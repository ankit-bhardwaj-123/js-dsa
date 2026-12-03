function levelorder(root){
    if(!root){
        return
    }
    queue = [root]
    head = 0
    while(head < queue.length){
        const node = queue[head++]
        console.log(node.val)
        if(node.left)queue.push(node.left)
        if(node.right)queue.push(node.right)
    }
}