import React from "react";
import {useState} from "react";
import {Link , useNavigate} from 'react-router-dom';
import {loginValidation } from "../../../Shared/Utils/Validtion";
import useAuth from "../../../Shared/Hooks/useAuth";

function Login(){
  const [formData, setFormData] = useState({email:"", password:""});
  const [error,setError] = useState({});
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();
  const {loginUser} = useAuth();

 const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = loginValidation(formData);
  if(Object.keys(validationErrors).length > 0){
    setError(validationErrors);
    return
  }
  
  try{
    await loginUser(formData);
    navigate('/seller');
  }
  catch(err){
    console.log(err);
    const message = err.response?.data?.message;
    setServerError(message);
    setError({email:"", password:""});
 }
}

  return(
    <div className="w-full max-w-2xl border rounded-lg mx-auto mt-8">

      <h2 className="text-2xl text-center font-bold">Login</h2>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-8 mt-4"> 
        
        <div className="flex flex-col gap-1 w-3/4">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">Email: </label>
        <input  className="border-0 border-b-2 border-gray-300 outline-none focus:border-red-500 w-full"
          id="email"
          type="email"
          value={formData.email}
          placeholder="john@gmail.com"
          onChange={(e) => setFormData({...formData, email: e.target.value})} />
          {error.email && <p className="text-red-500 font-bold">{error.email}</p>}
          </div>

        <div className="flex flex-col gap-1 w-3/4">
        <label htmlFor="password" className="text-sm font-medium text-gray-700">Password:</label>  
        <input className="border-0 border-b-2 border-gray-300 outline-none focus:border-red-500 w-full"
          id="password"
          type="password"
          value={formData.password}
          placeholder="Password"
          onChange={(e) => setFormData({...formData, password: e.target.value})} />
          {error.password && <p className="text-red-500 font-bold">{error.password}</p>}
          </div>

        <button className="bg-[rgb(180,8,114)] text-white font-bold px-4 py-2 mb-2 mt-4 sm:w-1/3 md:w-1/3 rounded-xl transition-all duration-300 ease-in-out hover:bg-[rgb(155,22,137)] hover:scale-105" 
         type="submit">Login</button>

        {serverError && <p className="text-red-500 font-bold">{serverError}</p>}
        
         <p className="text-sm text-gray-600 font-semibold mt-4 mb-2">No Account? {" "} 
          <Link to='/auth/signup' className="text-blue-600 underline">Sign Up</Link></p>

      </form>
    </div>
  )
}
export default Login;