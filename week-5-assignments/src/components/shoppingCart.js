// Build a product list with add-to-cart, quantity controls, and total price calculation.


// Display a list of at least 3 products with name and price

// Each product has an Add to Cart button

// Cart section shows added items with quantities

// Increment and decrement quantity buttons in cart

// Remove item when quantity reaches 0

// Display total price of all cart items



import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Phone', price: 699 },
  { id: 3, name: 'Headphones', price: 199 }
];

export default function App() {
  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(
        item => item.id === product.id
      );

      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Increase or decrease quantity
  const updateQuantity = (id, change) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Shopping Cart</h2>

      <div style={{
        display: 'flex',
        gap: 20,
        flexWrap: 'wrap'
      }}>

        {/* Products */}
        <div style={{ flex: 1, minWidth: 250 }}>
          <h3>Products</h3>

          {PRODUCTS.map(product => (
            <div
              key={product.id}
              style={{
                border: '1px solid gray',
                padding: 12,
                marginBottom: 10,
                borderRadius: 8
              }}
            >
              <h4>{product.name}</h4>

              <p>Price: ${product.price}</p>

              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart */}
        <div style={{ flex: 1, minWidth: 250 }}>
          <h3>Cart</h3>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div
                key={item.id}
                style={{
                  border: '1px solid gray',
                  padding: 12,
                  marginBottom: 10,
                  borderRadius: 8
                }}
              >
                <h4>{item.name}</h4>

                <p>Price: ${item.price}</p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10
                }}>
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>

                <p>
                  Subtotal: ${item.price * item.quantity}
                </p>
              </div>
            ))
          )}

          <h3>Total: ${totalPrice}</h3>
        </div>

      </div>
    </div>
  );
}
