import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Calendar, DollarSign, Users, TrendingUp, Film, Building, Clock, Percent } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8001/api/bookings/analytics';

const CinemaAnalyticsDashboard = () => {
  const [activeTab, setActiveTab] = useState('comprehensive');
  const [revenueData, setRevenueData] = useState([]);
  const [occupancyData, setOccupancyData] = useState([]);
  const [comprehensiveData, setComprehensiveData] = useState([]);
  const [filters, setFilters] = useState({
    cinemaId: '',
    movieId: '',
    startDate: '',
    endDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch data function
  const fetchData = async (endpoint, params = {}) => {
    setLoading(true);
    setError('');
    
    try {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value) queryParams.append(key, value);
      });
      
      const url = `${API_BASE_URL}${endpoint}${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (err) {
      setError(`Error fetching data: ${err.message}`);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Load data based on active tab
  useEffect(() => {
    const loadData = async () => {
      switch (activeTab) {
        case 'revenue':
          const revenue = await fetchData('/revenue', filters);
          setRevenueData(revenue);
          break;
        case 'occupancy':
          const occupancy = await fetchData('/occupancy', filters);
          setOccupancyData(occupancy);
          break;
        case 'comprehensive':
          const comprehensive = await fetchData('/comprehensive', filters);
          setComprehensiveData(comprehensive);
          break;
      }
    };
    
    loadData();
  }, [activeTab, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      cinemaId: '',
      movieId: '',
      startDate: '',
      endDate: ''
    });
  };

  // Chart colors
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1'];

  // Revenue Analytics Component
  const RevenueAnalytics = () => {
    const totalRevenue = revenueData.reduce((sum, item) => sum + item.totalRevenue, 0);
    const totalBookings = revenueData.reduce((sum, item) => sum + item.totalBookings, 0);
    const avgRevenue = totalBookings > 0 ? totalRevenue / totalBookings : 0;

    return (
      <div className="space-y-6">
        {/* Revenue Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-green-600">{totalRevenue.toLocaleString()} VNĐ</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tickets</p>
                <p className="text-2xl font-bold text-blue-600">{totalBookings}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Revenue/Booking</p>
                <p className="text-2xl font-bold text-purple-600">{avgRevenue.toLocaleString()} VNĐ</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Revenue by Movie Chart */}
        {/* <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue by Movie</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="movieTitle" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Legend />
              <Bar dataKey="totalRevenue" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div> */}

        {/* Revenue Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue Details</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">Cinema</th>
                  <th className="px-4 py-2 text-left">Movie</th>
                  <th className="px-4 py-2 text-left">Date</th>
                  <th className="px-4 py-2 text-right">Revenue</th>
                  <th className="px-4 py-2 text-right">Tickets</th>
                  <th className="px-4 py-2 text-right">Avg/Booking</th>
                </tr>
              </thead>
              <tbody>
                {revenueData.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="px-4 py-2">{item.cinemaName}</td>
                    <td className="px-4 py-2">{item.movieTitle}</td>
                    <td className="px-4 py-2">{new Date(item.date).toLocaleDateString()}</td>
                    <td className="px-4 py-2 text-right">{item.totalRevenue.toLocaleString()} VNĐ</td>
                    <td className="px-4 py-2 text-right">{item.totalBookings}</td>
                    <td className="px-4 py-2 text-right">{item.averageRevenuePerBooking.toLocaleString()} VNĐ</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Occupancy Analytics Component
  const OccupancyAnalytics = () => {
    const avgOccupancy = occupancyData.length > 0 
      ? occupancyData.reduce((sum, item) => sum + item.occupancyPercentage, 0) / occupancyData.length 
      : 0;
    
    const occupancyByStatus = occupancyData.reduce((acc, item) => {
      acc[item.occupancyStatus] = (acc[item.occupancyStatus] || 0) + 1;
      return acc;
    }, {});

    const statusData = Object.entries(occupancyByStatus).map(([status, count]) => ({
      name: status,
      value: count
    }));

    return (
      <div className="space-y-6">
        {/* Occupancy Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Occupancy</p>
                <p className="text-2xl font-bold text-orange-600">{avgOccupancy.toFixed(1)}%</p>
              </div>
              <Percent className="h-8 w-8 text-orange-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Showings</p>
                <p className="text-2xl font-bold text-indigo-600">{occupancyData.length}</p>
              </div>
              <Clock className="h-8 w-8 text-indigo-600" />
            </div>
          </div>
        </div>

        {/* Occupancy Status Distribution */}
        {/* <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Occupancy Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div> */}

        {/* Occupancy Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Occupancy Details</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">Cinema</th>
                  <th className="px-4 py-2 text-left">Movie</th>
                  <th className="px-4 py-2 text-left">Showing Time</th>
                  <th className="px-4 py-2 text-right">Total Seats</th>
                  <th className="px-4 py-2 text-right">Booked</th>
                  <th className="px-4 py-2 text-right">Occupancy</th>
                  <th className="px-4 py-2 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {occupancyData.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="px-4 py-2">{item.cinemaName}</td>
                    <td className="px-4 py-2">{item.movieTitle}</td>
                    <td className="px-4 py-2">{new Date(item.showingDateTime).toLocaleString()}</td>
                    <td className="px-4 py-2 text-right">{item.totalSeats}</td>
                    <td className="px-4 py-2 text-right">{item.bookedSeats}</td>
                    <td className="px-4 py-2 text-right">{item.occupancyPercentage.toFixed(1)}%</td>
                    <td className="px-4 py-2 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        item.occupancyStatus === 'LOW' ? 'bg-red-100 text-red-800' :
                        item.occupancyStatus === 'MEDIUM' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {item.occupancyStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Comprehensive Analytics Component
  const ComprehensiveAnalytics = () => {
    const totalRevenue = comprehensiveData.reduce((sum, item) => sum + item.revenue, 0);
    const totalBookings = comprehensiveData.reduce((sum, item) => sum + item.totalBookings, 0);
    const avgOccupancy = comprehensiveData.length > 0 
      ? comprehensiveData.reduce((sum, item) => sum + item.occupancyPercentage, 0) / comprehensiveData.length 
      : 0;

    return (
      <div className="space-y-6">
        {/* Comprehensive Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-green-600">{totalRevenue.toLocaleString()} VNĐ</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tickets</p>
                <p className="text-2xl font-bold text-blue-600">{totalBookings}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Occupancy</p>
                <p className="text-2xl font-bold text-orange-600">{avgOccupancy.toFixed(1)}%</p>
              </div>
              <Percent className="h-8 w-8 text-orange-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Showings</p>
                <p className="text-2xl font-bold text-indigo-600">{comprehensiveData.length}</p>
              </div>
              <Film className="h-8 w-8 text-indigo-600" />
            </div>
          </div>
        </div>

        {/* Revenue vs Occupancy Chart */}
        {/* <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue vs Occupancy</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={comprehensiveData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="movieTitle" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="revenue" fill="#8884d8" name="Revenue" />
              <Line yAxisId="right" type="monotone" dataKey="occupancyPercentage" stroke="#ff7300" name="Occupancy %" />
            </LineChart>
          </ResponsiveContainer>
        </div> */}

        {/* Comprehensive Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Comprehensive Analytics</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">Cinema</th>
                  <th className="px-4 py-2 text-left">Movie</th>
                  <th className="px-4 py-2 text-left">Showing</th>
                  <th className="px-4 py-2 text-right">Revenue</th>
                  <th className="px-4 py-2 text-right">Bookings</th>
                  <th className="px-4 py-2 text-right">Seats</th>
                  <th className="px-4 py-2 text-right">Occupancy</th>
                  {/* <th className="px-4 py-2 text-right">Revenue/Seat</th> */}
                </tr>
              </thead>
              <tbody>
                {comprehensiveData.map((item, index) => (
                  <tr key={index} className="border-b">
                    <td className="px-4 py-2">{item.cinemaName}</td>
                    <td className="px-4 py-2">{item.movieTitle}</td>
                    <td className="px-4 py-2">{new Date(item.showingDateTime).toLocaleString()}</td>
                    <td className="px-4 py-2 text-right">{item.revenue.toLocaleString()} VNĐ</td>
                    <td className="px-4 py-2 text-right">{item.totalBookings}</td>
                    <td className="px-4 py-2 text-right">{item.totalSeats}</td>
                    <td className="px-4 py-2 text-right">{item.occupancyPercentage.toFixed(1)}%</td>
                    {/* <td className="px-4 py-2 text-right">{item.revenuePerSeat.toLocaleString()} VNĐ</td> */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      {/* <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Building className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Cinema Analytics Dashboard</h1>
            </div>
          </div>
        </div>
      </div> */}

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6   text-black">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cinema ID</label>
              <input
                type="number"
                value={filters.cinemaId}
                onChange={(e) => handleFilterChange('cinemaId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter cinema ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Movie ID</label>
              <input
                type="number"
                value={filters.movieId}
                onChange={(e) => handleFilterChange('movieId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter movie ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="datetime-local"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="datetime-local"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8" aria-label="Tabs">
              {[
                { id: 'revenue', name: 'Revenue Analytics', icon: DollarSign },
                { id: 'occupancy', name: 'Occupancy Analytics', icon: Users },
                { id: 'comprehensive', name: 'Comprehensive Analytics', icon: TrendingUp }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Loading and Error States */}
        {loading && (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading analytics data...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Content */}
        {!loading && !error && (
          <div>
            {activeTab === 'revenue' && <RevenueAnalytics />}
            {activeTab === 'occupancy' && <OccupancyAnalytics />}
            {activeTab === 'comprehensive' && <ComprehensiveAnalytics />}
          </div>
        )}
      </div>
    </div>
  );
};

export default CinemaAnalyticsDashboard;