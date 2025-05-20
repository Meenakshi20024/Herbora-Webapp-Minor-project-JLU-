import React from 'react';
import { FaTrophy, FaCertificate } from 'react-icons/fa';
import ChatSection from './ChatSection';
import herbora from '../assets/herbora.png';
import video from '../assets/Green Modern Bold Vegetable Grocery Presentation.mp4';
// import "bootstrap/dist/css/bootstrap.min.css"; // Remove this line if it was here
import './HeaderSection.css'; // Ensure your custom CSS is imported

const HeaderSection = () => {
  return (
    <div className="div"  >
      <div><video/></div>
      {/* Community + Chat */}
      <div className="row gx-4"> {/* gx-4 needs custom margin handling */}
        {/* Left: Herbellos Community Card */}
        <div className="col-12 col-lg-6 mb-4">
          <div className="card h-100 shadow-sm"> {/* h-100, shadow-sm need custom styles */}
            <div className="card-body d-flex flex-column"> {/* d-flex, flex-column need custom styles */}
              <div className="d-flex align-items-center mb-3" style={{ padding:"20px" }}> {/* d-flex, align-items-center, mb-3 need custom styles */}
                <img
                  src={herbora}
                  alt="Green Thumbs"
                  className="rounded-circle me-3" // rounded-circle, me-3 need custom styles
                  width="60"
                  height="60"
                 // padding needs custom styles
                />
                <div>
                  <h5 className="card-title " style={{paddingTop:"40px", paddingLeft:"0"}}>Herbellos Society</h5> {/* card-title needs custom styles */}
                  <small className="text-success fw-bold" style={{padding:"0",margin:"0"}}>✔ Active Community</small> {/* text-success, fw-bold need custom styles */}
                </div>
              </div>

              <p className="card-text flex-grow-1"> {/* card-text, flex-grow-1 need custom styles */}
                A vibrant community dedicated to sharing plant care tips, herbal candy making tips, and celebrating the joy
                of growing. Join fellow plant parents in their green journey!
              </p>
              <button className="btn btn-success mt-auto" style={{backgroundColor:"green", color:"white"}}>Join Community</button> {/* btn, btn-success, mt-auto need custom styles */}
            </div>
          </div>
        </div>

        {/* Right: Chat Section */}
        <div className="col-12 col-lg-6 mb-4">
          <ChatSection />
        </div>
      </div>

    </div>
  );
};

export default HeaderSection;