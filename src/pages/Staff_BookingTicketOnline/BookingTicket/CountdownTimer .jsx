// CountdownTimerSync.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MAX_DURATION = 600; // 10 phút

const CountdownTimer = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());

  function getTimeLeft() {
    const start = localStorage.getItem('countdownStart');
    if (!start) return MAX_DURATION;
    const diff = Math.floor((Date.now() - new Date(start)) / 1000);
    return Math.max(MAX_DURATION - diff, 0);
  }

  useEffect(() => {
    if (!localStorage.getItem('countdownStart')) {
      localStorage.setItem('countdownStart', new Date().toISOString());
    }

    const interval = setInterval(() => {
      const left = getTimeLeft();
      setTimeLeft(left);
      if (left <= 0) {
        clearInterval(interval);
        localStorage.removeItem('countdownStart');
        navigate('/'); // ⏰ Hết giờ, về trang chủ
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="text-xl font-bold text-red-600">
      Còn lại: {formatTime(timeLeft)}
    </div>
  );
};

export default CountdownTimer;
