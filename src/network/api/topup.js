import { useEffect, useState } from "react";
import api from "../../Axios/AxiosApiInstance";
import getCookieToken from "../../utils/cookies";


export const useTopupBankList = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

 

  useEffect(() => {
    const fetchBankList = async () => {
      try {
        setLoading(true);

        const res = await api.get("/api/transaction/meta/bank/", {
          headers: {
            Authorization: `Bearer ${getCookieToken()}`,
          },
          withCredentials:true
        });
        console.log(res);
        console.log(getCookieToken())

        setData(res.data);
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBankList();
  }, []);

  return { data, loading, error };
};


// post api 
// /api/transaction/topups/

const token= getCookieToken();
console.log(token);

export const useTopUp = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const submitTopUp = async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);
    console.log("top up clicked")
    console.log(formData , 'form')

    try {
      
      const res = await api.post('/api/transaction/topups/', formData,{
        headers: {
            Authorization: `Bearer ${token}`,
          },
          
      });
      console.log(res , 'res')
      console.log(token);
      
      setSuccess(true);
      setLoading(false);
      return res.data;
    } catch (err) {
        console.log(err , 'err')
      setLoading(false);
      setError(err.response?.data?.message || "Something went wrong");
      console.error("Top-up Error:", err);
      throw err;
    }
  };

  return { submitTopUp, loading, error, success };
};


// use top up list 
export const useTransactionList=()=>{
  const [ data , setData ] = useState([]);
  const [loading , setLoading]= useState([]);
  const [success, setSuccess]= useState(false);


  useEffect(()=>{

    const fetchTopUpList =async ()=>{
      setLoading(true);
      try {
        const res = await api.get('/api/transaction/topups/',
          
          {
            headers: {
            Authorization: `Bearer ${token}`,
          },
          }
        );
        const data =await res?.data;
        setData(data)
        setSuccess(true)
        setLoading(false);
        
      } catch (error) {
        setSuccess(false);
        setLoading(false);
        console.log(error)
        
      }
    }
    fetchTopUpList();

  },[])
  return {data , loading, success};

}