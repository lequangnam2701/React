
import { useParams } from 'react-router-dom';
import movies from './moviesData'; 

export default function MovieDetail() {
  const { movieId } = useParams();

  const movie = movies.find((m) => m.id === Number(movieId));

  if (!movie) {
    return (
      <div className="p-8 bg-[#1C1C1C] text-white min-h-screen">
        <h1 className="text-3xl font-bold">Phim không tồn tại</h1>
      </div>
    );
  }

  return (
    <div className="p-8 bg-[#1C1C1C] text-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <img src={movie.image} alt={movie.title} className="w-full object-cover rounded" />
        <h1 className="text-4xl font-bold mt-4">{movie.title}</h1>
        <div className="flex items-center text-gray-400 text-sm mt-2">
          <span>{movie.duration}</span> <span className="mx-2">|</span>
          <span>{movie.releaseDate}</span>
        </div>
        <p className="mt-4 text-gray-300">{movie.description}</p>
    
      </div>
    </div>
  );
}
