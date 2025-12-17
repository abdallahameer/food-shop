import Header from "./Components/Header";
import Meals from "./Components/Meals";
import { CartContextProvider } from "./assets/Store/cartContext";
import { UserProgressContextProvider } from "./assets/Store/userProgressContext.";
import Cart from "./assets/UI/Cart";
import Chickout from "./assets/UI/Chickout";
function App() {
  return (
    <UserProgressContextProvider>
      <CartContextProvider>
        <Header />
        <Meals />
        <Cart />
        <Chickout />
      </CartContextProvider>
    </UserProgressContextProvider>
  );
}

export default App;
