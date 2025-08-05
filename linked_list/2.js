// function to find the sum of the elements of the linked list.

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

function sumOfEleInLL(l) {
  let head = l.head;

  if (head == null) {
    return 0;
  }
  
  let sum = 0;
  let curr = head;

  while (curr.next != null) {
    sum = sum + curr.data;
    curr = curr.next;
  }
  sum = sum + curr.data;
  return sum;
}

let res =sumOfEleInLL(l1)
console.log(res)