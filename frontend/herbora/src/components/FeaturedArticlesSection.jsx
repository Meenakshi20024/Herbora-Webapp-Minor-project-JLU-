import React, { useState } from "react";
import { Modal, Button, Carousel } from "react-bootstrap";

import "./FeaturedArticlesSection.css";
import "../hApp.css";

const articles = [
  {
    id: 1,
    title: "Herbal Candies: Sweet Treats with Health Benefits",
    image: "https://i.pinimg.com/736x/3d/09/c0/3d09c0287801ea5823be18c4056daffd.jpg",
    content: "These herbal candies are more than just a delight to your taste buds—they offer natural healing benefits. Packed with herbs like ginger, tulsi, and licorice, they can soothe sore throats, improve digestion, and boost immunity, making them perfect for daily wellness.",
  },
  {
    id: 2,
    title: "5 Healing Herbs for Daily Wellness",  image: "https://i.pinimg.com/736x/f3/ca/37/f3ca376dbb187c15db4bbe3834945219.jpg",
    content: "Explore the benefits of five powerful herbs—ashwagandha for stress, tulsi for respiratory health, turmeric for inflammation, mint for digestion, and cinnamon for blood sugar control. Integrating them into your daily routine can transform your health naturally.",
  },
  {
    id: 3,
    title: "Natural Teas to Boost Immunity",  image: "https://i.pinimg.com/736x/5b/30/21/5b302146380d00967253a27a5c008d4d.jpg",
    content: "Teas made from tulsi, ginger, lemongrass, and peppercorns are rich in antioxidants and anti-inflammatory compounds. A warm cup daily helps strengthen your immune defenses and brings a sense of calm and rejuvenation.",
  },
  {
    id: 4,
    title: "Ayurveda: The Science of Life",  image: "https://i.pinimg.com/736x/3d/4c/f2/3d4cf2f7a2e3ee82f52db985baaa29fe.jpg",
    content: "Ayurveda, India's ancient system of medicine, emphasizes balance among the mind, body, and spirit. It focuses on preventive care through diet, herbal remedies, lifestyle changes, and mindfulness. Discover how this 5,000-year-old wisdom still holds relevance today.",
  },
  {
    id: 5,
    title: "How to Grow Medicinal Plants at Home",  image: "https://i.pinimg.com/736x/b9/25/ee/b925eec838af26624986477e10272d41.jpg",
    content: "Starting a small medicinal herb garden at home is easier than you think. Grow basil, aloe vera, mint, turmeric, and lemongrass with basic pots, sunlight, and water. These plants can be used in teas, balms, and remedies for everyday ailments.",
  },
  {
    id: 6,
    title: "Herbs for Stress Relief and Sleep",  image: "https://i.pinimg.com/736x/c9/7e/1d/c97e1dde7e36334a0184ebcf2df79e57.jpg",
    content: "Chamomile, valerian root, lavender, and passionflower are known for their calming effects. These herbs can be brewed into teas or used in essential oils to reduce anxiety, induce restful sleep, and promote emotional balance.",
  },
  {
    id: 7,
    title: "Turmeric and Honey: Golden Remedy",  image: "https://i.pinimg.com/736x/32/d3/6f/32d36f216bff6410ab20ddef1a2599a9.jpg",
    content: "The blend of turmeric and honey forms a golden remedy that has antibacterial, anti-inflammatory, and healing properties. This ancient Ayurvedic mix is often consumed to relieve sore throats, detoxify the body, and support overall immunity.",
  },
  {
    id: 8,
    title: "Daily Detox with Lemon-Ginger Water",  image: "https://i.pinimg.com/474x/99/dc/ca/99dccad08dd5e2bede205735af876444.jpg",
    content: "Kickstart your mornings with a detoxifying drink of lemon-ginger water. It aids digestion, boosts metabolism, flushes out toxins, and keeps your skin radiant. Add a pinch of cayenne for an extra health kick.",
  },
  {
    id: 9,
    title: "Cinnamon’s Surprising Health Benefits",  image: "https://i.pinimg.com/736x/25/2a/8d/252a8d9544d9e053d55a9004379233b9.jpg",
    content: "Cinnamon not only enhances flavor but also improves insulin sensitivity, reduces inflammation, and has antimicrobial properties. From teas to smoothies, this spice can be your secret weapon for better metabolic health.",
  },
  {
    id: 10,
    title: "Understanding Doshas: Vata, Pitta, Kapha",  image: "https://i.pinimg.com/736x/0e/9c/6c/0e9c6c313c57522f1d255210c4934a6e.jpg",
    content: "In Ayurveda, doshas are the energies that define every individual's makeup. Understanding your dominant dosha helps personalize diet, exercise, and lifestyle choices. Balance among Vata (air), Pitta (fire), and Kapha (earth) is the key to holistic well-being.",
  },
  {
    id: 11,
    title: "Holy Basil: Queen of Herbs",  image: "https://i.pinimg.com/736x/e5/bf/c4/e5bfc4a0a658364d587858d8c5e460ed.jpg",
    content: "Holy Basil or Tulsi is revered in Indian households not only for spiritual reasons but also for its medicinal properties. It supports respiratory health, enhances immunity, and helps in managing stress. Add it to teas or chew a few leaves daily.",
  },
  {
    id: 12,
    title: "Peppermint: Nature’s Digestive Aid",  image: "https://i.pinimg.com/736x/97/b2/6d/97b26d2489e4c6a7b7d7c6b5e9236c74.jpg",
    content: "Peppermint helps relieve bloating, indigestion, and nausea. Its cooling properties also reduce headaches and tension. Sip on peppermint tea or use its oil in diffusers to experience its soothing benefits.",
  },
  {
    id: 13,
    title: "Licorice Root: Sweet Support for Colds",  image: "https://i.pinimg.com/736x/d4/08/90/d40890a25f8dd6b0ec56cde8ac84a251.jpg",
    content: "Licorice root acts as a natural expectorant and is often used in herbal cough syrups and teas. Its anti-inflammatory and soothing properties make it effective for sore throats, ulcers, and even adrenal fatigue.",
  },
  {
    id: 14,
    title: "Neem: The Bitter Healer",  image: "https://i.pinimg.com/736x/0f/16/f1/0f16f151753ab5696a72d742c138a2f0.jpg",
    content: "Neem leaves have antibacterial, antifungal, and blood-purifying qualities. Traditionally used in treating acne, infections, and skin problems, neem is a must-have herb in any natural healing toolkit.",
  },
  {
    id: 15,
    title: "Ginger: The Universal Medicine",  image: "https://i.pinimg.com/736x/00/fa/1c/00fa1cb313f4d2ec455ca7a468cc0621.jpg",
    content: "Ginger is known for its warming and digestive properties. It alleviates nausea, reduces inflammation, and supports heart health. From teas to candies, ginger can be consumed in various forms to unlock its therapeutic potential.",
  }
];


const FeaturedArticlesSection = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  // Group articles into sets of 3 for each carousel slide
  const chunkedArticles = [];
  for (let i = 0; i < articles.length; i += 3) {
    chunkedArticles.push(articles.slice(i, i + 3));
  }

  return (
    <div className=" text-center">
    {/* Section Title at the Top */}
    
  
    {/* Carousel Navigation and Items */}
    <div className="row d-flex align-items-center">
      <div className="col-1 d-flex justify-content-center">
        <span
          role="button"
          onClick={() =>
            handleSelect(index === 0 ? chunkedArticles.length - 1 : index - 1)
          }
          className="carousel-nav-icon"
        >
          <svg viewBox="0 0 129 129" width="32" height="32">
            <path d="M88.6,121.3c0.8,0.8,1.8,1.2,2.9,1.2s2.1-0.4,2.9-1.2c1.6-1.6,1.6-4.2,0-5.8l-51-51l51-51c1.6-1.6,1.6-4.2,0-5.8s-4.2-1.6-5.8,0l-54,53.9c-1.6,1.6-1.6,4.2,0,5.8L88.6,121.3z" />
          </svg>
        </span>
      </div>
  
      <div className="col-10">
        <Carousel
          activeIndex={index}
          onSelect={handleSelect}
          indicators={false}
          interval={null}
        >
          {chunkedArticles.map((group, slideIndex) => (
            <Carousel.Item key={slideIndex}>
              <div className="row m-5">
                {group.map((article, idx) => (
                  <div className="col-md-4 mt-5 mb-5 " key={idx}>
                    <div
                      className="card article-card "
                      onClick={() => setSelectedArticle(article)}style={{ height: "400px", objectFit: "cover" }}
                    >
                      <img
                        src={article.image}
                        className="card-img-top"
                        alt={article.title}
                        style={{ height: "250px", objectFit: "cover" }}
                      />
                      <div className="card-body" style={{backgroundColor: "white"}}>
                        <h5 className="card-title">{article.title}</h5>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
  
      <div className="col-1 d-flex justify-content-center">
        <span
          role="button"
          onClick={() => handleSelect((index + 1) % chunkedArticles.length)}
          className="carousel-nav-icon"
        >
          <svg viewBox="0 0 129 129" width="32" height="32">
            <path d="M40.4,121.3c-0.8,0.8-1.8,1.2-2.9,1.2s-2.1-0.4-2.9-1.2c-1.6-1.6-1.6-4.2,0-5.8l51-51l-51-51c-1.6-1.6-1.6-4.2,0-5.8c1.6-1.6,4.2-1.6,5.8,0l53.9,53.9c1.6,1.6,1.6,4.2,0,5.8L40.4,121.3z" />
          </svg>
        </span>
      </div>
    </div>
  
    {/* Modal for Article Preview */}
    <Modal
      show={!!selectedArticle}
      onHide={() => setSelectedArticle(null)}
      centered
      size="lg"
    >
      <Modal.Header closeButton>
        <Modal.Title>{selectedArticle?.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center">
  <img
    src={selectedArticle?.image}
    alt={selectedArticle?.title}
    style={{ maxWidth: "100%", maxHeight: "300px", objectFit: "cover", marginBottom: "20px" }}
  />
  <p>{selectedArticle?.content}</p>
</Modal.Body>
<Modal.Footer>
  <Button variant="secondary" onClick={() => setSelectedArticle(null)}>
    Close
  </Button>
</Modal.Footer>

    </Modal>
  </div>
  
  );
};

export default FeaturedArticlesSection;
