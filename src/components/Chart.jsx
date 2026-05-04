import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Customized } from "recharts";

const books = [
  { key: "gatsby",      name: "The Great Gatsby",       pages: 192, center: 10, color: "#1E88E5" },
  { key: "mockingbird", name: "To kill a mocking bird", pages: 281, center: 30, color: "#00BFA5" },
  { key: "orwell",      name: "1984",                   pages: 328, center: 50, color: "#FFB300" },
  { key: "alchemist",   name: "The Alchemist",          pages: 177, center: 70, color: "#FF7043" },
  { key: "pride",       name: "Pride and prejudice",    pages: 279, center: 90, color: "#E53935" },
];

const SPIKE_WIDTH = 3;

const data = (() => {
  const points = [];
  for (let x = 0; x <= 100; x += 0.25) {
    const point = { x: parseFloat(x.toFixed(2)) };
    books.forEach((book) => {
      const val = book.pages * Math.exp(-0.5 * Math.pow((x - book.center) / SPIKE_WIDTH, 2));
      point[book.key] = val < 0.05 ? 0 : parseFloat(val.toFixed(3));
    });
    points.push(point);
  }
  return points;
})();

const CustomXTick = ({ x, y, payload }) => {
  const book = books.find((b) => b.center === payload.value);
  if (!book) return null;
  const words = book.name.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");
  return (
    <g transform={`translate(${x},${y})`}>
      <text dy={16} textAnchor="middle" fill="#9CA3AF" fontSize={11.5} fontFamily="sans-serif">
        {line1}
      </text>
      {line2 && (
        <text dy={30} textAnchor="middle" fill="#9CA3AF" fontSize={11.5} fontFamily="sans-serif">
          {line2}
        </text>
      )}
    </g>
  );
};

const CustomYTick = ({ x, y, payload }) => (
  <text x={x - 8} y={y + 4} textAnchor="end" fill="#9CA3AF" fontSize={12} fontFamily="sans-serif">
    {payload.value === 0 ? "00" : payload.value}
  </text>
);

const ValueLabels = ({ xAxisMap, yAxisMap }) => {
  if (!xAxisMap || !yAxisMap) return null;
  const xAxis = Object.values(xAxisMap)[0];
  const yAxis = Object.values(yAxisMap)[0];
  return (
    <g>
      {books.map((book) => {
        const px = xAxis.scale(book.center);
        const py = yAxis.scale(book.pages);
        return (
          <text
            key={book.key}
            x={px}
            y={py - 10}
            textAnchor="middle"
            fill={book.color}
            fontSize={14}
            fontWeight="700"
            fontFamily="sans-serif"
          >
            {book.pages}
          </text>
        );
      })}
    </g>
  );
};

export default function Chart() {
  return (
    <div className="bg-gray-100 rounded-2xl pt-8 pb-4 w-full max-w-4xl mx-auto font-sans mb-5">
      <ResponsiveContainer width="100%" height={420}>
        <AreaChart
          data={data}
          margin={{ top: 30, right: 40, left: 10, bottom: 40 }}
        >
          <CartesianGrid
            strokeDasharray="5 5"
            stroke="#D1D5DB"
            vertical={false}
          />
          <XAxis
            dataKey="x"
            type="number"
            domain={[0, 100]}
            ticks={[10, 30, 50, 70, 90]}
            tick={<CustomXTick />}
            axisLine={false}
            tickLine={false}
            interval={0}
          />
          <YAxis
            domain={[0, 340]}
            ticks={[0, 85, 170, 255, 340]}
            tick={<CustomYTick />}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          {books.map((book) => (
            <Area
              key={book.key}
              type="monotone"
              dataKey={book.key}
              stroke={book.color}
              strokeWidth={1.5}
              fill={book.color}
              fillOpacity={0.9}
              dot={false}
              activeDot={false}
              isAnimationActive={true}
              animationDuration={900}
            />
          ))}
          <Customized component={ValueLabels} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}