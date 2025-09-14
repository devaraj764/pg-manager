
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const recentTenants = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.s@example.com",
    unit: "Room 202",
    moveInDate: "15 Mar 2025",
    status: "Active",
    image: null,
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya.p@example.com",
    unit: "Room 304",
    moveInDate: "10 Mar 2025",
    status: "Active",
    image: null,
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit.k@example.com",
    unit: "Room 105",
    moveInDate: "02 Mar 2025",
    status: "Pending",
    image: null,
  },
  {
    id: 4,
    name: "Sunita Verma",
    email: "sunita.v@example.com",
    unit: "Room 408",
    moveInDate: "28 Feb 2025",
    status: "Active",
    image: null,
  },
];

export default function RecentTenants() {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Recent Tenants</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTenants.map((tenant) => (
            <div key={tenant.id} className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={tenant.image || ""} />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {tenant.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{tenant.name}</p>
                <p className="text-sm text-muted-foreground truncate">Harmony PG - {tenant.unit}</p>
              </div>
              <div className="text-sm text-right">
                <p className="whitespace-nowrap">{tenant.moveInDate}</p>
                <Badge variant={tenant.status === "Active" ? "default" : "secondary"} className="mt-1">
                  {tenant.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
