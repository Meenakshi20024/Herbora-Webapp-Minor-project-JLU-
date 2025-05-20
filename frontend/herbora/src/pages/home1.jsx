import React, { useState } from 'react';
import ChatSection from '../components/ChatSection';
import RewardsSection from '../components/RewardsSection';
import MembersSection from '../components/MembersSection';
import AddMemberSection from '../components/AddMemberSection';
import HeaderSection from '../components/HeaderSection';
import FeaturedArticlesSection from '../components/FeaturedArticlesSection';
import Footer from '../components/Footer';
import video from '../assets/Green Modern Bold Vegetable Grocery Presentation.mp4';

import '../App.css';
import '../hApp.css';
import './Home1.css';

export default function Home1() {
  const [members, setMembers] = useState(['Alice', 'Bob', 'Charlie']);

  const addMember = (newMember) => {
    setMembers(prev => [...prev, newMember]);
  };

  return (
    <>
      <div style={{ backgroundColor: '#ECE852', overflow: 'hidden' }}>
        {/* 🌿 Full-Width Background Video */}
        <div className="row my-4">
          <div className="col-12 p-0">
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                objectFit: 'cover',
                borderRadius: '12px'
              }}
            />
          </div>
        </div>
        
        <section
          className="home1-hero-section"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            padding: '4rem 2rem',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          
          <div style={{ flex: '1 1 50%', paddingRight: '2rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2f2f2f' }}>
              Herbello Community Hub
            </h1>
            <p style={{ fontSize: '1.2rem', marginTop: '1rem', color: '#333' }}>
              A place where herb enthusiasts collaborate, grow, and share knowledge.
              Discover rewards, chat with experts, and publish your thoughts.
            </p>
          </div>
          <div style={{ flex: '1 1 40%' }}>
            <img
              src="https://th.bing.com/th/id/OIP.X0tSRphoJi3bcMaHZZaZlQHaEJ?w=284&h=180&c=7&r=0&o=5&pid=1.7"
              alt="Community Visual"
              style={{ width: '100%', borderRadius: '1rem' }}
            />
          </div>
        </section>

        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#fff"
            fillOpacity="1"
            d="M0,192L60,202.7C120,213,240,235,360,229.3C480,224,600,192,720,192C840,192,960,224,1080,224C1200,224,1320,192,1380,176L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div style={{ backgroundColor: '#fff', padding: '4rem 2rem' }}>
        <HeaderSection />

        {/* Rewards Section */}
        <div
          className="section"
          style={{
            backgroundColor: '#E3F0AF',
            padding: '2rem',
            borderRadius: '1rem',
            margin: '2rem 0'
          }}
        >
          <h2 style={{ textAlign: 'center', color: 'brown' }}>Earn Rewards While You Share</h2>
          <RewardsSection />
        </div>

        {/* Featured Articles Section */}
        <div
          className="section"
          style={{
            backgroundColor: '#d4f6e8',
            padding: '2rem',
            borderRadius: '1rem',
            margin: '2rem 0'
          }}
        >
          <h2 style={{ textAlign: 'center', color: '#2f2f2f' , paddingTop:"20px"}}>Popular Reads from Herbello Hub</h2>
          <FeaturedArticlesSection />
        </div>

        {/* Community Members & Add Member Sections Side-by-Side */}
        <div
          className="d-flex justify-content-between"
          style={{ flexWrap: 'wrap', marginTop: '2rem' }}
        >
          <div
            className="section"
            style={{
              backgroundColor: '#fdf6e3',
              padding: '2rem',
              borderRadius: '1rem',
              margin: '2rem 1rem',
              flex: '1 1 45%'
            }}
          >
            <h2 style={{ textAlign: 'center', color: '#333' }}>Community Members</h2>
            <MembersSection members={members} />
          </div>

          <div
            className="section"
            style={{
              backgroundColor: '#f0eaff',
              padding: '2rem',
              borderRadius: '1rem',
              margin: '2rem 1rem',
              flex: '1 1 45%'
            }}
          >
            <h2 style={{ textAlign: 'center', color: '#471d8c' }}>Join the Circle</h2>
            <AddMemberSection addMember={addMember} />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
