
import { AuthContext } from "../Provider/ContextProvider";
import { Link } from "react-router";
import useShops from "../network/api/shop";
useShops

export default function ShopList() {
 
  const { shops, loading, error } = useShops();

  console.log(shops , 'shop list  ')

  if (loading) {
    return <div>Loading shops...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }
  
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
   
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
           Shop Management
        </h2>
        <span className="badge badge-outline badge-info px-4 py-3">
          Total Shops: {shops.length}
        </span>
      </div>

      {/* table */}
      <div className="overflow-x-auto">
        <table className="table w-full">
       
          <thead className="bg-teal-600 text-white sticky top-0 z-10">
            <tr className="text-lg">
              <th>Shop</th>
              <th>Phone</th>
              <th>Address</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

        
          <tbody>
            {shops.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-10 text-gray-400">
                  No shops found
                </td>
              </tr>
            )}

            {shops.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-teal-50 transition-all duration-200"
              >
               
                <td>
                  <div className="flex items-center gap-4">
                    <div className="avatar">
                      <div className="mask mask-squircle h-14 w-14 bg-gray-200">
                        <img
                          src={
                            item.cover_image             
                          }
                          alt={item.name}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-gray-800">
                        {item.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {item.contact_email}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="font-medium text-gray-700">
                  {item.contact_phone}
                </td>

                <td className="text-gray-600 max-w-xs truncate">
                  {item.address}
                </td>

             
                <td className="text-center">
                  <Link
                    to={`/dashboard/SingleShopDetails/${item.id}`}
                    className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-6"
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
}
