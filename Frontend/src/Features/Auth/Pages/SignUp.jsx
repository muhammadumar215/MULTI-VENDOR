import React from "react";
import { useState } from "react";
import {Link, useNavigate} from 'react-router-dom';
import { signupValidation } from "../../../Shared/Utils/Validtion";
import { signup } from "../AuthService";

function SignUp(){
  const [formData, setFormData] = useState({username:"",email:"",password:""})
  const [error,setError] = useState({});
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();

  const validationError = signupValidation(formData);
  if(Object.keys(validationError).length > 0){
    setError(validationError);
    return;
  }

  try{
    const res = await signup(formData);
    navigate('/seller/dashboard/home');
  }
  
  catch(err){
    console.log(err);
    const message = err.response?.data?.message;
    setServerError(message);
    setFormData({username:"", email:"", password:""});
  }
 }


  return(
    <div className="w-full max-w-2xl border rounded-lg mx-auto mt-8">

      <h2 className="text-2xl text-center font-bold">Sign Up</h2>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-8 mt-4">

        <div className="flex flex-col gap-1 w-3/4">
        <label htmlFor="username" className="text-sm font-medium text-gray-700">Username: </label>
        <input className="border-0 border-b-2 border-gray-300 outline-none focus:border-red-500 w-full" 
          id="username"
          type="text"
          value={formData.username}
          placeholder="Username"
          onChange={(e) => setFormData({...formData, username:e.target.value})} />
          {error.username && <p className="text-red-500 font-bold">{error.username}</p>}
          </div>   
        
        <div className="flex flex-col gap-1 w-3/4">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">Email: </label>
        <input  className="border-0 border-b-2 border-gray-300 outline-none focus:border-red-500 w-full"
          id="email"
          type="email"
          value={formData.email}
          placeholder="john@gmail.com"
          onChange={(e) => setFormData({...formData, email:e.target.value})} />
          {error.email && <p className="text-red-500 font-bold">{error.email}</p>}
          </div>

        <div className="flex flex-col gap-1 w-3/4">
        <label htmlFor="password" className="text-sm font-medium text-gray-700">Password:</label>  
        <input className="border-0 border-b-2 border-gray-300 outline-none focus:border-red-500 w-full"
          id="password"
          type="password"
          value={formData.password}
          placeholder="Password"
          onChange={(e) => setFormData({...formData , password:e.target.value})} />
          {error.password && <p className="text-red-500 font-bold">{error.password}</p>}
          </div>

         {serverError && <p className="text-red-500 font-bold">{serverError}</p>}

        <button className="bg-[rgb(180,8,114)] text-white font-bold px-4 py-2 mb-2 mt-4 sm:w-1/3 md:w-1/3 rounded-xl transition-all duration-300 ease-in-out hover:bg-[rgb(155,22,137)] hover:scale-105" 
         type="submit">Sign Up</button>


         <p className="text-sm text-gray-600 font-semibold mt-4 mb-2">Already Register? {" "} 
          <Link to='/auth/login' className="text-blue-600 underline">Login</Link></p>

      </form>
    </div>
  )
}
export default SignUp;

//if error object are keys means there are errors.