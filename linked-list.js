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
    size() {
        let node = this.head;
        let size = 1;

        if(!this.head) return 0;

        while(node.next) {
            node = node.next;
            size++;
        }
        return size;
    }
    getHead() {
        if(!this.head) return undefined;
        return this.head.data;
    }
}