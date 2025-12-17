import Modal from "./Modal";
import CartContext from "../Store/cartContext";
import { currencyFormating } from "../../util/currencyFormating";
import Button from "./Button";
import { useContext } from "react";
import UserProgressContext from "../Store/userProgressContext.";
import CartItem from "./Cartitem";

export default function Cart() {
  const cartCxt = useContext(CartContext);
  const userProgressCtx = useContext(UserProgressContext);

  const totalPrice = cartCxt.items.reduce(
    (totalPrice, item) => totalPrice + item.quantity * item.price,
    0
  );

  function handleHideCart() {
    userProgressCtx.hideCart();
  }

  function handleShowChickout() {
    userProgressCtx.showChickout();
  }

  const chicking = userProgressCtx.progress === "cart"

  return (
    <Modal
      className="cart"
      open={chicking}
      onClose={chicking ? handleHideCart : null}
    >
      <h1>your cart</h1>

      <ul>
        {cartCxt.items.map((item) => (
          <CartItem
            key={item.id}
            name={item.name}
            quantity={item.quantity}
            price={item.price}
            onIncrease={() => cartCxt.add_item(item)}
            onDecrease={() => cartCxt.removeItem(item.id)}
          />
        ))}
      </ul>
      <p className="cart-total">{currencyFormating.format(totalPrice)}</p>
      <p>
        <Button onlytext onClick={handleHideCart}>
          Close
        </Button>
        {cartCxt.items.length > 0 ? (
          <Button onClick={handleShowChickout}>Go to chickout</Button>
        ) : null}
      </p>
    </Modal>
  );
}
