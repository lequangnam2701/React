import React from 'react';

const eventsData = [
  {
    id: 1,
    image: "https://storage.googleapis.com/a1aa/image/19_G_T7BsGeqodYMv12JCrXKC5nCIyt7FxVfEC48sPk.jpg",
    alt: "A man and a woman standing together in a cityscape at night",
    title: "HOYTS Girls Night",
    description: "Come out girls and prepare for a night of comedy at our next Girls Night on Wednesday, April 9. Watch a single mom's first date turn into a thrilling mystery that welcomes creepy threats and unexpected twists!",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 2,
    image: "https://storage.googleapis.com/a1aa/image/ldK_fQDYNp-GKyAUQpilNZpRqAfWNxEY-UNp4aDfHk8.jpg",
    alt: "A woman looking at a unicorn in a fantasy setting",
    title: "HOYTS Night of Terror",
    description: "Your trip will take a turn when you meet a unicorn. A trip gone wrong is never going to end. Experience horror and greed at our HOYTS Horror Nights, Friday 28th March.",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 3,
    image: "https://storage.googleapis.com/a1aa/image/mcscKtLVzWNsWAUSHbahTB5DUk0vDOSTYdImoI9GgC8.jpg",
    alt: "A group of animated characters including a dog",
    title: "Dog Man",
    description: "Preview! Join the fight as Dog Man faces off against super villain Petey the Cat in a thrilling adventure.",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 4,
    image: "https://storage.googleapis.com/a1aa/image/Ch0iUl4l6EIvgp_Yh13bGwh4WRNJGJnLr0D1_o9EHlY.jpg",
    alt: "A group of people building in a Minecraft-like world",
    title: "A Minecraft Movie",
    description: "Tickets are on sale now! Witness four unlikely heroes build and house - adventure awaits in the excitement of imagination!",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 5,
    image: "https://storage.googleapis.com/a1aa/image/yy30NBZ31LXnwqL5-7zxB3aQq56zb_MqcOD36K77Fok.jpg",
    alt: "A man celebrating his 75th birthday with a crowd",
    title: "André Rieu's 75th Birthday Celebration: The Dream Continues",
    description: "Celebrate Andre Rieu's 75th birthday with this exciting feature film.",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 6,
    image: "https://storage.googleapis.com/a1aa/image/Xmm8AcvnKkuAgPykrG3b81ovNGq0skel9oY7YGnCz-g.jpg",
    alt: "Text 'Hidden Gems' on a purple background",
    title: "Hidden Gems",
    description: "Discover stories made for the big screen.",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 7,
    image: "https://storage.googleapis.com/a1aa/image/7r-hJlaD235GSenRE29JISvWD-qjsDxeAEVv8BV3bdY.jpg",
    alt: "Text 'HOYTS Main Stage' on a blue background",
    title: "Main stage",
    description: "Front row seats to the best live shows and music events on the big screen.",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 8,
    image: "https://storage.googleapis.com/a1aa/image/VjgyVfOFBgKvPS6NjGzPG-Sl_FKrgyKDMPluhP0Br_c.jpg",
    alt: "Text 'World's Greatest Stage Musicals' on a golden background",
    title: "The World's Greatest Musicals - Part Two",
    description: "Don't miss these must-see stage musicals on the big screen.",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 9,
    image: "https://storage.googleapis.com/a1aa/image/gxxiF0pUFOqMpcwvpdjpziezw9G3PyE_vLGcchGhhFs.jpg",
    alt: "A group of people enjoying a movie in a theater",
    title: "Car full of kids at Pix",
    description: "Come join in, relax and enjoy a new movie every Wednesday morning.",
    linkText: "Learn more",
    linkHref: "#"
  },
  {
    id: 10,
    image: "https://storage.googleapis.com/a1aa/image/fEu-5ANmKFxyGdCkJk9MLglPZ6UBsxK-QfGtZGYvIWQ.jpg",
    alt: "An elderly couple smiling and enjoying a movie",
    title: "Morning at the cinema",
    description: "Enjoy movies handpicked just for you every Monday through Thursday morning.",
    linkText: "Learn more",
    linkHref: "#"
  }
];

function Events() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Something for everyone</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {eventsData.map((event) => (
          <div key={event.id} className="bg-gray-800 p-4 rounded-lg">
            <img
              alt={event.alt}
              className="rounded-lg mb-4"
              height="400"
              src={event.image}
              width="600"
            />
            <h2 className="text-xl font-bold mb-2">{event.title}</h2>
            <p className="text-gray-400 mb-4">{event.description}</p>
            <a className="text-red-500" href={event.linkHref}>
              {event.linkText}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;
