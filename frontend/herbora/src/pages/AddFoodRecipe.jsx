import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import navigate
import emailjs from '@emailjs/browser';

export default function AddFoodRecipe() {
    const [recipeData, setRecipeData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const navigate = useNavigate(); // Create navigate function

    const onHandleChange = (e) => {
        const { name, value } = e.target;
        setRecipeData(prev => ({ ...prev, [name]: value }));
    };

    const onHandleSubmit = async (e) => {
        e.preventDefault();

        const serviceID = 'service_93hjqpp';
        const templateID = 'template_ceb1y6e';
        const publicKey = '8Qe0eLJoNW-Z3CxnM';

        try {
            await emailjs.send(serviceID, templateID, recipeData, publicKey);
            alert('Message sent successfully!');
            setRecipeData({ name: "", email: "", phone: "", message: "" });
            navigate('/'); // Navigate to home after successful submit
        } catch (err) {
            console.error("Error sending message:", err);
            alert('Failed to send message. Please try again.');
        }
    };

    const onHandleClose = () => {
        navigate('/'); // Navigate to home when "Close" is clicked
    };

    return (
        <div className='container'>
            <form className='form' onSubmit={onHandleSubmit}>
                <div style={{ textAlign: 'right' }}>
                    <button type="button" onClick={onHandleClose}>Close ✖</button>
                </div>

                <div className='form-control'>
                    <label>Name</label>
                    <input
                        type="text"
                        className='input'
                        name="name"
                        value={recipeData.name}
                        onChange={onHandleChange}
                        required
                    />
                </div>
                <div className='form-control'>
                    <label>Email</label>
                    <input
                        type="email"
                        className='input'
                        name="email"
                        value={recipeData.email}
                        onChange={onHandleChange}
                        required
                    />
                </div>
                <div className='form-control'>
                    <label>Phone</label>
                    <input
                        type="text"
                        className='input'
                        name="phone"
                        value={recipeData.phone}
                        onChange={onHandleChange}
                    />
                </div>
                <div className='form-control'>
                    <label>Message</label>
                    <textarea
                        className='input-textarea'
                        name="message"
                        rows="5"
                        value={recipeData.message}
                        onChange={onHandleChange}
                        required
                    ></textarea>
                </div>
                <button type="submit">Send Message</button>
            </form>
        </div>
    );
}
