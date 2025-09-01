import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
      const navigate = useNavigate()

        function submit(e){
     e.preventDefault()
     navigate("/home")
    }


   const mystyle={
          textAlign : "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
         height: "100vh",
         background: "linear-gradient(135deg, #267691ff, #030303ff)",
    }

  const formStyle = {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    textAlign: "center",
  };

  const inputStyle = {
    width: "250px",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "16px",
  };

  const buttonStyle = {
    width: "270px",
    padding: "12px",
    marginTop: "20px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #667eea, #764ba2)", 
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
    
  };

  

  return (
    <div style={mystyle}>
      <form style={formStyle} onSubmit={submit}>
        <h2>Login</h2>
        <input type="text" placeholder="Username" style={inputStyle} /><br />
        <input type="password" placeholder="Password" style={inputStyle} /><br />
        <button type="submit" style={buttonStyle}>Login</button>
      </form>
    </div>
  );

}

export default Login