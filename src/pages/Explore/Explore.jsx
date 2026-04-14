import React, { useState } from "react";
import "./Explore.css";
import { useContext } from "react";
import { AppContext } from "../../Context/AppContext.jsx";
import { DisplayCategories } from "../../Components/DisplayCategories/DsiplayCategories.jsx";
import { DisplayItems } from "../../Components/DisplayItems/DisplayItems.jsx";
import { CartItems } from "../../Components/CartItems/CartItems.jsx";
import { CartSummary } from "../../Components/CartSummary/CartSummary.jsx";
import CustomerForm from "../../Components/CustomerForm/CustomerForm.jsx";

function Explore() {
  const { categories } = useContext(AppContext);
  const [selectedCategories, setSelectedCategories] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  return (
    <div className="explore-container text-light">
      <div className="left-column">
        <div className="first-row" style={{ overflowY: "auto" }}>
          <DisplayCategories
            categories={categories}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
        </div>
        <hr className="horizontal-line" />
        <div className="second-row" style={{ overflowY: "auto" }}>
          <DisplayItems selectedCategory={selectedCategories} />
        </div>
      </div>
      <div className="right-column d-flex flex-column">
        <div
          className="customer-form-container"
          style={{ height: "15%", overflowY: "auto" }}
        >
          <CustomerForm
            customerName={customerName}
            mobileNumber={mobileNumber}
            setCustomerName={setCustomerName}
            setMobileNumber={setMobileNumber}
          />
        </div>
        <hr className="my-3 text-light" />
        <div
          className="cart-item-container"
          style={{ height: "55%", overflowY: "auto" }}
        >
          <CartItems />
        </div>
        <div className="cart-summary-container" style={{ height: "30%" }}>
          <div className="cart-summary-container" style={{ height: "30%" }}>
            <CartSummary
              customerName={customerName}
              mobileNumber={mobileNumber}
              setCustomerName={setCustomerName}
              setMobileNumber={setMobileNumber}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Explore;
