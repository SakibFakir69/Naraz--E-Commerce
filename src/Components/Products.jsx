
import { Link } from "react-router";
import useProducts from "../network/api/product";

const Products = () => {

  
  const { products, loading, error } = useProducts();

  if (loading) {
    return <div>Loading products...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }


  return (
    <div className="h-screen">
      <h1 className="text-center text-3xl text-teal-600 my-9 font-bold">
        Our Products{" "}
      </h1>

      <div className="overflow-x-auto bg-white rounded-2xl shadow-lg p-6">
        <table className="table w-full">
          {/* TABLE HEAD */}
          <thead>
            <tr className="bg-teal-600 text-white text-lg">
              <th className="rounded-tl-xl">Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th className="rounded-tr-xl text-center">Action</th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {products?.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-400">
                  No products found
                </td>
              </tr>
            )}

            {products?.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-teal-50 transition-all duration-200"
              >
                {/* PRODUCT */}
                <td>
                  <div className="flex items-center gap-4">
                    <div className="avatar">
                      <div className="mask mask-squircle h-14 w-14">
                        <img src={item.image} alt={item.title} />
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-gray-800">
                        {item.title}
                      </div>
                    </div>
                  </div>
                </td>

                {/* CATEGORY */}
                <td>
                  <span className="badge badge-outline badge-info text-sm px-3 py-2">
                    {item.category_name}
                  </span>
                </td>

                {/* PRICE */}
                <td>
                  <div className="flex flex-col">
                    <span className="font-bold text-teal-600 text-lg">
                      ৳ {item.final_price}
                    </span>

                    {Number(item.discount_percentage) > 0 && (
                      <span className="text-sm line-through text-gray-400">
                        ৳ {item.price}
                      </span>
                    )}
                  </div>
                </td>

                {/* STOCK */}
                <td>
                  {item.stock > 0 ? (
                    <span className="badge badge-success badge-outline">
                      In Stock ({item.stock})
                    </span>
                  ) : (
                    <span className="badge badge-error badge-outline">
                      Out of Stock
                    </span>
                  )}
                </td>

                {/* ACTION */}
                <td className="text-center">
                  <Link
                    to={`/product/${item.id}`}
                    className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-5"
                  >
                    Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;
