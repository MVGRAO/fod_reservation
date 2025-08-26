import React from 'react'
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from 'react-icons/hi';
const About = () => {
  return (
    <section className='about' id='about'>
      <div className='container'>
        <div className="banner">
             <div className="top">
                <h1 className="heading">ABOUT US</h1>
                <p>The only thing we're serious about is food.</p>
             </div>
             <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam excepturi velit debitis porro voluptates fugit nisi odit corporis autem. Quisquam ut sint veniam ullam unde. Pariatur consequuntur ipsa nostrum libero.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum deserunt facere quaerat? Debitis eius quis blanditiis consequatur nisi praesentium rerum provident enim vero, incidunt reiciendis adipisci laborum? Saepe, optio. Explicabo.
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum quae ipsa id, atque neque aliquid perferendis! Praesentium, porro ex ipsa quod ullam doloremque excepturi eos dolorum. Laboriosam quis inventore repellendus?
             </p>
             <Link to={"/"}>
             Explore Menu {" "}
             <span>
                <HiOutlineArrowRight/>
             </span>
             </Link>
        </div>
            <div className="banner">
                <img src="/about.png" alt="about" />
            </div>
      </div>
    </section>
  )
}
export default About;
