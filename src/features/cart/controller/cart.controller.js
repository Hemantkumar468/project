// ─── cart.controller.js ──────────────────────────────────────────────────────
// Please don't change the pre-written code
import { addToCart, removeFromCart } from '../model/cart.model.js';

export const addToCartController = (req, res) => {
  const userId = req.userId;
  const { productId, quantity } = req.query;

  // Validate query params
  if (!productId || !quantity) {
    return res.status(400).json({ success: false, msg: "productId and quantity are required." });
  }

  // if (isNaN(productId) || isNaN(quantity) || Number(quantity) <= 0) {
  //   return res.status(400).json({ success: false, msg: "Invalid productId or quantity." });
  // }

  // Returns the full updated cart array for this user
  const userCart = addToCart(userId, Number(productId), Number(quantity));
  if (userCart.success) {
    return res.status(200).json(userCart)
  }else{
    res.status(400).json({success:false ,msg:"invaild id for the cart item"})
  }
  res.send(req.query);
};

export const removeFromCartController = (req, res) => {
  const userId = req.userId;
  const cartItemId = req.params.itemId;

  const removed = removeFromCart(userId, cartItemId);

  if (removed.success) {
    // ✅ Exact format specified in the instructions
    return res.status(200).json(removed);
  }

  return res.status(400).json(removed);
};