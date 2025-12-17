import { useContext } from "react";
import CartContext from "../assets/Store/cartContext";
import logoimg from "../assets/logo.jpg";
import Button from "../assets/UI/Button";
import UserProgressContext from "../assets/Store/userProgressContext.";
export default function Header() {
  const cartCtx = useContext(CartContext);
  const userProgressCtx = useContext(UserProgressContext)

  const totalCartItems = cartCtx.items.reduce((totalNumbersOfItems, item) => {
    return totalNumbersOfItems + item.quantity;
  }, 0);

  function handleShowCart(){
    userProgressCtx.showCart()
  }


  return (
    <header id="main-header">
      <div id="title">
        <img src={logoimg} alt="a resturant" />
        <h1> ReactFoody</h1>
      </div>
      <nav>
        <Button onlytext onClick={handleShowCart}>
          Cart ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}
