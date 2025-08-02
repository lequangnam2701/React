import React from 'react';

function HomeExperiences() {
 
  const experiences = [
    {
      id: 1,
      title: 'HOYTS LUX',
      image: 'https://storage.googleapis.com/a1aa/image/Pv-ZUxwMG8nXoqYXF5Y6Y05lalAM9Z9zVpe52UHprmw.jpg',
      alt: 'Luxurious cinema with recliner seats',
    },
    {
      id: 2,
      title: 'HOYTS Xtreme Screen',
      image: 'https://storage.googleapis.com/a1aa/image/FdLIAaV1mC9EfTqb92Qul5G60Irn8aOXFb-a-PkVryE.jpg',
      alt: 'Large cinema screen with many seats',
    },
    {
      id: 3,
      title: 'Onyx Cinema LED Technology',
      image: 'https://storage.googleapis.com/a1aa/image/hqDjsdgD96M10QScArX2pGE4WIAmtzA7AKC_BJJgiVk.jpg',
      alt: 'Cinema with advanced LED technology',
    },
    {
      id: 4,
      title: 'HOYTS Lounges',
      image: 'https://storage.googleapis.com/a1aa/image/Ghc7zsQvtGhEORn7r99v8nryK77iQrLf3hOsJY6IvWs.jpg',
      alt: 'Comfortable cinema lounges',
    },
  ];

  return (
    <div className="bg-[#1C1C1C] text-white">
    
    <div className="relative">
  <img
    src="https://imgix.hoyts.com.au/experiences/page-header--xtremescreen.png?fit=crop&auto=compress%2cformat&crop=focalpoint&fp-x=0.5&fp-y=0.5&w=2280&h=600"
    alt="People enjoying a movie in a cinema with recliner seats and snacks"
    className="w-full h-auto z-0"
  />
  <div className="absolute top-70 left-0 p-4">
    <h1 className="text-3xl font-bold text-white">Experiences</h1>
    <p className="mt-4 text-lg text-white">
      Our signature extra-comfy powered recliners aren’t the only thing we’re loved for. <hr></hr>
      Sit back, relax and get ready to love more about your trip to HOYTS and discover our experiences today.
    </p>
  </div>
</div>

      <div className="px-8 py-12">
        <h2 className="text-2xl font-bold mb-6">Screen Experiences</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="bg-gray-800 rounded-lg overflow-hidden">
              <img
                src={exp.image}
                alt={exp.alt}
                className="w-full h-auto"
                width="300"
                height="200"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold">{exp.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomeExperiences;
