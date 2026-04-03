
import { Link } from "react-router";
import useFetchProducts from "../network/api/order";


const AllOrders = () => {

  
  const {data, loading } = useFetchProducts();

  if(loading)
  {
    return <div className="h-screen w-full justify-center items-center">
      <h1>loading...</h1>
    </div>
  }
  console.log(data , ' data ')



 

 

  return (
    <>
      <h1 className="text-center text-3xl font-semibold my-4 text-[#19e9d4]">
        All orders{" "}
      </h1>

      <div>
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th className="text-xl font-semibold text-white ">Brand Name</th>
              <th className="text-xl font-semibold text-white ">Title</th>
              <th className="text-xl font-semibold text-white">Price</th>
              <th className="text-xl font-semibold text-white ">Status</th>
              <th className="text-xl font-semibold text-white ">Details</th>
            </tr>
          </thead>
          adfngkdfkjgn

          <tbody>
            {/* row 1 */}

            {data?.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={item?.category?.image}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-white">{item?.category.name}</div>
                      <div className="text-sm opacity-50 text-white">{item?.title}</div>
                    </div>
                  </div>
                </td>

                <td className="text-white">Zemlak, Daniel and Leannon</td>

                <td className="text-white">$ {item?.price}</td>
                <td className="text-white"> Processing </td>

                <th>
                  <Link
                    to={`/dashboard/orders/${item.id}`}
                    className="btn hover:text-white hover:bg-red-500 bg-teal-400 btn-2xl"
                  >
                    Details
                  </Link>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AllOrders;
