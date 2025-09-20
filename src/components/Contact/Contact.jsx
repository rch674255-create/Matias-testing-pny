import React from 'react'
import '/src/components/Contact/Contact.css'

const Contact = ()=> {
  return (
    <>
    <center>
      <h1 className="contact_logo">Login</h1>
      <input type="email" placeholder='Email' style={{paddingLeft:'10px'}} name="" id="" /> 
       <br /><br />
      <input type="email" placeholder='Password' style={{paddingLeft:'10px'}} name="" id="" />
   <br /><br /><br />
      <button className="contact_login">Login</button>
    </center>
    <input className='contact_remember' type="checkbox" name="" id="" />Remember me <p style={{marginLeft:'820px', marginTop:'-20px'}}>Forgot Password?</p>
    <center><hr style={{height:'1px', width:'380px', marginLeft: '570px', backgroundColor:'White' , marginTop:'40px'}} />
    
    <button className="contact_signup">Sign Up</button>
    </center>
    </>
  )
}
export default Contact;