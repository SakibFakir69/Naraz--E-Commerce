import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

const OrderDetails = () => {
    const [singleOrder, setSingleOrderDetails] = useState(null);
    // console.log('single order :', singleOrder);

    const {id} = useParams();
    // console.log(id);



    
    // fetch single order details here
    useEffect(()=>{

        try{
            const fetchOrderDetails = async() =>{

                const res = await axios.get("https://fakestoreapi.com/products/1");

                console.log('single order : ',res.data);
                setSingleOrderDetails(res.data);

            }

            fetchOrderDetails();
        }
        catch(err){
            console.error(err.message);
        }
    },[]);



    return (
        <>
            <h1 className='text-3xl font-semibold text-center capitalize text-teal-600'> order details  </h1>

    <div  className="card bg-base-100 max-w-96  shadow-sm my-4 mx-auto">
  <figure>
    <img
    className='max-w-96 max-h-80'
      src={singleOrder?.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>

    <div className="card-actions mx-auto my-2">

     
      <button    className="btn btn-primary ">Order Now</button>
    </div>
  </div>
</div>
        </>
    );
};

export default OrderDetails;