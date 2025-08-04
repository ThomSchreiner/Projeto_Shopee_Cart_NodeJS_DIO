import {
  addItemToCart,
  deleteItemFromCart,
  removeItemFromCart,
  calculateTotal,
  showCart,
} from "./services/cart.js";
import { createItem } from "./services/item.js";

const myCart = [];

const item1 = createItem("Notebook", 2500, 2);
const item2 = createItem("Mouse", 150, 1);

console.log(item1);
console.log(item2);
console.log(item1.subTotal());
