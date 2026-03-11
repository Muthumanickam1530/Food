import React, { useState } from 'react';
import { login } from '../components/Auth';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import "../Auth/Login.css"



const Login = () => {
  const [username, setusername] = useState('');
  const [password, setpassword] = useState('');
  const [error, seterror] = useState('');
  const [success, setsuccess] = useState('');
  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = await login(username, password);
      console.log(token)
      alert('Login successful');
      setusername('');
      setpassword('');
      setsuccess('Successfully Logged In');
      seterror('');
      navigate("/home");
    } catch (err) {
      console.log('Login Error', err);
      seterror('Login Failed');
      setsuccess('');
    }
  };




  return (
    <>

      <div className="login-container">
        <div className="login-card">
          
          <h2 className='welcome'>User Login</h2>



          <form onSubmit={handleSubmit}>
            <label className='userid'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg></label>
            <input className='user'
              type="text"
              value={username}
              onChange={(e) => setusername(e.target.value)}
              placeholder="Enter your username"
              required
            />

            <br></br>
            <label className='userpass'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-lock-icon lucide-user-lock"><path d="M19 16v-2a2 2 0 0 0-4 0v2" /><path d="M9.5 15H7a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><rect x="13" y="16" width="8" height="5" rx=".899" /></svg></label>
            <input className='pass'
              type="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <br></br>


            <button className='bton' type="submit">Login</button>


            {success && <p className="success">{success}</p>}
            {error && <p className="error">{error}</p>}
          </form>


          <p className="register-text">
            Don’t have an account? <Link to="/">Register</Link>
          </p>


          {/* <Link to="/" className="home-link">← Back to Home</Link> */}
        </div>
      </div>
    </>
  );
};


export default Login;
