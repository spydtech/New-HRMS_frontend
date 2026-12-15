// src/admin/options/accountdetailes/PaymentButton.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import { paymentsAPI } from "../../../services/api";

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const PaymentButton = ({ planId, planName, amount, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) throw new Error("Razorpay SDK failed to load.");

      const { data } = await paymentsAPI.createOrder(planId);

      const options = {
        key: data.key_id,
        amount: data.amount,
        currency: data.currency,
        name: "HRMS Subscription",
        description: `Upgrade to ${planName}`,
        order_id: data.order_id,
        handler: async function (response) {
          // ✅ CRITICAL: verify the signature and activate the subscription
          try {
            const verified = await paymentsAPI.verify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.success("Payment successful! Subscription activated.");
            if (verified.data.invoice_email && !verified.data.invoice_email.sent) {
              toast.warn(`${verified.data.invoice_email.reason}. You can resend it from Billing History.`);
            }
            if (onSuccess) onSuccess();
          } catch (err) {
            const msg =
              err?.response?.data?.detail ||
              err?.message ||
              "Payment received but activation failed. Please contact support.";
            toast.error(msg);
          }
        },
        prefill: { name: "", email: "" },
        theme: { color: "#E65F2B" },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error(error?.message || "Payment failed to start.");
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="mt-5 w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-primary-hover disabled:opacity-60"
    >
      {loading ? "Processing..." : `Pay ₹${amount}`}
    </button>
  );
};

export default PaymentButton;