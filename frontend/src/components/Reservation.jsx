import React from 'react';
import {HiOutlineArrowRight} from 'react-icons/hi';
import axios from 'axios';
import { useState } from 'react';
import toast from "react-hot-toast";
import { useNavigate } from 'react-router-dom';

const Reservation = () => {
    const [firstName, setFirstName] = useState("");  
    const [lastName, setLastName] = useState("");  
    const [email, setEmail] = useState("");  
    const [date, setDate] = useState("");  
    const [time, setTime] = useState("");  
    const [phone, setPhone] = useState("");  
    const [_isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        if (!firstName.trim()) {
            toast.error("Please enter your first name");
            return false;
        }
        if (!lastName.trim()) {
            toast.error("Please enter your last name");
            return false;
        }
        if (!email.trim()) {
            toast.error("Please enter your email");
            return false;
        }
        if (!email.includes('@') || !email.includes('.')) {
            toast.error("Please enter a valid email address");
            return false;
        }
        if (!phone.trim()) {
            toast.error("Please enter your phone number");
            return false;
        }
        if (!date) {
            toast.error("Please select a date");
            return false;
        }
        if (!time) {
            toast.error("Please select a time");
            return false;
        }
        return true;
    };

    const handleReservation = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        try {
            const {data} = await axios.post(
                "http://localhost:4000/api/v1/reservation/send",
                {firstName, lastName, email, phone, date, time},
                {
                    headers: {
                        "Content-Type": "application/json"
                    },
                    withCredentials: true
                }
            );
            toast.success(data.message);
            setFirstName("");
            setLastName("");
            setPhone("");
            setEmail("");
            setTime("");
            setDate("");
            navigate("/success");
        } catch (error) {
            const errorMessage = error.response?.data?.message || "An unexpected error occurred. Please try again.";
            toast.error(errorMessage);
            console.error("Reservation error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };
  return (
    <section className='reservation' id='reservation'>
       <div className="container">
        <div className="banner">
            <img src="/reservation.png" alt="res"/>
        </div>
        <div className="banner">
            <div className="reservation_form_box">
                <h1>MAKE A RESERVATION</h1>
                <p>For Further Questions, Please Call</p>
                <form>
                    <div>
                        <input 
                        type="text" 
                        placeholder='First Name' 
                        value={firstName} 
                        onChange={(e)=> setFirstName(e.target.value)} 
                        />
                          <input 
                        type="text" 
                        placeholder='Last Name' 
                        value={lastName} 
                        onChange={(e)=> setLastName(e.target.value)} 
                        />
                    </div>
                    <div>
                        <input type="date" placeholder='Date' value={date} onChange={(e)=> setDate(e.target.value)}/>
                        <input type="time" placeholder='Time' value={time} onChange={(e)=> setTime(e.target.value)}/>
                    </div>
                    <div>
                        <input 
                        type="email"
                        placeholder="Email" 
                        className="email_tag" 
                        value={email} 
                        onChange={(e)=> setEmail(e.target.value)}/>
                         <input 
                        type="number"
                        placeholder="Phone" 
                        className="email_tag" 
                        value={phone} 
                        onChange={(e)=> setPhone(e.target.value)}/>
                        <button type="submit" onClick={handleReservation}>
                            RESERVE NOW{" "}
                            <span>
                                <HiOutlineArrowRight/>
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
        </div> 
    </section>
  )
}

export default Reservation
