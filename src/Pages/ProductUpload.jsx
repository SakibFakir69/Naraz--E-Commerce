import axios from "axios";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../Provider/ContextProvider";
import api from "../Axios/AxiosApiInstance";

const ProductUpload = () => {
  const { token } = useContext(AuthContext);

  const fileRef = useRef(null);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

// category
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get("/products/categories/"
        );

      
        setCategories(res.data.results || res.data);
      } catch (err) {
        console.error("Category fetch error:", err);
      }
    };

    fetchCategories();
  }, []);

  
    //  CREATE PRODUCT
 
  const handleProductCreate = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const title = form.title.value.trim();
    const price = form.price.value;
    const discount_percentage = form.discount_percentage.value || 0;
    const stock = form.stock.value;
    const file = fileRef.current?.files?.[0];

   
    if (!title || !price || !stock) {
      setMessage("Please fill all required fields");
      return;
    }

    if (!selectedCategory) {
      setMessage("Please select a category");
      return;
    }

    if (!file) {
      setMessage("Please select a product image");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setMessage("Only image files are allowed");
      return;
    }


    //  FORM DATA
    const formData = new FormData();
    formData.append("title", title);
    //  category ID
    formData.append("category", selectedCategory); 
    formData.append("price", price);
    formData.append("discount_percentage", discount_percentage);
    formData.append("stock", stock);
    formData.append("image", file);

    try {
      setLoading(true);
      setMessage("Uploading...");

      const res = await api.post("/products/create/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Product created:", res.data);

      setMessage(" Product uploaded successfully");


      // RESET FORM
      form.reset();
      setSelectedCategory("");
      setPreview(null);
      fileRef.current.value = "";
    } catch (err) {
      console.error(err);
      setMessage(" Upload failed");
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-6xl w-full bg-white shadow-2xl rounded-2xl overflow-hidden">
      
        <div className="bg-teal-600 py-6 text-center">
          <h1 className="text-4xl font-bold text-white">
            Product Upload
          </h1>
          <p className="text-teal-100 mt-1">
            Add new product to your shop
          </p>
        </div>

     
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
       
          <div className="flex flex-col items-center justify-center bg-gray-50 rounded-xl p-6">
            <div className="w-64 h-64 border-2 border-dashed border-teal-400 rounded-xl flex items-center justify-center overflow-hidden">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-400">
                  Image Preview
                </span>
              )}
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleProductCreate} className="space-y-5">
            {/* TITLE */}
            <div>
              <label className="block text-lg font-medium mb-1">
                Product Title
              </label>
              <input
                type="text"
                name="title"
                className="input input-bordered w-full text-lg"
                placeholder="Premium Headphones"
                required
              />
            </div>

            {/* CATEGORY DROPDOWN */}
            <div>
              <label className="block text-lg font-medium mb-1">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="select select-bordered w-full text-lg"
                required
              >
                <option value="" disabled>
                  Select category
                </option>

                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* PRICE + DISCOUNT */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-lg font-medium mb-1">
                  Price
                </label>
                <input
                  type="number"
                  name="price"
                  className="input input-bordered w-full text-lg"
                  placeholder="1200"
                  required
                />
              </div>

              <div>
                <label className="block text-lg font-medium mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  name="discount_percentage"
                  className="input input-bordered w-full text-lg"
                  placeholder="10"
                />
              </div>
            </div>

            {/* STOCK */}
            <div>
              <label className="block text-lg font-medium mb-1">
                Stock
              </label>
              <input
                type="number"
                name="stock"
                className="input input-bordered w-full text-lg"
                placeholder="50"
                required
              />
            </div>

            {/* IMAGE */}
            <div>
              <label className="block text-lg font-medium mb-1">
                Product Image
              </label>
              <input
                type="file"
                ref={fileRef}
                accept="image/*"
                className="file-input file-input-bordered w-full"
                onChange={() => {
                  const file = fileRef.current?.files?.[0];
                  if (file) {
                    setPreview(URL.createObjectURL(file));
                  }
                }}
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="btn bg-teal-600 hover:bg-teal-700 text-white text-xl w-full rounded-xl disabled:opacity-50"
            >
              {loading ? "Uploading..." : "Upload Product"}
            </button>

            {/* MESSAGE */}
            {message && (
              <p className="text-center font-medium text-green-600">
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductUpload;
