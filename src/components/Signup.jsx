import axios from 'axios'

import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // declare the four states to hold data

  const [username,setUsername]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("") 
  const [phone,setPhone]=useState("")

  // create the 3 states
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // create a function to handle data submission
  const handlesubmit=async(e)=>{
    e.preventDefault()
    // set the loading
    setLoading("Please wait...")

    // create a form data
    const formData=new FormData()
    formData.append("username",username)
    formData.append("email",email)
    formData.append("password",password)
    formData.append("phone",phone)

    // submit the details
    try {
    const response=await axios.post("http://mambabenji.alwaysdata.net/api/signup",formData)
    setSuccess(response.data.Message)
    console.log(response)
    setLoading("")
    } catch (error) {
      setError(error.Message)
      setLoading("")
    }
    
  }



  return (
    <div className='row mt-4 justify-content-center'>
      <div className="col-md-6 card shadow p-4">
        <h1>Sign up</h1>
        {/* bind the 3 states */}
        <h2 className='text-primary'>{loading}</h2>
        <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
      
        {/* Create a form */}
        <form action="" onSubmit={handlesubmit}>
          <input type="text" placeholder='Enter Username' className='form-control' onChange={(e)=>setUsername(e.target.value)} required/><br />
          {/* Input for email */}
          <input type="email" placeholder='Enter Email' className='form-control' onChange={(e)=>setEmail(e.target.value)} required/><br />
          {/* input for password */}
          <input type="password" placeholder='Enter Password' className='form-control'  onChange={(e)=>setPassword(e.target.value)} required/><br />
          {/* input for phone number */}
          <input type="tel" placeholder='Enter Phone' className='form-control' onChange={(e)=>setPhone(e.target.value)} required/><br />
          {/* create a submit button */}
          <input type="submit" value="Sign up" className='btn btn-outline-info w-100'/>
        </form>
        Already have an account? <Link to="/signin">Sign in</Link>

      </div>
    </div>
  )
}

export default Signup
