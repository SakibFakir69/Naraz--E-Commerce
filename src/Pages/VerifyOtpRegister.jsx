
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import Cookies from "js-cookie";
import { toast, ToastContainer } from 'react-toastify';
import Swal from 'sweetalert2';
import api from '../Axios/AxiosApiInstance';

const VerifyOtpRegister = () => {

  const [oTp, setOTP] = useState('');
  const [token, setToken] = useState('');

  const navigate = useNavigate();


  // Get token from cookies
  useEffect(() => {
    const tokenFromCookie = Cookies.get("token");
    if (tokenFromCookie) {
      setToken(tokenFromCookie);
    }
  }, []);

         
  



        // Handle OTP after register 
      const handleOTPRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post(`/account/auth/verify-email-otp/${token}/`,
        { otp: oTp }   
      );

      console.log("verifyOtp Register:", res.data);

      if (res.status === 200 || res.status === 201) {
        toast.success("Successfully Registered");

        Cookies.remove("token");

        setOTP(""); // clear AFTER success

        setTimeout(() => {
          navigate('/login');
        }, 1000);
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
      toast.error("Invalid or expired OTP");
    }
  };



    return (
        <>

         <div className="hero  min-h-screen">
        <div className="hero-content flex-col lg:flex-row ">
         <ToastContainer/>

          <div className="card lg:min-w-[430px] bg-base-100  flex-1 shrink-0 shadow-2xl">
           
            <h1 className="text-2xl text-[#26dac8] my-2 font-bold text-center">Verify OPT Here</h1>




            {/*Form here  */}
            <form onSubmit={handleOTPRegister} className="card-body">
              <fieldset className="fieldset">
                <div>
                <label className="label text-2xl text-black">OTP</label>

                  <input
                  onChange={(e)=> setOTP(e.target.value)}

                  value={oTp}
                   name="otp"
                    type="text"
                    className="input text-xl w-full focus:outline-none"
                    placeholder="Enter Your OTP"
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

export default VerifyOtpRegister;