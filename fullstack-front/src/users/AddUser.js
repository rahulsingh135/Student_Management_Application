import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AddUser() {

  let navigate = useNavigate()

  const [user,setUser] = useState({
    name:"",
    username:"",
    email:""
  })

  const{name,username,email}=user

  const onInputChange=(e)=>{
    setUser({ ...user, [e.target.name]: e.target.value});
  }

  const onSubmit = async (e)=> {
    e.preventDefault();
    await axios.post("http://localhost:8080/user/add", user)
    navigate("/")
  };

  return <div className='container'>
    <div className='row'>
      <div className='col-md-6 offset-md-3 border rounded  p-4 mt-2 shadow'>
          <h2 className='text-center m-4'>Register User</h2>

          <form onSubmit={(e) => onSubmit(e)}>
          <div className='mb-3'>
            <lable htmlFor='Name' className ='form-lable'>
              Name
            </lable>
            <input type={"text"} className='form-control' name='name' placeholder='Enter your name' value={name} onChange={(e)=>onInputChange(e)}/>
          </div>
          <div className='mb-3'>
            <lable htmlFor='Username' className ='form-lable'>
              Username
            </lable>
            <input type={"text"} className='form-control' name='username' placeholder='Enter your username' value={username} onChange={(e)=>onInputChange(e)}/>
          </div>
          <div className='mb-3'>
            <lable htmlFor='Email' className ='form-lable'>
              Email
            </lable>
            <input type={"email"} className='form-control' name='email' placeholder='Enter your email' value={email} onChange={(e)=>onInputChange(e)}/>
          </div>
          <button className='btn btn-outline-primary'>Summit</button>
          <Link className='btn btn-outline-danger mx-2' to='/'>Cancel</Link>
          </form>

      </div>
    </div>
  </div>;
  
}

