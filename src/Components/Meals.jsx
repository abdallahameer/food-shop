import MealItem from "./MealItem";
import useHttp from "../assets/hooks/Hook";
import Error from "../assets/UI/error";
const requestConfig = {};

export default function Meals() {
  const {
    data: loadedMeals,
    isLoading,
    error,
  } = useHttp('http://localhost:3000/meals', requestConfig, []);

  console.log(loadedMeals)

  if (isLoading) {
    return <p className="center">Fetching meals...</p>;
  }

  if(error){
    return <Error title="Error" message={error.message}/>
  }

  return (
    <ul id="meals">
      {loadedMeals.map((meal) => (
        <MealItem key={meal.id} meal={meal} />
      ))}
    </ul>
  );
}
