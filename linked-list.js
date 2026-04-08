export default class LinkedList {
    constructor() {
        this.head = null;
    }
    append(node) {
        if(!this.head) {
            this.head = node;
        } else {
            let currentNode = this.head;
            while(currentNode.next) {
                currentNode = currentNode.next;
            }
            currentNode.next = node;
        }

    }
    prepend(node) {
        let temp = this.head;
        this.head = node;
        node.next = temp;
    }
}