import { useContext } from "react";
import "./CartItems.css";
import { AppContext } from "../../Context/AppContext.jsx";

export const CartItems = () => {
  const { cartItems, removeFromCart, updateQuantity } =
    useContext(AppContext);

  return (
    <div className="p-3 h-100 overflow-y-auto">
      {cartItems.length === 0 ? (
        <p className="text-light">Your cart is Empty</p>
      ) : (
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <div
              key={item.itemId}
              className="cart-item mb-3 p-3 bg-dark rounded"
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="mb-0 text-light">{item.name}</h6>
                <p className="mb-0 text-light">
                  {(item.price * item.quantity).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })}
                </p>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      updateQuantity(item.itemId, item.quantity - 1)
                    }
                  >
                    <i className="bi bi-dash"></i>
                  </button>

                  <span className="text-light">{item.quantity}</span>

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      updateQuantity(item.itemId, item.quantity + 1)
                    }
                  >
                    <i className="bi bi-plus"></i>
                  </button>
                </div>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(item.itemId)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};