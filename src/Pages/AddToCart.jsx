import React, { useContext } from "react";
import { AuthContext } from "../Provider/ContextProvider";
import { RiDeleteBinFill } from "react-icons/ri";

import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router";
import api from "../Axios/AxiosApiInstance";

const AddToCart = () => {
  const { addToCart, token, setAddToCart, mapAddToCard, CountOfCart } =
    useContext(AuthContext);
    const navigate = useNavigate();


  //  Flatten cart items
  // const mapAddToCard = addToCart?.flatMap((cart) => cart?.items || []);

  console.log("lenth : ", mapAddToCard?.length);

  console.log(mapAddToCard);

  //  Subtotal
  const subtotal = mapAddToCard?.reduce(
    (sum, item) => sum + Number(item.total_price),
    0
  );


  /* handle Delete Cart
   */
  const handleDeleteCart = async (id) => {
    const previousCart = addToCart;

    //   UI update
    setAddToCart((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));

    try {
      await api.delete(`/cart/items/delete/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Item removed from cart");
    } catch (err) {
      console.error(err);

      setAddToCart(previousCart);
      toast.error("Delete failed, item restored");
    }
  };


  // handle increment and decrement
  const handleChangeQuantity = async (itemId, action) => {
    try {
      const res = await api.patch(`/cart/items/change-quantity/${itemId}/`,

        { action },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      //  Replace full cart from backend
      setAddToCart(res.data);

      toast.success(
        action === "increment" ? "Quantity increased" : "Quantity decreased"
      );
    } catch (err) {
      console.error(err);
      toast.error("Quantity update failed");
    }
  };


  // handleDelete All
  const handleDeleteAll = async () => {
    console.log("delete all");

    //  Save previous cart
    const previousCart = addToCart;

    try {
      const res = await api.delete("/cart/delete/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data);

      setAddToCart([]);

      toast.success("All cart items deleted");
    } catch (err) {
      console.log(err);

      // if API fails
      setAddToCart(previousCart);
      toast.error("Delete all failed");
    }
  };


  
  return (
    <>
      <div className="min-h-screen bg-gray-50 py-10">
        <h1 className="text-3xl font-bold text-center mb-10 text-teal-600">
          Cart List
        </h1>

        <ToastContainer />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
          {/* LEFT – CART ITEMS */}

          <div className="lg:col-span-2 space-y-6">
            <div className=" space-y-6">
              {mapAddToCard.length === 0 && (
                <p className="text-center text-gray-500">Your cart is empty</p>
              )}

              {mapAddToCard?.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-md p-5 flex flex-col sm:flex-row gap-6 items-center"
                >
                  {/* Image */}
                  <div className="w-28 h-28 rounded-xl overflow-hidden border">
                    <img
                      src={item?.product_image}
                      alt={item?.product_title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 space-y-2">
                    <h2 className="text-lg font-semibold text-gray-800">
                      {item.product_title}
                    </h2>
                    <p className="text-xl font-bold text-teal-600">
                      ৳ {item.total_price}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-center gap-4">
                    <RiDeleteBinFill
                      onClick={() => handleDeleteCart(item.id)}
                      className="text-4xl text-red-500 cursor-pointer hover:scale-110 transition"
                    />

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          handleChangeQuantity(item.id, "decrement")
                        }
                        className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300"
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>

                      <span className="text-xl font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          handleChangeQuantity(item.id, "increment")
                        }
                        className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className=" text-center">
              {CountOfCart ? (
                <button
                  onClick={handleDeleteAll}
                  className="btn bg-teal-700 text-2xl text-white"
                >
                  {" "}
                  Delete All
                </button>
              ) : (
                ""
              )}
            </div>
          </div>

          {/* RIGHT – SUMMARY */}
          <div className="bg-white rounded-2xl shadow-lg p-6 h-fit sticky top-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Order Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>৳ {subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>

              <hr />

              <div className="flex justify-between text-lg font-bold text-gray-800">
                <span>Total</span>
                <span>৳ {subtotal.toFixed(2)}</span>
              </div>
            </div>
a
            <button
              onClick={() => navigate("/checkout")}
              className="mt-6 w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-lg font-semibold transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddToCart;
