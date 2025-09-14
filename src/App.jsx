import React from 'react';
import './index.css';

const StyleInjector = () => (
  <style>{`
    /* Additional dynamic styles if needed */
  `}
  </style>
);

// --- Reusable Generic Card Component ---
function Card({ children, className }) {
  // merge any additional classes passed via props
  const cardClasses = `card ${className || ''}`;
  return (
    <div className={cardClasses}>
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

// --- Specific Card Content Components ---
function UserProfile({ user }) {
  return (
    <div className="user-profile">
      <img className="user-profile-avatar" src={user.avatarUrl} alt={user.name} />
      <h3 className="user-profile-name">{user.name}</h3>
      <p className="user-profile-title">{user.title}</p>
      <p className="user-profile-bio">{user.bio}</p>
      <button className="btn btn-indigo">
        View Profile
      </button>
    </div>
  );
}

function PricingTier({ tier }) {
  return (
    <div className="pricing-tier">
      <h3 className="pricing-tier-name">{tier.name}</h3>
      <p className="pricing-tier-price">${tier.price}<span>/mo</span></p>
      <ul className="pricing-tier-features">
        {tier.features.map((feature, index) => (
          <li key={index}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            {feature}
          </li>
        ))}
      </ul>
      <button className={`btn ${tier.featured ? 'btn-featured' : 'btn-standard'}`}>
        {tier.buttonText}
      </button>
    </div>
  );
}

// --- Main App Component ---
export default function App() {
  const users = [
    {
      name: 'Elena Rodriguez',
      title: 'Lead UX Designer',
      avatarUrl: 'https://placehold.co/128x128/E6DFF6/31206D?text=ER',
      bio: 'Creating intuitive and beautiful user experiences that delight users and drive business goals.'
    },
     {
      name: 'Marcus Chen',
      title: 'Senior Frontend Developer',
      avatarUrl: 'https://placehold.co/128x128/D1FAE5/064E3B?text=MC',
      bio: 'Bringing designs to life with clean, efficient, and scalable code in React and Vue.'
    }
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: 29,
      features: ['5 Projects', 'Basic Analytics', '24/7 Support'],
      buttonText: 'Choose Plan',
      featured: false,
    },
    {
      name: 'Business',
      price: 99,
      features: ['Unlimited Projects', 'Advanced Analytics', 'Dedicated Support', 'API Access'],
      buttonText: 'Get Started',
      featured: true,
    }
  ];

  return (
    <>
      <StyleInjector />
      <div className="app-container">
        <div className="main-content">
          <header className="app-header">
            <h1 className="app-header-title">Flexible Card Layouts</h1>
            <p className="app-header-subtitle">A demonstration of React's composition and `children` prop.</p>
          </header>

          <div className="card-grid">

            <UserProfileCard user={users[0]} />
            <UserProfileCard user={users[1]} />

            <PricingTierCard tier={pricingTiers[0]} />
            <Card className="card-featured">
              <span className="featured-badge">Most Popular</span>
              <PricingTier tier={pricingTiers[1]} />
            </Card>

            <Card className="md-col-span-2">
              <div className="announcement-card">
                   <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.636 5.636a9 9 0 0112.728 0M18.364 18.364A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
                   <h2>New Features Available!</h2>
                   <p>We've just launched a new dashboard and improved analytics. Explore the new features today and supercharge your workflow.</p>
                   <button className="btn btn-yellow">
                      Learn More
                  </button>
              </div>
            </Card>

              <div className="card image-card">
                  <div className="image-card-content">
                    <img src="https://placehold.co/600x400/60A5FA/FFFFFF?text=Composition!" alt="Abstract composition" className="image-card-img" />
                    <div className="image-card-text">
                        <h3>Image Card</h3>
                        <p>This card's primary content is an image, demonstrating how flexible the card component is.</p>
                    </div>
                  </div>
              </div>

               <div className="lg-col-span-2">
                  <WeatherCard />
               </div>
          </div>
        </div>
      </div>
    </>
  );
}


// --- Helper Components to organize App structure ---
function UserProfileCard({ user }) {
    return (
        <Card>
            <UserProfile user={user} />
        </Card>
    )
}

function PricingTierCard({ tier }) {
    return (
        <Card>
            <PricingTier tier={tier} />
        </Card>
    )
}

function WeatherCard() {
    return (
         <Card className="weather-card">
            <div className="weather-card-top">
              <div>
                <h3>Dodoma, Tanzania</h3>
                <p>Sunday, 6:33 AM</p>
              </div>
              <div className="weather-card-temp">
                 <p>18°C</p>
                 <p>Clear Sky</p>
              </div>
            </div>
            <div className="weather-card-forecast">
                <div className="weather-card-forecast-item">
                    <p>7 AM</p><p>🌅</p><p>19°</p>
                </div>
                 <div className="weather-card-forecast-item">
                    <p>8 AM</p><p>☀️</p><p>21°</p>
                </div>
                 <div className="weather-card-forecast-item">
                    <p>9 AM</p><p>☀️</p><p>23°</p>
                </div>
                 <div className="weather-card-forecast-item">
                    <p>10 AM</p><p>☀️</p><p>25°</p>
                </div>
            </div>
        </Card>
    )
}

