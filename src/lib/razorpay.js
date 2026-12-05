// src/lib/razorpay.js

let loaderPromise = null;

export function loadRazorpayScript() {
  if (window.Razorpay) return Promise.resolve(true);
  if (loaderPromise) return loaderPromise;

  loaderPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  return loaderPromise;
}

/**
 * Open Razorpay checkout.
 * @param {object} opts
 * @param {string} opts.keyId
 * @param {string} opts.orderId
 * @param {number} opts.amount        — amount in paise (₹ × 100)
 * @param {string} opts.currency
 * @param {string} opts.name
 * @param {string} opts.description
 * @param {object} [opts.prefill]
 * @param {function} opts.onSuccess   — ({razorpay_order_id, razorpay_payment_id, razorpay_signature})
 * @param {function} [opts.onFailure] — (Error)
 */
export async function openRazorpayCheckout(opts) {
  const loaded = await loadRazorpayScript();
  if (!loaded) {
    opts.onFailure?.(new Error("Failed to load Razorpay SDK"));
    return;
  }

  const rzp = new window.Razorpay({
    key: opts.keyId,
    order_id: opts.orderId,
    amount: opts.amount,
    currency: opts.currency || "INR",
    name: opts.name || "HRMS",
    description: opts.description || "Subscription payment",
    prefill: opts.prefill || {},
    theme: { color: "#E65F2B" },
    handler: (response) => {
      opts.onSuccess?.({
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
      });
    },
    modal: {
      ondismiss: () => opts.onFailure?.(new Error("Checkout closed")),
    },
  });

  rzp.on("payment.failed", (resp) => {
    opts.onFailure?.(new Error(resp?.error?.description || "Payment failed"));
  });

  rzp.open();
}