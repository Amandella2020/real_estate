"use client"

import Image from "next/image";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";



export default function Home() {
  return (
    <div className='w-full overflow-hidden'>

<Header/>
<About/>
<Projects/>
<Testimonials/>
<Contact/>
<Footer/>





    </div>
  )}