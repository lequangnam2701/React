import React from 'react';

function FoodDrink() {
  
  const partners = [
    {
      id: 1,
      title: "Ben & Jerry's",
      description:
        "Visit a Ben & Jerry's Scoop Store before or after your movie at HOYTS!",
      image:
        "https://storage.googleapis.com/a1aa/image/JJMh6O6BpPJNzyeB7d6QO8_NmDVB_9gyrEbQOTLZiNA.jpg",
      alt: "Ben & Jerry's ice cream cups",
      link: "#",
    },
    {
      id: 2,
      title: "Ben & Jerry's Ice Cream Cakes",
      description: "Looking to bring the WOW to your next event?",
      image:
        "https://storage.googleapis.com/a1aa/image/J0koyk68v8w4QCFBUSrffXcuDJNOlChdLGPNy7eUaJw.jpg",
      alt: "Ben & Jerry's ice cream cakes",
      link: "#",
    },
    {
      id: 3,
      title: "Chur Burger at HOYTS Chadstone",
      description:
        "Dine in at Chur Burger Chadstone before or after your movie or even take it into the cinema with you!",
      image:
        "https://storage.googleapis.com/a1aa/image/2wYjObzCOI3dBaE-3_Q4qHnkKFHSDH0u23t4zn2u42c.jpg",
      alt: "Chur Burger at HOYTS Chadstone",
      link: "#",
    },
  ];

  return (
    <div className="bg-[#1C1C1C] text-white">
      
      <div className="relative">
  <img
    src="https://imgix.hoyts.com.au/food-and-beverage/treatcity-overlayheader-4000x3000.png?fit=crop&auto=compress%2cformat&crop=focalpoint&fp-x=0.48&fp-y=0.45&w=2180&h=870"
    alt="Candy bar with drinks and popcorn"
    className="w-full h-auto"
    width="1920"
    height="600"
  />
  <div className="absolute top-127 left-0 p-4">
    <h1 className="text-5xl font-bold text-white">Food &amp; Drink</h1>
    <p className="mt-2 text-lg text-white">
      A trip to the movies is nothing without all your favourite Candy Bar treats. <hr></hr>We’ve got something for every tastebud. Discover our food and beverage offers today.
    </p>
  </div>
</div>

     
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">Our Partners</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
          {partners.map((partner) => (
            <div key={partner.id} className="bg-gray-800 p-9 rounded-lg">
              <img
                src={partner.image}
                alt={partner.alt}
                className="w-full h-auto rounded-lg"
                width="400"
                height="300"
              />
              <h3 className="text-xl font-bold mt-4">{partner.title}</h3>
              <p className="mt-2">{partner.description}</p>
              <a href={partner.link} className="text-red-500 mt-4 inline-block">
                Find out more
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FoodDrink;
