import { useEffect, useState } from "react";
import axios from "axios";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function AnalyticsDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/analytics/stats")
      .then(res => setData(res.data));
  }, []);

  const labels = data.map(d => d.date);

  return (
    <div>
      <h2>📊 Marketing Analytics</h2>

      {/* Messages Sent */}
      <Line
        data={{
          labels,
          datasets: [
            {
              label: "Messages Sent",
              data: data.map(d => d.count),
            },
          ],
        }}
      />

      {/* Promotions Performance */}
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: "Messages Per Day",
              data: data.map(d => d.count),
            },
          ],
        }}
      />

      {/* Cost Analysis */}
      <Pie
        data={{
          labels,
          datasets: [
            {
              label: "Cost ($)",
              data: data.map(d => d.cost),
            },
          ],
        }}
      />
    </div>
  );
}
