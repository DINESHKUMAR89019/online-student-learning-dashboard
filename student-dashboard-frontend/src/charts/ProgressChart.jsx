import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: { display: false },
    tooltip: { mode: 'index' }
  },
  scales: {
    y: { beginAtZero: true, max: 100, ticks: { color: '#9898a6' } },
    x: { ticks: { color: '#9898a6', maxRotation: 45 } }
  }
};

export default function ProgressChart({ data }) {
  const chartData = {
    labels: (data || []).map((p) => p.courseId?.title || p.courseId || 'Course'),
    datasets: [
      {
        label: 'Progress %',
        data: (data || []).map((p) => p.progressPercentage ?? 0),
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
        borderColor: 'rgb(99, 102, 241)',
        borderWidth: 1
      }
    ]
  };

  return (
    <div style={{ height: '280px', marginTop: '0.5rem' }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
