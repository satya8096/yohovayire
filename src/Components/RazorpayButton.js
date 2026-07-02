import React, { useEffect, useRef } from "react";

function RazorpayButton() {
  const buttonContainer = useRef(null);

  useEffect(() => {
    // Prevent duplicate buttons
    buttonContainer.current.innerHTML = "";

    const script = document.createElement("script");

    script.src = "https://checkout.razorpay.com/v1/payment-button.js";

    script.async = true;

    script.setAttribute("data-payment_button_id", "pl_T6kAMQ9DTI4X6L");

    buttonContainer.current.appendChild(script);
  }, []);

  return (
    <div className="razorpay-payment">
      <form ref={buttonContainer}></form>
    </div>
  );
}

export default RazorpayButton;
