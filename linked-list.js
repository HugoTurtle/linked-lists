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
        let size = 0;

        while(node) {
            size++;
            node = node.next;
        }
        return size;
    }
    getHead() {
        if(!this.head) return undefined;
        return this.head.data;
    }
    getTail() {
        if(!this.head) return undefined;

        let node = this.head;
        while(node) {
            if(!node.next) return node.data;
            node = node.next;
        }
    }
    at(index) {
        let counter = 0;
        let node = this.head;

        while(node) {
            if(counter === index) return node.data;
            counter++;
            node = node.next
        }
        return undefined;
    }
    pop(){
        if(!this.head) return undefined;
        
        let headValue = this.head.data;
        this.head = this.head.next;

        return headValue;
    }
    contains(value) {
        let node = this.head;
        while(node) {
            if(value === node.data) return true;
            node = node.next;
        }
        return false;
    }
    findIndex(value){
        let node = this.head;
        let counter = 0;

        while(node) {
            if(value === node.data) return counter;
            counter++;
            node = node.next;
        }
        return -1;
    }
    toString() {
        let node = this.head;
        let string = "";
        if(!this.head) return string;

        while(node) {
            string += `(${node.data}) -> `
            if(!node.next) string += "null"
            node = node.next;
        }
        return string;
    }
}