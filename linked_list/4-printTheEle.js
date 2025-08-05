// function to print the even elements froma  linked list.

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

function printEvenEle(l) {
  let head = l.head;

  let curr = head;
  while (curr !== null) {
    if (curr.data % 2 == 0) {
      console.log(curr.data);
    }
    curr = curr.next;
  }

}
printEvenEle(l1)
