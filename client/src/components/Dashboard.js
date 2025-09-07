import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';

function Dashboard() {
  const [chartData, setChartData] = useState({});

  const chart = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('/api/data', {
      headers: { 'x-auth-token': token }
    });
    const data = res.data;

    setChartData({
      labels: data.map(d => new Date(d.timestamp).toLocaleString()),
      datasets: [{
        label: 'Energy Usage',
        data: data.map(d => d.energyUsage),
        fill: false,
        backgroundColor: 'rgb(75, 192, 192)',
        borderColor: 'rgba(75, 192, 192, 0.2)',
      }]
    });
  };

  useEffect(() => {
    chart();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <Line data={chartData} />
    </div>
  );
}

export default Dashboard;