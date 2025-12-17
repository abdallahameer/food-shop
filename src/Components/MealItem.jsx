import { useContext } from "react";
import CartContext from "../assets/Store/cartContext";
import { currencyFormating } from "../util/currencyFormating";

import Button from "../assets/UI/Button";

export default function MealItem({meal}) {

  const cartCtx = useContext(CartContext)

  function addItemToCart(){
    cartCtx.add_item(meal)
  }

  return (
    <li className="meal-item">
      <article>
        <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
        <div>
            <h1>{meal.name}</h1>
            <p className="meal-item-price">{currencyFormating.format(meal.price)}</p>
            <p className="meal-item-description">{meal.description}</p>
        </div>
        <p className="meal-item-action">
            <Button onClick={addItemToCart}>add to Cart</Button>
        </p>
      </article>
    </li>
  );
}
