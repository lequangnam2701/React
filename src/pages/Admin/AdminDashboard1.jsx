import { MovieService } from './api/movieService';
import { useState, useEffect } from 'react';

const AdminDashboard1 = () => {
    const [stats, setStats] = useState([
      { title: 'Total Movies', value: '0', icon: '🎬' },
      { title: 'Total Users', value: '1,234', icon: '👥' },
      { title: 'Total Cinemas', value: '25', icon: '🎭' },
      { title: 'Total Bookings', value: '5,678', icon: '🎟️' },
    ]);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const fetchMovieCount = async () => {
        try {
          const movies = await MovieService.getAllMovies();
          setStats(prevStats => 
            prevStats.map(stat => 
              stat.title === 'Total Movies' 
                ? { ...stat, value: movies.length.toString() }
                : stat
            )
          );
        } catch (error) {
          console.error('Error fetching movie count:', error);
        } finally {
          setLoading(false);
        }
      };
  
      fetchMovieCount();
    }, []);
  
    return (
      <div>
        <h2 className="text-2xl font-semibold mb-6  text-black">Dashboard Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-6 flex items-center"
            >
              <div className="text-3xl mr-4">{stat.icon}</div>
              <div>
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <p className="text-2xl font-semibold">
                  {loading && stat.title === 'Total Movies' ? 'Loading...' : stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default AdminDashboard1;