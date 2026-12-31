class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class SingleLinkedList {
  constructor() {
    this.head = null;
  }

  insertAtIndex(index, value) {
    const newNode = new Node(value);

    if (index === 0) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }

    let current = this.head;
    let count = 0;

    while (current) {
      if (count === index - 1) {
        const nextNode = current.next;

        current.next = newNode;
        newNode.next = nextNode;
        return;
      }

      current = current.next;
      count++;
    }
  }
}

const list = new SingleLinkedList();
list.insertAtIndex(0, 'a');
list.insertAtIndex(1, 'b');
list.insertAtIndex(2, 'd');
list.insertAtIndex(2, 'c');
console.log(JSON.stringify(list.head)); // a -> b -> c -> d
