"use client";

import React from 'react'
import { useState } from "react";
import{motion} from 'framer-motion'



const Contact = () => {

  const [loading, setLoading] = useState(false);
  const [showMessage, setShowMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
   

    setLoading(true);
    setShowMessage("");

    // sending data to the API
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (res.ok) {
        setShowMessage("Message sent successfully");
        e.target.reset();

        // Auto-hide success message 2 seconds
        setTimeout(() => {
          setShowMessage("");
        }, 2000);
      }else{
         setShowMessage(data.message || "Failed to send message");
      }


    } catch (error) {
      console.error(error);
     setShowMessage("Something went wrong")
    }
  };

  return (
    <motion.div  
      initial = {{opacity: 0, x:-200}}
      transition ={{duration: 1}}
      whileInView= {{opacity: 1, x:0}}
      viewport={{once:true}}

    
    className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden'id="Contact">
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>  Contact
        <span className='underline underline-offset-4 decoration-2 font-light'>
            {" "}With Us
        </span>
        </h1>
        <p className='text-gray-500 max-w-80 text-center mb-12 mx-auto'>
          Ready to Make a Move? Let's Build Your Future Together
        </p>   
        

        <form className='max-w-2xl mx-auto text-gray-600 pt-8'onSubmit={handleSubmit}>
          <div className='flex gap-8' >
            <div className='w-full md:w-full text-left'> Your Name
            <input type="text" className='w-full border border-gray-300 rounded py-3 px-4 mt-2' name='name' placeholder='Your Name' required />
            </div>      
         
            <div className='w-full md:w-full text-left'> Your Email
            <input type="email" className='w-full border border-gray-300 rounded py-3 px-4 mt-2' name='email' placeholder='Your EmailName' required />
            </div>
          </div>

          <div className='my-6 text-left'>
            Message
            <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none'
            name='message' placeholder='Message' required></textarea>
          </div>
        
        
          <button  disabled={loading} className='bg-blue-600 rounded-lg text-white py-2 px-12 mb-10'>
          {loading ? "Sending..." : "Send Message"}
        </button>

        {/* GREEN SUCCESS MESSAGE */}
        {showMessage && (
          <p
            style={{
              color: "green",
              marginTop: "1rem",
              fontWeight: "500",
            }}
          >
            {showMessage}
          </p>
        )}
        </form>  



    </motion.div>
  )
}

export default Contact