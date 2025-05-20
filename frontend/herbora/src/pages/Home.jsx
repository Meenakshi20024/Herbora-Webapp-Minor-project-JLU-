import React, { useState } from 'react'
import foodRecipe from '../assets/foodRecipe.png'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import InputForm from '../components/InputForm'
import frames from '../assets/Untitled design.png'
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'

export default function Home() {
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)

    const addRecipe = () => {
        let token = localStorage.getItem("token")
        if (token)
            navigate("/addRecipe")
        else {
            setIsOpen(true)
        }
    }

    return (<>

       <div style={{ backgroundColor: 'rgb(9, 151, 37)',marginTop:"1rem", overflow: 'hidden' }}>
    <section className='home'>
        <div className='left'>
            <h1 style={{color:"white"}}>Herbal Candy Making Platform</h1>
            <h5 style={{color:'rgb(166, 255, 184)', fontSize:"1.2rem"}}>Herbora, where nature’s healing meets sweet innovation. We specialize in crafting personalized herbal candies designed to promote health, boost immunity, and bring natural relief in a delicious way.</h5>
            <button onClick={addRecipe}>Contact Us</button>
        </div>
        <div className='right'>
            <img src={foodRecipe} width="450px"style={{marginRight:"rem"}} height="700px" alt="Food Recipe" />
        </div>
    </section>
    <div className='bg'>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path fill="#d4f6e8" fillOpacity="1" d="M0,32L40,32C80,32,160,32,240,58.7C320,85,400,139,480,149.3C560,160,640,128,720,101.3C800,75,880,53,960,80C1040,107,1120,181,1200,213.3C1280,245,1360,235,1400,229.3L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
        </svg>
    </div>
</div>

            

                <div className='section-content' style={{backgroundColor: '#ECE852',  alignItems:'center', color:'black'}}>
                    <h1>Our Featured Herbal Candies</h1>
                    <p>Discover our range of herbal candies, carefully crafted with all-natural ingredients to provide you with a delicious and healthy treat.</p>
                    
                </div>
            

                <div className='section-content'style={{backgroundColor: '#E3F0AF',  alignItems:'center', color:'brown'}}>
                    
                    <p>Our herbal candies are made with care to bring the best out of nature's healing powers. No added sugars, preservatives, or chemicals—just pure, herbal goodness in every bite.</p>
                    <h1>Why Choose Herbal Candies?</h1>
                </div>
                <div
  className="section-content"
  style={{
    backgroundColor: '#471d8c',
    height: '90vh',
    position: 'relative',
    overflow: 'hidden',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    textAlign: 'center',
  }}
>
  
  <div
    style={{
      zIndex: 2,
      position: 'relative',
      maxWidth: '700px',
      marginTop: '0',
      marginBottom: '0',
    }}
  >
    <h2 style={{ fontSize: '2.5rem', margin: '0', paddingTop: '0' }}>
      Explore Herbora Products
    </h2>
    <p style={{ fontSize: '1.1rem', margin: '1rem 0 0' }}>
      Discover cost-effective herbal products available 24/7 — from everyday essentials to rare finds —
      everything you need to craft your Herbora candies naturally and creatively.
    </p>
  </div>

  <img
    src={frames}
    alt="Herbora Visual"
    style={{
      position: 'absolute',
      bottom: '-15%',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '55%',
      height: 'auto',
      maxHeight: '100%',
    }}
  />
</div>
<div
  style={{
    backgroundColor: '#111',
    padding: '4rem 2rem',
    color: 'white',
    textAlign: 'center',
    overflow: 'hidden',
  }}
>
  
  <div style={{ maxWidth: '800px', margin: '0 auto' }}>
    <h2
      style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        marginBottom: '0.5rem',
      }}
    >
      Herbello Chronicles: Together
    </h2>
    <p style={{ fontSize: '1.05rem', color: '#ccc' }}>
    Join the Herbello tribe, a group of like-minded souls, as they share remedies, exchange stories, and discover the transformative power of herbs. 
    </p>
  </div>

 
  <div
    style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      gap: '6rem',
      marginTop: '3rem',
      flexWrap: 'wrap',
    }}
  >
   
    <div style={{ position: 'relative', width: '180px', height: '350px' }}>
      <div
        style={{
          backgroundColor: '#f8cc1b',
          width: '220px', 
          height: '250px', 
          borderRadius: '50%',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)', 
          zIndex: 0,
          overflow: 'hidden', 
        }}
      ></div>
      <img
        src={img1}
        alt="Phone 1"
        style={{
          width: '100%',
          borderRadius: '1.5rem',
          position: 'relative',
          zIndex: 1,
        }}
      />
    </div>

   
    <div style={{ position: 'relative', width: '180px', height: '350px' }}>
      <div
        style={{
          backgroundColor: '#b5ea8c',
          width: '220px', 
          height: '250px', 
          borderRadius: '50%',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)', 
          zIndex: 0,
          overflow: 'hidden', 
        }}
      ></div>
      <img
        src={img2}
        alt="Phone 2"
        style={{
          width: '100%',
          borderRadius: '1.5rem',
          position: 'relative',
          zIndex: 1,
          height: '22.8rem',
          objectFit: 'cover',
        }}
      />
    </div>

   
    <div style={{ position: 'relative', width: '180px', height: '350px' }}>
      <div
        style={{
          backgroundColor: '#57e5d7',
          width: '220px', 
          height: '250px', 
          borderRadius: '50%',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)', 
          zIndex: 0,
          overflow: 'hidden', 
        }}
      ></div>
      <img
        src={img3}
        alt="Phone 3"
        style={{
          width: '100%',
          borderRadius: '1.5rem',
          position: 'relative',
          zIndex: 1,
        }}
      />
    </div>
  </div>

 
  <div
    style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '2.5rem',
      flexWrap: 'wrap',
      marginTop: '2.5rem',
    }}
  >
    <p style={{ maxWidth: '220px', fontWeight: 'bold' }}>
    Connect, earn rewards, and gain recognition.
    </p>
    <p style={{ maxWidth: '220px', fontWeight: 'bold' }}>
    Find articles curated for you from Herbello Hub.
    </p>
    <p style={{ maxWidth: '220px', fontWeight: 'bold' }}>
    Discuss and explore the world of herbs and florals
    </p>
  </div>
</div>

       

            {(isOpen) && <Modal onClose={() => setIsOpen(false)}><InputForm setIsOpen={() => setIsOpen(false)} /></Modal>}

            <Footer />
        </>
    )
}
  