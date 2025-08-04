export const addItemToCart = (cart, item) => {
  cart.push(item);
};

export const deleteItemFromCart = (cart, itemId) => {
  const index = cart.findIndex((item) => item.id === itemId);
  if (index !== -1) {
    cart.splice(index, 1);
  } else {
    console.log("Item not found in cart.");
  }
};

export const removeItemFromCart = (cart, itemId) => {
  const index = cart.findIndex((item) => item.id === itemId);
  if (index !== -1) {
    cart[index].quantity -= 1;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  } else {
    console.log("Item not found in cart.");
  }
};

export const calculateTotal = (cart) => {
  console.log("Total: R$");
  console.log(`R$${cart.reduce((total, item) => total + item.subTotal(), 0)}`);
};

export const showCart = (cart) => {
  console.log("Cart List:");
  cart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$${item.price} | ${item.quantity}x | Subtotal R$${item.subTotal()}`
    );
  });
};
