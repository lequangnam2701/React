import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CinemaSelector = ({ onSelect }) => {
    const navigate = useNavigate();
    const regions = ["Hà Nội", "Quảng Ninh", "TP Hồ Chí Minh", "Đà Nẵng", "Cần Thơ"];
    const [selectedArea, setSelectedArea] = useState('');

    const handleAreaSelect = (area) => {
        setSelectedArea(area);
        
        // Call onSelect callback if provided
        onSelect && onSelect({
            area: area,
            cinema: null
        });

        // Navigate to SelectCinemas page with selected area
        if (area) {
            navigate('/SelectCinemas', { 
                state: { selectedArea: area }
            });
        }
    };

    return (
        <div className="flex items-center gap-4">
            {/* Select Region */}
            <div className="relative">
                <select
                    className="w-full bg-[#2A2A2A] text-gray-300 px-4 py-2 rounded-xl border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    value={selectedArea}
                    onChange={(e) => handleAreaSelect(e.target.value)}
                >
                    <option value="">-- Chọn khu vực --</option>
                    {regions.map((area) => (
                        <option key={area} value={area}>
                            {area}
                        </option>
                    ))}
                </select>
            </div>

            {/* Show selected area */}
            {selectedArea && (
                <div className="px-3 py-1 bg-red-600 text-white text-sm rounded-full">
                    {selectedArea}
                </div>
            )}
        </div>
    );
};

export default CinemaSelector;