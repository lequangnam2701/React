import React from 'react';

function FunctionsParties() {
  // Dữ liệu nội dung của phần này
  const content = {
    title: "Functions & Parties",
    paragraphs: [
      "Give your guests a memorable experience and host your next event at HOYTS.",
    //   "Whether it’s a corporate function, a party, a movie night or the chance to get together with friends  you’ll enjoy exclusive use of our state-of-the-art cinemas, with access to advanced audio visual equipment, gourmet catering and the latest blockbuster movies, your guests are guaranteed to be impressed.",
    //   "Give your guests the VIP treatment and let us take the stress out of planning your next event."
    ]
  };

  return (
    <div className="bg-[#1C1C1C] text-white">
     
        {/* Hình ảnh */}
        <img
          src="https://imgix.hoyts.com.au/birthday-parties/hoyts-csa-lux-templatehero.png?fit=crop&auto=compress%2cformat&crop=focalpoint&fp-x=0.81&fp-y=0.55&w=2280&h=600"
          alt="People enjoying a movie in a cinema with food and drinks"
          className="w-full h-auto"
          width="800"
          height="600"
        />
        {/* Nội dung bên dưới hình ảnh */}
        <div className="bg-[#1C1C1C] p-8 rounded-lg mt-4 space-y-4">
          <h1 className="text-3xl font-bold">{content.title}</h1>
          {content.paragraphs.map((para, index) => (
            <p key={index} className="text-lg">{para}</p>
          ))}
        </div>
      </div>
   
  );
}

function SomethingForEveryone() {
  const items = [
    {
      title: "Birthday Parties",
      description:
        "Check out our great value party packages starting at just $24.95, which includes 2 complimentary adult tickets for each party.",
      image:
        "https://storage.googleapis.com/a1aa/image/E14BcKW3Th1MylTrITkpQv1TxrwAfZgagF049PY2_Eo.jpg",
      alt: "Birthday party snacks including chips, pizza, and cake",
      linkText: "Find out more",
      link: "#"
    },
    {
      title: "Corporate Events",
      description:
        "With venues nationwide, gourmet catering and access to the latest blockbuster movies, your guests are guaranteed to be impressed.",
      image:
        "https://storage.googleapis.com/a1aa/image/PFRWC3EAf5985AXjDY7CTc4BarxZHFa3hJLDCf9jTzs.jpg",
      alt: "Corporate event with a speaker at a podium",
      linkText: "Find out more",
      link: "#"
    },
    {
      title: "Private Hire",
      description:
        "Perfect for company presentations, corporate functions and events, product launches and activations, roadshows, conferences and more.",
      image:
        "https://storage.googleapis.com/a1aa/image/8rBLx1mwfrLlZ4NgjXN3bvv5zqrOHijtWfpDue3cc80.jpg",
      alt: "Private hire event with people seated in a theater",
      linkText: "Enquire now",
      link: "#"
    },
    {
      title: "School Group Bookings",
      description:
        "An excursion to the movies is easy to organise and provides a powerful medium to present information that is exciting and memorable.",
      image:
        "https://storage.googleapis.com/a1aa/image/uejEhxHMv5MwI6acr56kziPQHm5oBuqHU16BKM2Zn_0.jpg",
      alt: "School group enjoying a movie",
      linkText: "Enquire now",
      link: "#"
    },
    {
      title: "Fundraising Vouchers",
      description:
        "Forget chocolates, deliver blockbuster results for your school or chosen charity with HOYTS Movie Vouchers!",
      image:
        "https://storage.googleapis.com/a1aa/image/0DA7__FuY_CS3kDDs9M7czRh3TWvPEqhODa9vxOrVMM.jpg",
      alt: "Fundraising vouchers",
      linkText: "Find out more",
      link: "#"
    },
    {
      title: "Private Birthday Parties",
      description:
        "Make their birthday unforgettable with a private birthday party.",
      image:
        "https://storage.googleapis.com/a1aa/image/-7e8pjP2pIt7y9OB0bFy233xbeiCrbtITFLm-0AWhqs.jpg",
      alt: "Private birthday party with children celebrating",
      linkText: "Enquire now",
      link: "#"
    }
  ];

  return (
    <div className="container mx-auto p-4 bg-[#1C1C1C] text-white">
      <h1 className="text-3xl font-bold mb-6">Something for everyone</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <div key={index} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-48 object-cover"
              width="600"
              height="400"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
              <p className="text-gray-400 mb-4">{item.description}</p>
              <a className="text-red-500 font-semibold" href={item.link}>
                {item.linkText}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CombinedPage() {
  return (
    <div>
      <FunctionsParties />
      <SomethingForEveryone />
    </div>
  );
}

export default CombinedPage;
