import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { coffeeItems } from "./coffee-items";
import OrderForm from "./OrderForm";

function App() {
  const [showMenu, setShowMenu] = useState(false);

  function handleClick() {
    if (showMenu == false) {
      setShowMenu(true);
    } else {
      setShowMenu(false);
    }
  }

  return (
    <>
      <button onClick={handleClick}>Show menu</button>
      {showMenu && <CoffeeMenu items={coffeeItems} />}
    </>
  );
}
