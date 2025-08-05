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

  removeEleFromHead() {
    if (this.head === null) {
      console.log("No ele to remove");
    } else {
      this.head = this.head.next;
      this.size--;
    }
  }

  removeEleFromTail() {
    if (this.head === null) {
      console.log("No ele to remove");
    } else if (this.head.next == null) {
      this.removeEleFromHead();
      // this.head = null;
    } else {
      let curr1 = this.head;
      let curr2 = null;
      while (curr1.next !== null) {
        curr2 = curr1;
        curr1 = curr1.next;
      }
      curr2.next = null;
      this.size--;
    }
  }

  insertElementAtIndex(ele, index) {
    if (index < 0 || index > this.size) {
      console.log("Invalid Index Position");
      return;
    }
    if (index == 0 || this.head == null) {
      this.insertElementAtHead(ele);
      return;
    }
    if (index == this.size) {
      this.insertElementAtTail(ele);
      return;
    }

    let node = new Node(ele);
    let prev = null;
    let curr = this.head;
    let i = 0;

    while (i < index) {
      prev = curr;
      curr = curr.next;
      i++;
    }
    prev.next = node;
    node.next = curr;
    this.size++;
  }

  removeElementFromGivenIndex(index) {
    if (index < 0 || index > this.size) {
      console.log("Invalid Index Position");
      return;
    }
    if (index == 0 || this.head == null) {
      this.removeEleFromHead();
      return;
    }
    if (index == this.size) {
      this.removeEleFromTail();
      return;
    }
    let prev = null;
    let curr = this.head;
    let i = 0;
    while (i < index) {
      prev = curr;
      curr = curr.next;
      i++;
    }
    prev.next = curr.next;
  }

  insertElementAtTail(ele) {
    let node = new Node(ele);
    if (this.head === null) {
      this.head = node;
    } else {
      let curr = this.head;
      while (curr.next !== null) {
        curr = curr.next;
      }
      curr.next = node;
    }
    this.size++;
  }

  reverse() {
    let prev = null;
    let curr = this.head;
    let future = this.head.next;

    while (curr != null) {
      curr.next = prev;
      prev = curr;
      curr = future;
      if (curr) {
        future = curr.next;
      }
    }
    this.head = prev;
  }

  printElements() {
    if (this.head === null) {
      console.log("No elements found");
    } else {
      let curr = this.head;
      while (curr.next !== null) {
        console.log(curr.data);
        curr = curr.next;
      }
      console.log(curr.data);
    }
  }
}

let l1 = new LinkedList();

// l1.insertElementAtHead(10);
// l1.insertElementAtHead(20);
// l1.insertElementAtHead(30);
// l1.insertElementAtHead(40);

// l1.removeEleFromHead();
// l1.insertElementAtTail(10);
// l1.insertElementAtTail(20);
// l1.insertElementAtTail(30);
// l1.insertElementAtTail(40);

l1.insertElementAtHead(10);
l1.insertElementAtTail(20);
l1.insertElementAtTail(30);
l1.insertElementAtHead(40);
l1.insertElementAtTail(50);

l1.printElements();
console.log("*************");

l1.reverse();
l1.printElements();
