import axios from 'axios';
import { baseUrl } from '../custom_hooks/useFetchData';
import {  useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { logAndDisplayErrors } from '../helpers/helpers';

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const useSetupAxiosInterceptors = ({ setIsLoggedIn }) => {
  const interceptorsSet = useRef(false);  

  useEffect(() => {
    if (interceptorsSet.current) return; 

    axiosInstance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        const is_logged_in = localStorage.getItem('is_logged_in');
        
        if (is_logged_in === 'true') {
          config.headers['Authorization'] = `Bearer ${token}`;
        }

        if (config.data instanceof FormData) {
          delete config.headers['Content-Type'];
          config.headers['Content-Type'] = 'multipart/form-data';
        } else {
          config.headers['Content-Type'] = 'application/json';
        }

        return config;
      },
      (error) => {
        // return Promise.reject(error);
      }
    );

    axiosInstance.interceptors.response.use(
      (response) => {
        // setIsLoggedIn(true);
        return response;
      },
      (error) => {
        logAndDisplayErrors(error?.response?.data);
        console.log(error)
        if (error.response && (error?.response?.data?.code==="token_not_valid"||error?.response?.data?.code==="user_not_found") ) {
          setIsLoggedIn(false);  
          toast.error("Session has Expired");
          localStorage.clear();
        }

        return Promise.reject(error);
      }
    );

    interceptorsSet.current = true; 
  }, [setIsLoggedIn]);  

  return axiosInstance; 
};

// axiosInstance.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     const is_logged_in = localStorage.getItem('is_logged_in');
    
//     if (is_logged_in === "true") {
//       config.headers['Authorization'] = `Bearer ${token}`;
//     }
    
//     if (config.data instanceof FormData) {
//       delete config.headers['Content-Type'];
//       config.headers['Content-Type'] = 'multipart/form-data';

//     } else {
//       config.headers['Content-Type'] = 'application/json';
//     }

//     return config;
//   },
//   (error) => {
   
//     return Promise.reject(error);
//   },
  
// );
// export const setupAxiosInterceptors = ({ setIsLoggedIn }) => {

//   axiosInstance.interceptors.response.use(
//     (response) => {
    
//       setIsLoggedIn(true);

//       return response;
//     },
//     (error) => {
//     console.log(error,"error from instance")
//     logAndDisplayErrors(error?.response?.data)
//       if (error.response && error?.response?.data?.code==="token_not_valid") {
//         setIsLoggedIn(false);
//         toast.error("Session has Expired")
//         localStorage.clear();
//       }

//       return Promise.reject(error);
//     }
//   );
//   interceptorsSet.current = true;  // Mark interceptors as set

// };

export default axiosInstance;
