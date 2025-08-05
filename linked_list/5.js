// given an linked list and index position return ele at the index position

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
/**
 *
 * @param {LinkedList} l
 */

let l1 = new LinkedList();
l1.insertElementAtHead(1);
l1.insertElementAtHead(2);
l1.insertElementAtHead(3);
l1.insertElementAtHead(4);
l1.insertElementAtHead(5);

function returnEleAtIndex(l, index) {
  let curr = l.head;
  let i = 0;
  while (i < index) {
    curr = curr.next;
    i++;
  }
  return curr.data;
}
console.log(returnEleAtIndex(l1, 3));
