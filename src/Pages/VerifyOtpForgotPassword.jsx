import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const VerifyOtpForgotPassword = () => {

         
        const [otp, setOTP ] = useState('');
        // const[email, setEmail] = useState('');

        const navigate = useNavigate('');



        // Handle OTP after register 
     const handleOTPRegister = async(e) =>{
        e.preventDefault();

      // resetInput field
        setOTP('');

        console.log('verifyForgotOTP : ',otp);
        // const Otp = {otp, email};

        console.log(otp);

       

        
    // Todo next topic

    // Post Forgot Password for Email Send data 
    try {
      const res = await axios.post("https://hypnoidal-raeann-shaggily.ngrok-free.dev/account/auth/password-reset/confirm/", otp );

      const users = await res?.data;
      console.log(users);



   if (res.status === 200 || res.status ===201){

     return navigate('/reset-Password');
        
   }
                          
}

      catch(err){
        console.log(err.message);
      }



      };



    return (
        <>

        
         <div className="hero  min-h-screen">
        <div className="hero-content flex-col lg:flex-row ">
        

          <div className="card lg:min-w-[430px] bg-base-100  flex-1 shrink-0 shadow-2xl">
           
            <h1 className="text-2xl text-[#26dac8] my-2 font-bold text-center">Verify OPT Here</h1>




            {/*Form here  */}
            <form onSubmit={handleOTPRegister} className="card-body">
              <fieldset className="fieldset">
                <div>
                <label className="label text-2xl text-black">OTP</label>

                  <input
                  onChange={(e)=> setOTP(e.target.value)}

                  value={otp}
                   name="otp"
                    type="text"
                    className="input text-xl w-full focus:outline-none"
                    placeholder="Enter Your OTP"
                    required={true}
                  />

                
                </div>

{/* 
                 <div>
             <label className="label text-2xl text-black">Email</label>
          <input      onChange={(e)=> setEmail(e.target.value)}

                  value={email} type="email" name='email' className="input w-full text-xl focus:outline-none" placeholder="Enter Your Email" required={true} />
         </div> */}

             

             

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

export default VerifyOtpForgotPassword;