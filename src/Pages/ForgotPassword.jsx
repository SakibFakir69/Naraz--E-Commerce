// http://localhost:5173/forgot-Password

import axios from "axios";
import React, { useState } from "react";
import {  useNavigate, useParams } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import api from "../Axios/AxiosApiInstance";


const ForgotPassword = () => {

 const { token } = useParams();
 console.log(token)
    const [email, setEmail ] = useState('');
    const navigate = useNavigate();
  

      // const {
      //   register,
      //   handleSubmit,
    
      //   formState: { errors },
      // } = useForm();
    
      // const onSubmit = async (data) => {
      //   console.log(data);
    
      // };
      


      const handleSendEmail = async(e) =>{
        e.preventDefault();

      // resetInput field
        // setEmail('');

        console.log({email:email});

       

        
    // Todo next topic

    // Post Forgot Password for Email Send data 
    try {
      const res = await api.post("/account/password/reset/",  { email: email }  );

      const users = await res?.data;
      console.log(users);

      


     
    if (res.status === 200 || res.status === 201){

    toast.success("OTP sent to your email ");

    // Navigate after toast shows
    // setTimeout(() => {
    //   navigate("/reset-Password");
    // }, 1000);
  }
        
 
       
      }

      catch(err){
        console.log(err.message);
        toast.error(err.message);
      }



      };




  return (


    <>
     
      <div className="hero  min-h-screen">
        <div className="hero-content flex-col lg:flex-row ">
        

          <div className="card lg:min-w-[430px] bg-base-100  flex-1 shrink-0 shadow-2xl">

            <ToastContainer/>
            <h1 className="text-2xl my-2 text-[#26dac8] font-bold text-center">Forgot Password</h1>

            {/*Form here  */}
            <form onSubmit={handleSendEmail} className="card-body">
              <fieldset className="fieldset">
                <div>
                  {/* <label className="label text-2xl text-black">Email</label> */}
                  <input
                  onChange={(e)=> setEmail(e.target.value)}

                  value={email}
                   name="email"
                    type="email"
                    className="input text-xl border border-black w-full focus:outline-none"
                    placeholder="Enter Your Email"
                    required={true}
                  />

                
                </div>

             

             

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn bg-[#26dac8] min-w-2/4 text-2xl mt-4"
                  >
                    Submit
                  </button>
                </div>
              </fieldset>

            
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
