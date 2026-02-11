import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#6366f1', '#22c55e', '#eab308', '#ef4444', '#3b82f6', '#8b5cf6'];

export default function ScoreChart({ data }) {
  const chartData = {
    labels: (data || []).map((p) => p.courseId?.title || p.courseId || 'Course'),
    datasets: [
      {
        data: (data || []).map((p) => p.quizScore ?? 0),
        backgroundColor: COLORS.slice(0, (data || []).length),
        borderWidth: 1,
        borderColor: 'var(--bg)'
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { position: 'right', labels: { color: '#e8e8ed', padding: 12 } }
    }
  };

  return (
    <div style={{ height: '280px', marginTop: '0.5rem', maxWidth: '400px' }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
