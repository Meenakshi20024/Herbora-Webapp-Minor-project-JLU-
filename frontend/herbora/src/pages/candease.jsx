import React, { useState, useEffect } from 'react';
import video from '../assets/Vegetarian Red Curry.mp4'; // Make sure this path is correct
import './candease.css'; // Make sure this path and filename are correct

// Your diseases data remains the same
const diseases = {
  Cough: {
    icon: 'https://cdn-icons-png.flaticon.com/128/2615/2615180.png',
    name: 'Cough',
    ingredients: `• Tulsi (Holy Basil) Leaves – 10-12 fresh leaves
• Ginger – 1 tablespoon (grated)
• Honey – 1 tablespoon
• Clove Powder – ½ teaspoon
• Black Pepper – ¼ teaspoon
• Lemon Juice – 1 tablespoon`,
    instructions: `1. Crush tulsi leaves into a coarse paste.
2. Extract ginger juice by grating and squeezing.
3. Mix all ingredients well.
4. Consume 1 teaspoon thrice daily.
5. Stay hydrated and rest well.`,
    duration: 300,
  },
  Cold: {
    icon: 'https://cdn-icons-png.flaticon.com/128/619/619404.png',
    name: 'Cold',
    ingredients: `• Peppermint Oil – 2 drops
• Licorice Root – 1 teaspoon (boiled into tea)
• Honey – 1 tablespoon
• Lemon – 1 slice`,
    instructions: `1. Prepare peppermint tea with licorice.
2. Add honey and lemon.
3. Sip warm twice daily.
4. Rest and stay warm.`,
    duration: 300,
  },
  Fever: {
    icon: 'https://cdn-icons-png.flaticon.com/128/3781/3781981.png',
    name: 'Fever',
    ingredients: `• Giloy Stem Extract – 2 tablespoons
• Tulsi Leaves – 8-10
• Pomegranate Juice – ½ cup
• Honey – 1 tablespoon`,
    instructions: `1. Boil tulsi leaves with giloy extract.
2. Mix with pomegranate juice and honey.
3. Drink twice daily.
4. Rest and hydrate well.`,
    duration: 600,
  },
  Indigestion: {
    icon: 'https://cdn-icons-png.flaticon.com/128/6037/6037778.png',
    name: 'Indigestion',
    ingredients: `• Fennel Seeds – 1 teaspoon
• Ajwain (Carom) – ½ teaspoon
• Ginger Powder – ½ teaspoon
• Lemon Juice – 1 tablespoon`,
    instructions: `1. Boil fennel and ajwain in water.
2. Add ginger powder and lemon juice.
3. Drink 2-3 times a day after meals.`,
    duration: 300,
  },
  Constipation: {
    icon: 'https://cdn-icons-png.flaticon.com/128/3431/3431694.png',
    name: 'Constipation',
    ingredients: `• Psyllium Husk – 2 teaspoons
• Figs – 3, chopped
• Honey – 1 teaspoon
• Warm Water`,
    instructions: `1. Mix psyllium with figs and honey.
2. Take with warm water.
3. Eat fiber-rich foods.
4. Exercise regularly.`,
    duration: 600,
  },
  Headache: {
    icon: 'https://cdn-icons-png.flaticon.com/128/7408/7408347.png',
    name: 'Headache',
    ingredients: `• Peppermint Oil – 2 drops
• Ginger – 1 teaspoon (fresh)
• Lemon – ½ lemon
• Cloves – 2`,
    instructions: `1. Inhale peppermint oil vapors.
2. Drink ginger tea with lemon.
3. Rest in a dark, quiet room.`,
    duration: 300,
  },
  JointPain: {
    icon: 'https://cdn-icons-png.flaticon.com/128/5019/5019745.png',
    name: 'Joint Pain',
    ingredients: `• Turmeric Powder – ½ teaspoon
• Ginger – 1 teaspoon (fresh)
• Moringa Powder – 1 teaspoon
• Epsom Salt Bath – as needed`,
    instructions: `1. Consume turmeric and ginger daily.
2. Take warm Moringa tea.
3. Soak joints in Epsom salt bath twice a week.`,
    duration: 600,
  },
  Insomnia: {
    icon: 'https://cdn-icons-png.flaticon.com/128/7408/7408338.png',
    name: 'Insomnia',
    ingredients: `• Nutmeg Powder – ¼ teaspoon
• Poppy Seeds – 1 teaspoon
• Warm Milk – 1 cup (with a pinch of turmeric)`,
    instructions: `1. Drink warm milk with nutmeg and poppy seeds.
2. Avoid screens before bed.
3. Practice relaxation techniques.`,
    duration: 600,
  },
  SkinAllergy: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119390.png',
    name: 'Skin Allergy',
    ingredients: `• Aloe Vera Gel – 2 tablespoons
• Turmeric Powder – ¼ teaspoon
• Neem Oil – 2 drops`,
    instructions: `1. Apply aloe vera gel on affected skin.
2. Use neem oil diluted with coconut oil.
3. Keep skin clean and dry.`,
    duration: 300,
  },
  Nausea: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119398.png',
    name: 'Nausea',
    ingredients: `• Ginger – 1 teaspoon (fresh)
• Lemon – ½ lemon
• Peppermint Tea – 1 cup`,
    instructions: `1. Sip ginger and peppermint tea.
2. Chew fresh ginger or lemon slices.
3. Rest and breathe deeply.`,
    duration: 300,
  },
  Asthma: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119396.png',
    name: 'Asthma',
    ingredients: `• Tulsi (Holy Basil) – 8 leaves
• Honey – 1 teaspoon
• Warm Steam Inhalation`,
    instructions: `1. Drink tulsi honey tea.
2. Inhale steam with eucalyptus oil.
3. Avoid triggers.`,
    duration: 600,
  },
  EyeStrain: {
    icon: 'https://cdn-icons-png.flaticon.com/128/2999/2999131.png',
    name: 'Eye Strain',
    ingredients: `• Carrot Juice – ½ cup
• Amla (Indian Gooseberry) – 1 teaspoon powder
• Spinach – ½ teaspoon powder`,
    instructions: `1. Drink carrot and amla juice daily.
2. Rest eyes every 20 mins.
3. Use protective glasses if needed.`,
    duration: 300,
  },
  BloodPressure: {
    icon: 'https://cdn-icons-png.flaticon.com/128/3588/3588102.png',
    name: 'Blood Pressure',
    ingredients: `• Hibiscus Tea – 1 cup
• Lemon – ½ lemon
• Basil – 5 leaves`,
    instructions: `1. Drink hibiscus tea daily.
2. Reduce salt intake.
3. Practice breathing exercises.`,
    duration: 600,
  },
  Obesity: {
    icon: 'https://cdn-icons-png.flaticon.com/128/1016/1016070.png',
    name: 'Obesity',
    ingredients: `• Green Tea – 1 cup
• Cinnamon – ½ teaspoon
• Garcinia Cambogia – ½ teaspoon
• Exercise regularly`,
    instructions: `1. Incorporate green tea and cinnamon daily.
2. Follow a balanced diet.
3. Exercise at least 30 mins daily.`,
    duration: 600,
  },
  LiverHealth: {
    icon: 'https://cdn-icons-png.flaticon.com/128/523/523456.png',
    name: 'Liver Health',
    ingredients: `• Milk Thistle – ½ teaspoon
• Dandelion Root – ½ teaspoon
• Lemon Juice – 1 tablespoon
• Turmeric – ¼ teaspoon`,
    instructions: `1. Consume milk thistle and dandelion tea.
2. Add turmeric to meals.
3. Avoid alcohol and junk food.`,
    duration: 600,
  },
  HairGrowth: {
    icon: 'https://cdn-icons-png.flaticon.com/128/2918/2918234.png',
    name: 'Hair Growth',
    ingredients: `• Amla (Indian Gooseberry) – 1 teaspoon powder
• Bhringraj Powder – ½ teaspoon
• Moringa Powder – ½ teaspoon
• Coconut oil (massage scalp)`,
    instructions: `1. Massage scalp with coconut oil.
2. Take herbal supplements.
3. Eat nutrient-rich foods.`,
    duration: 600,
  },
  SkinNails: {
    icon: 'https://cdn-icons-png.flaticon.com/128/747/747376.png',
    name: 'Skin & Nails',
    ingredients: `• Amla (Indian Gooseberry) – 1 teaspoon powder
• Turmeric – ¼ teaspoon
• Moringa – ½ teaspoon
• Coconut Oil (topical)`,
    instructions: `1. Apply turmeric paste.
2. Use coconut oil for skin.
3. Eat antioxidant-rich foods.`,
    duration: 300,
  },
  Flu: {
    icon: 'https://cdn-icons-png.flaticon.com/128/747/747376.png',
    name: 'Flu',
    ingredients: `• Ginger – 1 teaspoon
• Lemon – ½ lemon
• Honey – 1 tablespoon
• Garlic – 2 cloves`,
    instructions: `1. Drink ginger lemon honey tea.
2. Rest and hydrate.
3. Maintain hygiene.`,
    duration: 300,
  },
  Malaria: {
    icon: 'https://cdn-icons-png.flatication.com/128/9119/9119394.png',
    name: 'Malaria',
    ingredients: `• Neem Leaves – 10 leaves
• Papaya Leaf Extract – 1 teaspoon
• Turmeric – ¼ teaspoon`,
    instructions: `1. Consume neem and papaya leaf juice.
2. Use turmeric in diet.
3. Seek medical advice.`,
    duration: 600,
  },
  Dengue: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119394.png',
    name: 'Dengue',
    ingredients: `• Papaya Leaf Juice – 1 teaspoon
• Lemon – ½ lemon
• Coconut Water – 1 glass`,
    instructions: `1. Drink papaya leaf juice.
2. Stay hydrated.
3. Rest well.`,
    duration: 600,
  },
  KidneyStone: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119392.png',
    name: 'Kidney Stones',
    ingredients: `• Lemon Juice – 1 tablespoon
• Watermelon – slices
• Basil Leaves – 5`,
    instructions: `1. Drink lemon water.
2. Eat watermelon.
3. Use basil in diet.`,
    duration: 600,
  },
  Anemia: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119395.png',
    name: 'Anemia',
    ingredients: `• Spinach – 1 cup
• Pomegranate – ½ cup
• Beetroot – 1 small`,
    instructions: `1. Eat leafy greens and beetroot.
2. Drink pomegranate juice.
3. Consult doctor for supplements.`,
    duration: 600,
  },
  Thyroid: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119390.png',
    name: 'Thyroid',
    ingredients: `• Ashwagandha Powder – ½ teaspoon
• Flaxseed – 1 tablespoon
• Coconut Oil – 1 teaspoon`,
    instructions: `1. Take ashwagandha daily.
2. Include flaxseed in diet.
3. Use coconut oil for cooking.`,
    duration: 600,
  },
  Diabetes: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119392.png',
    name: 'Diabetes',
    ingredients: `• Fenugreek Seeds – 1 teaspoon
• Bitter Gourd Juice – ½ cup
• Cinnamon – ½ teaspoon`,
    instructions: `1. Soak fenugreek seeds overnight.
2. Drink bitter gourd juice daily.
3. Add cinnamon to meals.`,
    duration: 600,
  },
  Gastritis: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119394.png',
    name: 'Gastritis',
    ingredients: `• Chamomile Tea – 1 cup
• Ginger – 1 teaspoon (fresh)
• Aloe Vera Juice – ½ cup`,
    instructions: `1. Drink chamomile tea.
2. Consume ginger and aloe vera.
3. Avoid spicy foods.`,
    duration: 600,
  },
  Gout: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119390.png',
    name: 'Gout',
    ingredients: `• Tart Cherry Juice – ½ cup
• Ginger – 1 teaspoon
• Turmeric – ¼ teaspoon`,
    instructions: `1. Drink tart cherry juice.
2. Include ginger and turmeric in diet.
3. Avoid purine-rich foods.`,
    duration: 600,
  },
  Psoriasis: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119396.png',
    name: 'Psoriasis',
    ingredients: `• Coconut Oil – for topical use
• Turmeric Paste – for topical use
• Omega-3 Fish Oil – supplement`,
    instructions: `1. Apply turmeric paste.
2. Use coconut oil daily.
3. Eat omega-3 rich foods.`,
    duration: 600,
  },
  Eczema: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119390.png',
    name: 'Eczema',
    ingredients: `• Oatmeal – bath soaks
• Coconut Oil – for skin
• Licorice Extract – topical`,
    instructions: `1. Oatmeal baths.
2. Moisturize with coconut oil.
3. Use licorice extract on patches.`,
    duration: 600,
  },
  Leukemia: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119397.png',
    name: 'Leukemia',
    ingredients: `• Consult doctor for treatment plan.`,
    instructions: `• Follow medical advice and treatment plan.`,
    duration: 600,
  },
  Tuberculosis: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119394.png',
    name: 'Tuberculosis',
    ingredients: `• Consult doctor for antibiotics and care.`,
    instructions: `• Follow prescribed medication and rest.`,
    duration: 600,
  },
  HIV_AIDS: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119392.png',
    name: 'HIV/AIDS',
    ingredients: `• Consult healthcare provider for antiretroviral therapy.`,
    instructions: `• Follow prescribed treatment and regular checkups.`,
    duration: 600,
  },
  Hepatitis: {
    icon: 'https://cdn-icons-png.flaticon.com/128/9119/9119394.png',
    name: 'Hepatitis',
    ingredients: `• Rest, balanced diet, avoid alcohol.`,
    instructions: `• Follow doctor’s advice and medication.`,
    duration: 600,
  },
  Astigmatism: {
    icon: 'https://cdn-icons-png.flaticon.com/128/2999/2999131.png',
    name: 'Astigmatism',
    ingredients: `• Eye exercises and regular eye checkups.`,
    instructions: `• Practice eye exercises and see an eye specialist.`,
    duration: 600,
  },
};

const Candease = () => {
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [isCardVisible, setIsCardVisible] = useState(false);

  const handleCardClick = (disease) => {
    setSelectedDisease(disease);
    setIsCardVisible(true); // Show the pop-up card
  };

  const handleCloseCard = () => {
    setIsCardVisible(false); // Hide the pop-up card
    // Optional: Clear selectedDisease after the animation
    setTimeout(() => {
      setSelectedDisease(null);
    }, 300); // Match this with the CSS transition duration
  };

  // Effect to close the card if clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      // Check if the click happened outside the pop-up card AND the close button
      if (isCardVisible &&
          !event.target.closest('.remedy-popup-card') &&
          !event.target.closest('.close-button') // Ensure clicking the close button doesn't trigger this
         )
      {
        handleCloseCard();
      }
    };

    // Add the event listener to the document
    document.addEventListener('mousedown', handleOutsideClick);

    // Clean up the event listener when the component unmounts or isCardVisible changes
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isCardVisible]); // Depend on isCardVisible

  return (
    <div className="candease-container " style={{ marginTop: '40px' }}>
      {/* Full-width video banner */}
      <div >
        <video
          src={video}
          style={{height:"820px"}}
          autoPlay
          loop
          muted
          playsInline
          className="video-element"
        />
        
      </div>
`
<div className="waves-container">
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>
      </div>`
      {/* Content Area - This will be centered and have max-width */}
      <div className="content-area" style={{ paddingTop: '50px' }}>
        {/* Section Title */}
        <h2 className="section-title"style={{ paddingBottom: '40px', color:"white"}} >Browse Ailments</h2>

        {/* Disease Grid */}
        <div className="disease-grid">
          {Object.keys(diseases).map((key) => (
            <div
              key={key}
              className="disease-card"
              onClick={() => handleCardClick(diseases[key])}
            >
              <img
                src={diseases[key].icon}
                alt={diseases[key].name}
                className="card-icon"
              />
              <div className="card-name">{diseases[key].name}</div>
            </div>
          ))}
        </div>

        {/* Remedy Pop-up Card */}
        {selectedDisease && (
          <div className={`remedy-popup-overlay ${isCardVisible ? 'visible' : ''}`}>
            <div className={`remedy-popup-card ${isCardVisible ? 'visible' : ''}`}>
              <button className="close-button" onClick={handleCloseCard}>
                ✕
              </button>
              <h3>Remedy for {selectedDisease.name}</h3>
              <div className="remedy-details">
                <p><strong>🧪 Ingredients:</strong><br />{selectedDisease.ingredients}</p>
                <p><strong>📝 Instructions:</strong><br />{selectedDisease.instructions}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Candease;