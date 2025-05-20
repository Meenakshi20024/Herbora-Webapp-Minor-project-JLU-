import React, { useContext, useState } from "react";
import "./checkout.css";
import { ShopContext } from "../context/shop-context";

export const Checkout = ({ setActivePage }) => {
  const { getTotalCartAmount } = useContext(ShopContext);
  const subtotal = getTotalCartAmount();
  const tax = 30;
  const shipping = 0;
  const total = subtotal + tax;

  const [selectedPayment, setSelectedPayment] = useState("Card");
  const [billingDetails, setBillingDetails] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
  });

  const handleInputChange = (e) => {
    setBillingDetails({ ...billingDetails, [e.target.name]: e.target.value });
  };

  const handlePaymentSelection = (method) => {
    setSelectedPayment(method);
  };

  const handleSubmit = () => {
    alert(`Order placed successfully!\nPayment via: ${selectedPayment}`);
    setActivePage("shop"); // ✅ Return to Shop page after order
  };

  return (
    <div className="checkout-page">
      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-item">Subtotal: Rs {subtotal}</div>
        <div className="summary-item">Shipping: Free</div>
        <div className="summary-item">Tax: Rs {tax}</div>
        <div className="summary-item total">Total: Rs {total}</div>
      </div>

      <div className="payment-method">
        <h2>Payment Method</h2>
        {["Card", "UPI", "Paytm", "COD"].map((method) => (
          <div
            key={method}
            className={`payment-option ${selectedPayment === method ? "selected" : ""}`}
            onClick={() => handlePaymentSelection(method)}
          >
            <h4>
              {{
                Card: "💳 Debit/Credit Card",
                UPI: "📱 UPI",
                Paytm: "🖨️ Netbanking",
                COD: "💵 Cash on Delivery",
              }[method]}
            </h4>
            <p>
              {{
                Card: "Pay securely with your card",
                UPI: "Google Pay , PhonePe , Paytm , Bhim , Razor Pay",
                Paytm: "Pay via your bank account",
                COD: "Pay when you receive",
              }[method]}
            </p>
          </div>
        ))}

        <div className="billing-details">
          <h2>Billing Details</h2>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={billingDetails.fullName}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={billingDetails.phoneNumber}
            onChange={handleInputChange}
          />
          <textarea
            name="address"
            placeholder="Address"
            value={billingDetails.address}
            onChange={handleInputChange}
          />
        </div>

        <button className="total-button" onClick={handleSubmit}>
          Pay Rs {total} & Place Order
        </button>

        <button className="continue-button" onClick={() => setActivePage("shop")}>
          ← Continue Shopping
        </button>
      </div>
    </div>
  );
};
