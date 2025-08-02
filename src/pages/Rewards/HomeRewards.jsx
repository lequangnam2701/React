import React from 'react';

const heroLinks = [
  { text: "Log in", href: "#" },
  { text: "Activate your card", href: "#" },
];

function HeroSection() {
    return (
      <div className="relative bg-black text-white">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between py-5 px-4 md:px-8">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Rewarding you all day, every day with HOYTS Rewards
            </h1>
            <button className="bg-red-600 text-black py-2 px-6 rounded-full text-lg font-semibold mb-4">
              JOIN NOW
            </button>
            <p className="text-lg">
              Already a member?{" "}
              {heroLinks.map((link, index) => (
                <React.Fragment key={index}>
                  <a className="text-red-600" href={link.href}>
                    {link.text}
                  </a>
                  {index === 0 && " or "}
                </React.Fragment>
              ))}
            </p>
          </div>
          <div className="md:w-1/3 flex justify-end">
            <div className="relative">
              <img
                alt="Two happy people in white t-shirts"
                className="w-full h-auto"
                height="150"
                src="https://storage.googleapis.com/a1aa/image/P8l34NvADF4Gdr9y_S53vxcnVIrFeT7OMLe5U0DXHdk.jpg"
              />
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  function AppPromotionSection() {
    // Define an array of promo images
    const promoImages = [
     
      
      {
        id: 3,
        alt: "Screenshots of the HOYTS app - Image 3",
        src: "https://imgix.hoyts.com.au/offers/hoytsrewards-vip-jumbo.png?fit=crop&auto=compress%2cformat&w=1140&h=460", // replace with your URL
        width: 50,
        height: 30,
      },
    ];
  
    return (
      <div className="bg-gray-900 text-white py-16 px-4 md:px-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          {/* Left Side: Promotion Images */}
          <div className="md:w-1/2 mb-8 md:mb-0">
            <div className="grid grid-cols-1 gap-4">
              {promoImages.map((image) => (
                <img
                  key={image.id}
                  alt={image.alt}
                  className="w-full h-auto object-cover"
                  src={image.src}
                  width={image.width}
                  height={image.height}
                />
              ))}
            </div>
          </div>
          {/* Right Side: Text Content */}
          <div className="md:w-1/2 md:pl-8">
            <h2 className="text-3xl font-bold mb-4">
              YOUR MOVIES YOUR REWARDS YOUR NEW APP!
            </h2>
            <p className="text-lg mb-4">
              Download our NEW HOYTS App, exclusive to HOYTS Rewards members! Turn on push notifications to stay up to date on your bookings, HOYTS Rewards membership, and receive exclusive offers.
            </p>
            <a className="text-red-600 text-lg font-semibold" href="#">
              Find out more
            </a>
          </div>
        </div>
      </div>
    );
  }

function HOYTSRewards() {
  return (
    <div>
      <HeroSection />
      <AppPromotionSection />
    </div>
  );
}

export default HOYTSRewards;
