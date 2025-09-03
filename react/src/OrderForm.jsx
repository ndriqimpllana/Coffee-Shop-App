import { useState } from "react";

function OrderForm({ onAddOrder }) {
  const [name, setName] = useState("");
  const [drink, setDrink] = useState("");
  const [sugar, setSugar] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();
    onAddOrder({ name, drink, sugar });
    setName("");
    setDrink("");
    setSugar(0);
  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <h2>📋 Place Your Order</h2>

      <inputtype ="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <inputtype ="text"
        placeholder="Drink"
        value={drink}
        onChange={(e) => setDrink(e.target.value)}
        required
      />

      <inputtype ="number"
        placeholder="Sugar"
        value={sugar}
        onChange={(e) => setSugar(Number(e.target.value))}
      />

      <button type="submit">Order Now</button>
    </form>
    </>
  );
}

export default OrderForm;

