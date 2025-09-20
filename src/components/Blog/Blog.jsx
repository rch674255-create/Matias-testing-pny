import React from 'react'
import '/src/components/Blog/Blog.css'

const Blog = ()=> {
  return (
    <>
     <div className="blog_parent">
       <h2 className='blog_logo'>BLOG</h2>
{/* 
      <ul className='blog_ul'>
        <li className='blog_li'>Home</li>
        <li className='blog_li'>Contact Us</li>
        <li className='blog_li'>Get started</li>
        <li className='blog_li'>About Us</li>
      </ul> */}

       {/* <button className="blog_button">Sign up</button> */}
     </div>
     <h1 className="blog_business">BUSINESS</h1>

     <h1 className="blog_development">DEVELOPMENT</h1>
     
      <p className="blog_p">Lourem, ipsum dolor sit amet consectetiur <br /> adipisicing elit. Esse, laboriosam libero off <br />icia  neque  dignissimos voluptatibus moles <br />tias ratione laborum illo dicta suscit labore<br /> Doloribus, quaerat? Dicta deserunt enimn </p>

      <button className="blog_learn">Learn More</button>
    </>
  )
}
export default Blog;