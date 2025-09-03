function CoffeeMenu(props) {
    const orderedItems = props.items.sort((a, b) => a.price - b.price)
    return (
        <div>
            <h2> Coffee Menu</h2>
            <ul>
                {orderedItems.map((item, index) =>
                    <li key={index}>
                        {item.price >= 6 && (
                            <p>
                                {item.name} - ${item.price}
                            </p>

                        )}
                        {item.price < 6 && (
                            <p>
                                {item.name} - ${item.price}
                            </p>
                        )}
                    </li>
                )}
            </ul>
        </div>
    )
}

export default CoffeeMenu;