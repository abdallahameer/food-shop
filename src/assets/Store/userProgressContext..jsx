import { createContext, useState } from "react";

const UserProgressContext = createContext({
  progress: "",
  showCart: () => {},
  hideCart: () => {},
  showChickout: () => {},
  hideChickout: () => {},
});

export function UserProgressContextProvider({ children }) {
  const [UserProgress, setUserProgress] = useState("");

  function showCart() {
    setUserProgress("cart");
  }

  function hideCart() {
    setUserProgress("");
  }

  function showChickout() {
    setUserProgress("chickout");
  }

  function hideChickout() {
    setUserProgress("");
  }

  const userProgressCtx = {
    progress: UserProgress,
    showCart,
    hideCart,
    showChickout,
    hideChickout,
  };

  return (
    <UserProgressContext.Provider value={userProgressCtx}>{children}</UserProgressContext.Provider>
  );
}


export default UserProgressContext