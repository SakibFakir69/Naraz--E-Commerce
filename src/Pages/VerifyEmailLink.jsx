import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import api from "../Axios/AxiosApiInstance";

const VerifyEmailLink = () => {
  const { token } = useParams(); // token from URL
  const navigate = useNavigate();


  
  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await api.get(`/account/auth/verify-email-link/${token}/`
        );

        if (res.status === 200 || res.status === 201) {
          toast.success("Email verified successfully");

          setTimeout(() => {
            navigate("/login");
          }, 1500);
        }
      } catch (err) {
        console.error(err.response?.data || err.message);
        toast.error("Invalid or expired verification link");
      }
    };

    verifyEmail();
  }, [token, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <ToastContainer />
      <h2 className="text-2xl font-bold text-teal-600">
        Verifying your email...
      </h2>
    </div>
  );
};

export default VerifyEmailLink;
