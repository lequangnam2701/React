import React from 'react';

function HomeOffers() {
  
  const movies = [
    {
      id: 1,
      title: 'MOVIE OF THE WEEK',
      price: '$12* Tickets',
      description: 'HOYTS Rewards members get $12* tickets on select movies.',
      image: 'https://storage.googleapis.com/a1aa/image/NFzeNhdRazsEgRn_PncVDBuZUEJYb9OYQv06jvi3FSQ.jpg',
      alt: 'Happy people enjoying a movie',
    },
    {
      id: 2,
      title: '',
      price: '',
      description: 'Discounted movie tickets for HOYTS Rewards Members aged 60+.',
      image: 'https://storage.googleapis.com/a1aa/image/YfN1kVLtQ7dkq_dbQzX0quIVYENbHGTocQq7J4IvTSU.jpg',
      alt: 'Elderly couple enjoying a movie',
    },
    {
      id: 3,
      title: '',
      price: '',
      description: 'HOYTS Rewards Members can enjoy $9* tickets for HOYTS Little Stars sessions.',
      image: 'https://storage.googleapis.com/a1aa/image/9vTKFqVszH3eoXzsxLClMSQY_SW0SvpiAhyegTaVaow.jpg',
      alt: 'Child enjoying a movie',
    },
  ];

 
  const partners = [
    {
      id: 1,
      title: 'ANZ Circle at HOYTS',
      description:
        'Check out great offers and $12* general admission movie tickets every day at HOYTS.',
      image:
        'https://storage.googleapis.com/a1aa/image/OFa89mzjG2rGQXiKUWbUWeYFPZNZCH662L2OW3ZfUW8.jpg',
      alt: 'ANZ Circle logo with popcorn',
      link: '#',
    },
    {
      id: 2,
      title: 'Uber One',
      description:
        'Save more, snack more with $12.50* General Admission movie tickets and $27.50* HOYTS LUX tickets, and unlimited* FREE popcorn refills every day.',
      image:
        'https://storage.googleapis.com/a1aa/image/fx8Sbkhf6zsaWFgr7GWHu40Y6D0cXxn1SLRaJdiysrw.jpg',
      alt: 'Popcorn in a movie theater',
      link: '#',
    },
    {
      id: 3,
      title: 'Foxtel Rewards',
      description:
        'Foxtel Rewards is giving members access to ticket discounts every day of the week.',
      image:
        'https://storage.googleapis.com/a1aa/image/u8TvGB5fJmkoSZmzMBcLK_h6a4S8myb6lKpRhlFFtxU.jpg',
      alt: 'Foxtel Rewards offer with popcorn and drinks',
      link: '#',
    },
  ];

  return (
    <div className="bg-[#1C1C1C] text-white container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-2">HOYTS Rewards</h1>
      <a href="#" className="text-red-500 mb-6 inline-block">
        Join Now
      </a>

      {/* Phần Movies */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {movies.map((movie) => (
          <div key={movie.id} className="relative">
            <img
              src={movie.image}
              alt={movie.alt}
              className="w-full h-full object-cover"
              height="200"
              width="400"
            />
            <div className="absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black to-transparent w-full">
              {movie.title && (
                <h2 className="text-xl font-bold">{movie.title}</h2>
              )}
              {movie.price && (
                <p className="text-red-500">{movie.price}</p>
              )}
              <p>{movie.description}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-4">Partner discounts</h2>

      {/* Phần Partner discounts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {partners.map((partner) => (
          <div key={partner.id} className="bg-gray-800 p-4 rounded">
            <img
              src={partner.image}
              alt={partner.alt}
              className="w-full h-40 object-cover mb-4"
              height="200"
              width="400"
            />
            <h3 className="text-xl font-bold">{partner.title}</h3>
            <p>{partner.description}</p>
            <a href={partner.link} className="text-red-500">
              Find out more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeOffers;
