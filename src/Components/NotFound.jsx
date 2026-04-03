import React from 'react';
import { Link } from 'react-router';
import notFound from "../../src/assets/404.jpg";


const NotFound = () => {

    return (
        <>
                <h1 className='text-center text-2xl my-7 font-bold'>404 - Page Not Found </h1>


                <div className='text-center'>
                    <img className='max-w-96 mx-auto' src={notFound} alt="notfound" />
                </div>


               <div className='text-center'>
                <Link to="/"> 
                 <button className='btn bg-teal-400 max-w-40 text-black text-2xl'>Go Back</button>
                </Link>
               </div>
        </>
    )
};

export default NotFound;