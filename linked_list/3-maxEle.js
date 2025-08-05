// function to find the maximum ele in linked list

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }
  insertElementAtHead(ele) {
    let node = new Node(ele);
    if (this.head == null) {
      this.head = node;
    } else {
      node.next = this.head;
      this.head = node;
    }
    this.size++;
  }
}

let l1 = new LinkedList();
l1.insertElementAtHead(10);
l1.insertElementAtHead(20);
l1.insertElementAtHead(30);
l1.insertElementAtHead(40);
l1.insertElementAtHead(5);

function maxEle(l) {
  let head = l.head;

  let max = -Infinity;
  let curr = head;

  while (curr.next != null) {
    if (curr.data > max) {
      max = curr.data;
    }
    curr = curr.next;
    if (max > curr.data) {
      return max;
    } else {
      max = curr.data;
    }
  }
  return max
}

let res = maxEle(l1);
console.log(res);
