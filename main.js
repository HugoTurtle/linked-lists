import LinkedList from "./linked-list.js";
import Node from "./node.js";

const list = new LinkedList();
const dog = new Node("dog");
const cat = new Node("cat");
const parrot = new Node("parrot");
const hamster = new Node("hamster");
const snake = new Node("snake");
const turtle = new Node("turtle");

list.append(dog);
list.append(cat);
list.append(parrot);
list.append(hamster);
list.append(snake);
list.prepend(turtle);

console.log(list.toString());
