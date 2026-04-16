import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

const MarketChart = ({ sparklineData = [] }) => {

  const safeData = Array.isArray(sparklineData) ? sparklineData : [];

  if (safeData.length === 0) {
    return (
      <div className="text-[10px] text-center opacity-30 mt-4">
        no data
      </div>
    );
  }

  const data = {
    labels: safeData.map((_, i) => i),
    datasets: [
      {
        data: safeData,
        borderColor: '#ec4899', // 💖 pink line
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
        fill: true,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 100);

          // 🔥 pink → purple gradient
          gradient.addColorStop(0, 'rgba(236, 72, 153, 0.4)'); // pink
          gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.25)'); // purple mid
          gradient.addColorStop(1, 'rgba(0, 0, 0, 0)'); // fade out

          return gradient;
        },
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true }
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  };

  return (
    <div className="h-[60px] w-full mt-4 border-t border-white/5 pt-2">
      <Line data={data} options={options} />
    </div>
  );
};

export default MarketChart;