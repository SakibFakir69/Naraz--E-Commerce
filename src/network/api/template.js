import { useState } from "react";
import api from "../../Axios/AxiosApiInstance";
import getCookieToken from "../../utils/cookies";

export const useTemplatePost = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const fetchTemplate = async (payload) => {
    const token = getCookieToken();

    setLoading(true);
    setSuccess(false);
    setError(null);

    try {
      const res = await api.post(
        "/api/messaging/templates/",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError(err);
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return { fetchTemplate, data, loading, success, error };
};



export const useTemplateGET = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const fetchTemplate = async () => {
    const token = getCookieToken();

    setLoading(true);
    setSuccess(false);
    setError(null);

    try {
      const res = await api.get(
        "/api/messaging/templates/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError(err);
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return { fetchTemplate, data, loading, success, error };
};