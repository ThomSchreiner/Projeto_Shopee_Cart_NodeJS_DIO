export const createItem = (name, price, quantity) => {
  const id = Math.random().toString(36).substr(2, 9);
  return { id, name, price, quantity, subTotal: () => price * quantity };
};
