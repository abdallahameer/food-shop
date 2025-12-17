import { useContext } from "react";
import Modal from "./Modal";
import CartContext from "../Store/cartContext";
import { currencyFormating } from "../../util/currencyFormating";
import Input from "./Input";
import Button from "./Button";
import UserProgressContext from "../Store/userProgressContext.";
import useHttp from "../hooks/Hook";
import Error from "./error";

const requestConfig = {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
};

export default function Chickout() {
  const cartCtx = useContext(CartContext);
  const userProgressCtx = useContext(UserProgressContext);

  const totalPrice = cartCtx.items.reduce(
    (totalPrice, item) => totalPrice + item.quantity * item.price,
    0
  );

  const { data, isLoading, error, sendRequest, clearData } = useHttp(
    "http://localhost:3000/orders",
    requestConfig
  );

  function handleHideChickout() {
    userProgressCtx.hideChickout();
  }

  function finished() {
    userProgressCtx.hideChickout();
    cartCtx.clearCart();
    clearData();
  }

  function handleSubmite(event) {
    event.preventDefault();
    const fd = new FormData(event.target);
    const customerData = Object.fromEntries(fd.entries());

    sendRequest(
      JSON.stringify({
        order: {
          items: cartCtx.items,
          customer: customerData,
        },
      })
    );
  }

  let action = (
    <>
      <Button onlytext onClick={handleHideChickout}>
        Cancle
      </Button>

      <Button>Submit</Button>
    </>
  );

  if (isLoading) {
    action = <span>sending order data...</span>;
  }

  if (data) {
    return (
      <Modal open={userProgressCtx.progress === "chickout"} onClose={finished}>
        <h1>Success</h1>
        <p>your order is submitted.</p>
        <p className="modal-actions">
          <Button onClick={finished}>okay</Button>
        </p>
      </Modal>
    );
  }

  return (
    <Modal
      open={userProgressCtx.progress === "chickout"}
      onClose={handleHideChickout}
    >
      <form onSubmit={handleSubmite}>
        <h1>Chickout</h1>
        <p>Total amount: {currencyFormating.format(totalPrice)}</p>
        <Input label="full Name" type="text" id="name" />
        <Input label="email Adress" type="email" id="email" />
        <Input label="street" type="text" id="street" />
        <div className="control-row">
          <Input label="Postal Code" type="text" id="postal-code" />
          <Input label="City" type="text" id="city" />
        </div>
        {error && (
          <Error title="somting went wrong" message="please try later" />
        )}
        <p className="modal-actions">{action}</p>
      </form>
    </Modal>
  );
}
