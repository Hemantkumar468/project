// Please don't change the pre-written code
// Import the necessary modules here

let cartId = 0;
export class cartModel {
  constructor(userId, productId, quantity) {
    this.Id = ++cartId;
    this.userId = userId;
    this.productId = productId;
    this.quantity = Number(quantity);
  }
}
const cartItems = [new cartModel(1, 2, 5), new cartModel(3, 3, 10)];

export const addToCart = (userId, productId, quantity) => {
    
    const newCartItem = new cartModel(userId, productId, quantity);
  let newItemFlag = true;

  for (let i=0 ; i< cartItems.length ; i++) {
    if (cartItems[i].userId == userId && cartItems[i].productId == productId) {
  cartItems[i].quantity += Number(quantity);
      newItemFlag = false;
    }
  }

  if (newItemFlag) {
    cartItems.push(newCartItem);
  }

  return { success: true, item: cartItems };
};

export const removeFromCart = (userId, cartItemId) => {
  const index = cartItems.findIndex(
    (item) => item.Id == cartItemId && item.userId == userId
  );


  if (index >= 0) {
    const itemToDelete = cartItems[index];
    cartItems.splice(index, 1);
    return { success: true, deletedCartItem: itemToDelete };
  } else {
    return { success: false, message: "operation not allowed" };
  }
};
