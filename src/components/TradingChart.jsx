import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Mon", value: 120 },
  { name: "Tue", value: 132 },
  { name: "Wed", value: 101 },
  { name: "Thu", value: 134 },
  { name: "Fri", value: 150 },
  { name: "Sat", value: 120 },
];

const TradingChart = ({ darkMode }) => (
  <div className={`p-6 rounded-2xl shadow-md ${darkMode ? "bg-gray-800" : "bg-white"}`}>
    <h3 className={`text-lg font-semibold mb-3 ${darkMode ? "text-white" : "text-gray-800"}`}>Live Market Trend</h3>
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <XAxis dataKey="name" stroke={darkMode ? "#ccc" : "#333"} />
        <YAxis stroke={darkMode ? "#ccc" : "#333"} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#10b981"
          strokeWidth={3}
          dot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default TradingChart;
