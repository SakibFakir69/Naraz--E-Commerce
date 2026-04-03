
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8021',
  // baseURL:"http://localhost:8021",
  withCredentials: true, 
});


api.defaults.xsrfCookieName = 'csrftoken'; 
api.defaults.xsrfHeaderName = 'X-CSRFToken';

export default api;