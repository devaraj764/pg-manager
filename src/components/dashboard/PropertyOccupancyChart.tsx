
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from "recharts";

const data = [
  {
    name: "Floor 1",
    occupied: 8,
    vacant: 2,
  },
  {
    name: "Floor 2",
    occupied: 6,
    vacant: 4,
  },
  {
    name: "Floor 3",
    occupied: 9,
    vacant: 1,
  },
  {
    name: "Floor 4",
    occupied: 7,
    vacant: 3,
  },
];

// Custom tooltip to improve the look
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border rounded shadow-md text-sm">
        <p className="font-semibold">{label}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-3 h-3 bg-[#14B8A6] rounded-full"></span>
          <span>Occupied: {payload[0].value} rooms</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="w-3 h-3 bg-[#F97316] rounded-full"></span>
          <span>Vacant: {payload[1].value} rooms</span>
        </div>
      </div>
    );
  }
  return null;
};

export default function PropertyOccupancyChart() {
  return (
    <Card className="col-span-3 overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between bg-gray-50 border-b">
        <CardTitle>Harmony PG Occupancy</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="pt-6 px-6 pb-2">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 bg-[#14B8A6] rounded-full"></span>
                <span className="text-xs">Occupied</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 bg-[#F97316] rounded-full"></span>
                <span className="text-xs">Vacant</span>
              </span>
            </div>
            <div className="text-xs text-gray-500">
              Total: 40 rooms
            </div>
          </div>
        </div>
        <div className="h-[300px] p-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5,
              }}
              barSize={40}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="occupied" stackId="a" fill="#14B8A6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="vacant" stackId="a" fill="#F97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
