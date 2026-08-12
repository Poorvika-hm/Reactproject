import { useState } from "react";
import Product from "./Product";
import Login from "./Login";
import "./App.css";

function App() {

  // =========================
  // LOGIN
  // =========================

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);


  // =========================
  // PRODUCTS
  // =========================

  const products = [
    {
      id: 1,
      name: "Keyboard",
      category: "Computer Accessories",
      price: 1500,
      icon: "⌨️"
    },

    {
      id: 2,
      name: "Bluetooth Speaker",
      category: "JBL Go",
      price: 2800,
      icon: "🔊"
    },

    {
      id: 3,
      name: "Mouse",
      category: "Computer Accessories",
      price: 800,
      icon: "🖱️"
    },

    {
      id: 4,
      name: "Headphones",
      category: "Wireless",
      price: 2200,
      icon: "🎧"
    }
  ];


  // =========================
  // CART
  // =========================

  const [cart, setCart] = useState([]);


  // =========================
  // PAYMENT
  // =========================

  const [showPayment, setShowPayment] =
    useState(false);

  const [paymentMethod, setPaymentMethod] =
    useState("card");


  // =========================
  // ORDER SUCCESS
  // =========================

  const [orderSuccess, setOrderSuccess] =
    useState(false);


  // =========================
  // LOGIN PAGE
  // =========================

  if (!isLoggedIn) {

    return (
      <Login
        onLogin={() =>
          setIsLoggedIn(true)
        }
      />
    );

  }


  // =========================
  // ORDER SUCCESS PAGE
  // =========================

  if (orderSuccess) {

    return (

      <div className="success-page">

        <div className="success-box">

          <div className="success-icon">
            ✓
          </div>

          <h1>
            Order Successful!
          </h1>

          <p>
            Thank you for your order.
          </p>

          <p>
            Your order has been placed
            successfully.
          </p>

          <div className="order-message">

            🎉 Your order is confirmed!

          </div>

          <button
            className="continue-button"
            onClick={() =>
              setOrderSuccess(false)
            }
          >
            Continue Shopping
          </button>

        </div>

      </div>

    );

  }


  // =========================
  // ADD TO CART
  // =========================

  function addToCart(product) {

    const existingProduct =
      cart.find(
        (item) =>
          item.id === product.id
      );


    if (existingProduct) {

      setCart(

        cart.map((item) =>

          item.id === product.id

            ? {
              ...item,
              quantity:
                item.quantity + 1
            }

            : item

        )

      );

      alert(
        product.name +
        " quantity increased!"
      );

    } else {

      setCart([

        ...cart,

        {
          ...product,
          quantity: 1
        }

      ]);

      alert(
        product.name +
        " added to cart!"
      );

    }

  }


  // =========================
  // REMOVE FROM CART
  // =========================

  function removeFromCart(id) {

    const item =
      cart.find(
        (product) =>
          product.id === id
      );


    setCart(

      cart.filter(
        (product) =>
          product.id !== id
      )

    );


    alert(
      item.name +
      " removed from cart!"
    );

  }


  // =========================
  // TOTAL ITEMS
  // =========================

  const totalItems =
    cart.reduce(

      (total, item) =>
        total + item.quantity,

      0

    );


  // =========================
  // TOTAL PRICE
  // =========================

  const totalPrice =
    cart.reduce(

      (total, item) =>
        total +
        item.price *
        item.quantity,

      0

    );


  // =========================
  // PROCEED TO PAY
  // =========================

  function proceedToPay() {

    if (cart.length === 0) {

      alert(
        "Your cart is empty!"
      );

    } else {

      setShowPayment(true);

    }

  }


  // =========================
  // MAKE PAYMENT
  // =========================

  function makePayment() {

    setShowPayment(false);

    setCart([]);

    setOrderSuccess(true);

  }


  // =========================
  // SHOPPING PAGE
  // =========================

  return (

    <div className="page">


      {/* HEADER */}

      <header>

        <h1>
          🛒 Checkout
        </h1>

        <p>
          Review your selected items
          before placing the order.
        </p>

      </header>


      {/* MAIN CONTAINER */}

      <div className="container">


        {/* =========================
            PRODUCTS
        ========================= */}

        <div className="products-section">

          <h2>
            Products
          </h2>

          <div className="products">

            {products.map(
              (product) => (

                <Product
                  key={product.id}
                  product={product}
                  addToCart={addToCart}
                />

              )
            )}

          </div>

        </div>


        {/* =========================
            CART SUMMARY
        ========================= */}

        <div className="cart-summary">

          <h2>
            Cart Summary
          </h2>


          {/* TOTAL */}

          <div className="summary">

            <div className="summary-row">

              <span>
                Total Items
              </span>

              <strong>
                {totalItems}
              </strong>

            </div>


            <div className="summary-row">

              <span>
                Total Price
              </span>

              <strong>
                Rs.{" "}
                {totalPrice.toLocaleString()}
              </strong>

            </div>

          </div>


          {/* CART ITEMS */}

          <div className="cart-items">

            {cart.length === 0 ? (

              <p className="empty">
                Your cart is empty
              </p>

            ) : (

              cart.map((item) => (

                <div
                  className="cart-item"
                  key={item.id}
                >

                  <div className="cart-product">

                    <div className="small-icon">

                      {item.icon}

                    </div>


                    <div>

                      <h3>
                        {item.name}
                      </h3>

                      <p>
                        {item.category}
                      </p>

                      <small>

                        Quantity:
                        {" "}
                        {item.quantity}

                        {" | "}

                        Price:
                        {" "}
                        Rs.{" "}
                        {item.price.toLocaleString()}

                      </small>

                    </div>

                  </div>


                  <button
                    className="remove"
                    onClick={() =>
                      removeFromCart(
                        item.id
                      )
                    }
                  >
                    Remove
                  </button>

                </div>

              ))

            )}

          </div>


          {/* PROCEED TO PAY */}

          <button
            className="checkout"
            onClick={proceedToPay}
          >
            Proceed to Pay
          </button>

        </div>

      </div>


      {/* =========================
          PAYMENT POPUP
      ========================= */}

      {showPayment && (

        <div className="payment-overlay">

          <div className="payment-box">


            {/* CLOSE */}

            <button
              className="close-button"
              onClick={() =>
                setShowPayment(false)
              }
            >
              ×
            </button>


            <h2>
              💳 Proceed to Pay
            </h2>


            <p className="payment-total">
              Total Amount
            </p>


            <h1>
              Rs.{" "}
              {totalPrice.toLocaleString()}
            </h1>


            <h3>
              Select Payment Method
            </h3>


            {/* CARD */}

            <label
              className="payment-option"
            >

              <input
                type="radio"
                name="payment"
                value="card"
                checked={
                  paymentMethod ===
                  "card"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              💳 Credit / Debit Card

            </label>


            {/* UPI */}

            <label
              className="payment-option"
            >

              <input
                type="radio"
                name="payment"
                value="upi"
                checked={
                  paymentMethod ===
                  "upi"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              📱 UPI

            </label>


            {/* CASH */}

            <label
              className="payment-option"
            >

              <input
                type="radio"
                name="payment"
                value="cod"
                checked={
                  paymentMethod ===
                  "cod"
                }
                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }
              />

              💵 Cash on Delivery

            </label>


            {/* CARD DETAILS */}

            {paymentMethod ===
              "card" && (

                <div
                  className="payment-details"
                >

                  <input
                    type="text"
                    placeholder="Card Number"
                  />

                  <div
                    className="card-row"
                  >

                    <input
                      type="text"
                      placeholder="MM/YY"
                    />

                    <input
                      type="text"
                      placeholder="CVV"
                    />

                  </div>

                </div>

              )}


            {/* UPI */}

            {paymentMethod ===
              "upi" && (

                <div
                  className="payment-details"
                >

                  <input
                    type="text"
                    placeholder="Enter UPI ID"
                  />

                </div>

              )}


            {/* PAY NOW */}

            <button
              className="pay-button"
              onClick={makePayment}
            >

              Pay Now - Rs.{" "}
              {totalPrice.toLocaleString()}

            </button>


            {/* CANCEL */}

            <button
              className="cancel-button"
              onClick={() =>
                setShowPayment(false)
              }
            >
              Cancel
            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default App;