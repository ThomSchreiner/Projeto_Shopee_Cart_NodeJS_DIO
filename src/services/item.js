export const createItem = (name, price, quantity) => {
  return { id: Date.now().toString(), name, price, quantity, subTotal: () => price * quantity };
};
