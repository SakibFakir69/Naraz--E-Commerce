import React, { useContext } from "react";
import { AuthContext } from "../Provider/ContextProvider";

const Checkout = () => {
  const { mapAddToCard } = useContext(AuthContext);

  const subtotal = mapAddToCard.reduce(
    (sum, item) => sum + Number(item.total_price),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT – SHIPPING FORM */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            🚚 Shipping Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input className="input input-bordered w-full" placeholder="Full Name" />
            <input className="input input-bordered w-full" placeholder="Phone Number" />
            <input className="input input-bordered w-full" placeholder="Email" />
            <input className="input input-bordered w-full" placeholder="City" />

            <textarea
              className="textarea textarea-bordered md:col-span-2"
              placeholder="Full Address"
            />
          </div>

          <button className="mt-6 w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-lg font-semibold">
            Save Shipping Info
          </button>
        </div>

        {/* RIGHT – ORDER SUMMARY */}
        <div className="bg-white rounded-2xl shadow-lg p-6 h-fit sticky top-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            🧾 Order Summary
          </h2>

          <div className="space-y-4 max-h-80 overflow-y-auto">
            {mapAddToCard.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border-b pb-3"
              >
                <img
                  src={item.product_image}
                  className="w-14 h-14 rounded-lg object-cover"
                  alt=""
                />

                <div className="flex-1">
                  <p className="font-medium text-gray-800">
                    {item.product_title}
                  </p>
                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold text-teal-600">
                  ৳ {item.total_price}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3 mt-6">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>৳ {subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Delivery</span>
              <span className="text-green-600">Free</span>
            </div>

            <hr />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>৳ {subtotal.toFixed(2)}</span>
            </div>
          </div>

          <button className="mt-6 w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-lg font-semibold">
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
