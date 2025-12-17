import { createContext, useReducer } from "react";

const CartContext = createContext({
  items: [],
  add_item: (item) => {},
  removeItem: (id) => {},
  clearCart: () => {}
});

function cartReducer(state, action) {
  if (action.type === "ADD_ITEM") {
    const existingCartItem = state.items.findIndex(
      (item) => item.id === action.item.id
    );

    const updateitems = [...state.items];

    if (existingCartItem > -1) {
      const existingItem = state.items[existingCartItem];
      const updateitem = {
        ...existingItem,
        quantity: existingItem.quantity + 1,
      };

      updateitems[existingCartItem] = updateitem;
    } else {
      updateitems.push({ ...action.item, quantity: 1 });
    }

    return { ...state, items: updateitems };
  }

  if (action.type === "REMOVE_ITEM") {
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.id
    );

    const existingCartItem = state.items[existingCartItemIndex];
    const updateitems = [...state.items];

    if (existingCartItem.quantity === 1) {
      updateitems.splice(existingCartItemIndex, 1);
    } else {
      const updateitem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity - 1,
      };

      updateitems[existingCartItemIndex] = updateitem;
    }
    return { ...state, items: updateitems };
  }

  if (action.type === "CLEAR_CART"){
    return {...state, items: []}
  }
  return state;
}

export function CartContextProvider({ children }) {
  const [cart, dispatchCartItem] = useReducer(cartReducer, { items: [] });

  function add_item(item) {
    dispatchCartItem({ type: "ADD_ITEM", item });
  }

  function removeItem(id) {
    dispatchCartItem({ type: "REMOVE_ITEM", id });
  }

  function clearCart(){
    dispatchCartItem({type: "CLEAR_CART"})
  }

  const cartContext = {
    items: cart.items,
    add_item,
    removeItem,
    clearCart
  };

  console.log(cartContext)

  return <CartContext.Provider value={cartContext}>{children}</CartContext.Provider>;
}

export default CartContext;
