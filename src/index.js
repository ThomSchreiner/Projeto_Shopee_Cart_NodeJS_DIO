import {
  addItemToCart,
  deleteItemFromCart,
  removeItemFromCart,
  calculateTotal,
  showCart,
} from "./services/cart.js";
import { createItem } from "./services/item.js";

const myCart = [];

const item1 = createItem("Notebook", 2500, 4);
const item2 = createItem("Mouse", 150, 1);

addItemToCart(myCart, item1);
addItemToCart(myCart, item2);

deleteItemFromCart(myCart, item2.id);
removeItemFromCart(myCart, item1.id);

showCart(myCart);
calculateTotal(myCart);
