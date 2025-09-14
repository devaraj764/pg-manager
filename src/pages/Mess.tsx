import { useState, useEffect } from "react";
import { 
  UtensilsCrossed, 
  Plus, 
  Edit, 
  Trash2, 
  Calendar, 
  Clock,
  Users,
  UserCheck,
  UserX,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Utensils,
  Moon,
  Cookie,
  LineChart as LineChartIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter, 
  DialogClose 
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { format, addDays, subDays, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

type MealType = "breakfast" | "lunch" | "snacks" | "dinner";
type MenuDay = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";
type AttendanceStatus = "present" | "absent" | "late";

interface MenuItem {
  id: number;
  name: string;
  description?: string;
}

interface DailyMenu {
  day: MenuDay;
  breakfast: MenuItem[];
  lunch: MenuItem[];
  snacks: MenuItem[];
  dinner: MenuItem[];
}

interface MessAttendance {
  id: number;
  tenantId: number;
  tenantName: string;
  date: string;
  meal: MealType;
  status: AttendanceStatus;
  checkInTime?: string;
}

const initialMenu: DailyMenu[] = [
  {
    day: "monday",
    breakfast: [
      { id: 1, name: "Poha", description: "Flattened rice with vegetables" },
      { id: 2, name: "Boiled Eggs", description: "2 per person" },
      { id: 3, name: "Tea/Coffee", description: "Choice of beverage" }
    ],
    lunch: [
      { id: 4, name: "Dal Tadka", description: "Yellow lentil tempered with spices" },
      { id: 5, name: "Jeera Rice", description: "Cumin flavored rice" },
      { id: 6, name: "Mixed Vegetable", description: "Seasonal vegetables" },
      { id: 7, name: "Roti", description: "Whole wheat flatbread" }
    ],
    snacks: [
      { id: 8, name: "Samosa", description: "Fried pastry with savory filling" },
      { id: 9, name: "Chai", description: "Indian spiced tea" }
    ],
    dinner: [
      { id: 10, name: "Paneer Butter Masala", description: "Cottage cheese in rich tomato gravy" },
      { id: 11, name: "Pulao", description: "Fragrant rice with vegetables" },
      { id: 12, name: "Dal", description: "Lentil soup" },
      { id: 13, name: "Roti", description: "Whole wheat flatbread" },
      { id: 14, name: "Fruit Custard", description: "Sweet dessert" }
    ]
  },
  {
    day: "tuesday",
    breakfast: [
      { id: 15, name: "Aloo Paratha", description: "Potato stuffed flatbread" },
      { id: 16, name: "Curd", description: "Plain yogurt" },
      { id: 17, name: "Tea/Coffee", description: "Choice of beverage" }
    ],
    lunch: [
      { id: 18, name: "Rajma", description: "Kidney bean curry" },
      { id: 19, name: "Steamed Rice", description: "Plain rice" },
      { id: 20, name: "Bhindi Fry", description: "Okra stir fry" },
      { id: 21, name: "Roti", description: "Whole wheat flatbread" }
    ],
    snacks: [
      { id: 22, name: "Bread Pakora", description: "Bread fritters" },
      { id: 23, name: "Chai", description: "Indian spiced tea" }
    ],
    dinner: [
      { id: 24, name: "Chicken Curry", description: "Chicken in spiced gravy (veg option available)" },
      { id: 25, name: "Jeera Rice", description: "Cumin flavored rice" },
      { id: 26, name: "Dal Fry", description: "Yellow lentil" },
      { id: 27, name: "Roti", description: "Whole wheat flatbread" }
    ]
  },
  {
    day: "wednesday",
    breakfast: [
      { id: 28, name: "Upma", description: "Semolina porridge" },
      { id: 29, name: "Boiled Eggs", description: "2 per person" },
      { id: 30, name: "Tea/Coffee", description: "Choice of beverage" }
    ],
    lunch: [
      { id: 31, name: "Dal Makhani", description: "Black lentil curry" },
      { id: 32, name: "Steamed Rice", description: "Plain rice" },
      { id: 33, name: "Mix Veg Curry", description: "Mixed vegetables in gravy" },
      { id: 34, name: "Roti", description: "Whole wheat flatbread" }
    ],
    snacks: [
      { id: 35, name: "Vada Pav", description: "Potato fritter sandwich" },
      { id: 36, name: "Chai", description: "Indian spiced tea" }
    ],
    dinner: [
      { id: 37, name: "Matar Paneer", description: "Peas and cottage cheese curry" },
      { id: 38, name: "Pulao", description: "Fragrant rice with vegetables" },
      { id: 39, name: "Dal Tadka", description: "Yellow lentil tempered with spices" },
      { id: 40, name: "Roti", description: "Whole wheat flatbread" },
      { id: 41, name: "Gulab Jamun", description: "Sweet dumplings in sugar syrup (2 pieces)" }
    ]
  },
  {
    day: "thursday",
    breakfast: [
      { id: 42, name: "Idli Sambar", description: "Steamed rice cake with lentil soup" },
      { id: 43, name: "Coconut Chutney", description: "Coconut sauce" },
      { id: 44, name: "Tea/Coffee", description: "Choice of beverage" }
    ],
    lunch: [
      { id: 45, name: "Chole", description: "Chickpea curry" },
      { id: 46, name: "Steamed Rice", description: "Plain rice" },
      { id: 47, name: "Aloo Gobi", description: "Potato and cauliflower curry" },
      { id: 48, name: "Roti", description: "Whole wheat flatbread" }
    ],
    snacks: [
      { id: 49, name: "Bhel Puri", description: "Puffed rice snack" },
      { id: 50, name: "Chai", description: "Indian spiced tea" }
    ],
    dinner: [
      { id: 51, name: "Egg Curry", description: "Eggs in spicy gravy (veg option available)" },
      { id: 52, name: "Jeera Rice", description: "Cumin flavored rice" },
      { id: 53, name: "Dal Tadka", description: "Yellow lentil tempered with spices" },
      { id: 54, name: "Roti", description: "Whole wheat flatbread" }
    ]
  },
  {
    day: "friday",
    breakfast: [
      { id: 55, name: "Bread & Butter", description: "With jam" },
      { id: 56, name: "Omelette", description: "2 egg omelette (veg option available)" },
      { id: 57, name: "Tea/Coffee", description: "Choice of beverage" }
    ],
    lunch: [
      { id: 58, name: "Kadhi Pakora", description: "Yogurt based curry with fritters" },
      { id: 59, name: "Steamed Rice", description: "Plain rice" },
      { id: 60, name: "Aloo Matar", description: "Potato and peas curry" },
      { id: 61, name: "Roti", description: "Whole wheat flatbread" }
    ],
    snacks: [
      { id: 62, name: "Pasta", description: "Indian style pasta" },
      { id: 63, name: "Chai", description: "Indian spiced tea" }
    ],
    dinner: [
      { id: 64, name: "Malai Kofta", description: "Fried vegetable dumplings in rich gravy" },
      { id: 65, name: "Pulao", description: "Fragrant rice with vegetables" },
      { id: 66, name: "Dal Fry", description: "Yellow lentil" },
      { id: 67, name: "Roti", description: "Whole wheat flatbread" },
      { id: 68, name: "Kheer", description: "Rice pudding" }
    ]
  },
  {
    day: "saturday",
    breakfast: [
      { id: 69, name: "Puri Bhaji", description: "Fried bread with potato curry" },
      { id: 70, name: "Boiled Eggs", description: "2 per person" },
      { id: 71, name: "Tea/Coffee", description: "Choice of beverage" }
    ],
    lunch: [
      { id: 72, name: "Sambar", description: "Lentil vegetable stew" },
      { id: 73, name: "Steamed Rice", description: "Plain rice" },
      { id: 74, name: "Bhindi Masala", description: "Spiced okra" },
      { id: 75, name: "Roti", description: "Whole wheat flatbread" }
    ],
    snacks: [
      { id: 76, name: "Pakora", description: "Assorted vegetable fritters" },
      { id: 77, name: "Chai", description: "Indian spiced tea" }
    ],
    dinner: [
      { id: 78, name: "Biryani", description: "Fragrant rice dish (veg/non-veg options)" },
      { id: 79, name: "Raita", description: "Yogurt side dish" },
      { id: 80, name: "Salan", description: "Biryani gravy" },
      { id: 81, name: "Roti", description: "Whole wheat flatbread" }
    ]
  },
  {
    day: "sunday",
    breakfast: [
      { id: 82, name: "Chhole Bhature", description: "Chickpea curry with fried bread" },
      { id: 83, name: "Pickle", description: "Assorted pickles" },
      { id: 84, name: "Tea/Coffee", description: "Choice of beverage" }
    ],
    lunch: [
      { id: 85, name: "Special Thali", description: "Chef's special menu - varies each week" },
      { id: 86, name: "Steamed Rice", description: "Plain rice" },
      { id: 87, name: "Papad & Pickle", description: "Accompaniments" }
    ],
    snacks: [
      { id: 88, name: "Chaat", description: "Savory street food style snack" },
      { id: 89, name: "Cold Coffee/Lemonade", description: "Choice of beverage" }
    ],
    dinner: [
      { id: 90, name: "Paneer Tikka Masala", description: "Grilled cottage cheese in rich gravy" },
      { id: 91, name: "Pulao", description: "Fragrant rice with vegetables" },
      { id: 92, name: "Dal Makhani", description: "Black lentil curry" },
      { id: 93, name: "Naan", description: "Leavened flatbread" },
      { id: 94, name: "Ice Cream", description: "Choice of flavors" }
    ]
  }
];

function generateSampleAttendanceData(): MessAttendance[] {
  const attendance: MessAttendance[] = [];
  const tenants = [
    { id: 1, name: "Rahul Sharma" },
    { id: 2, name: "Priya Singh" },
    { id: 3, name: "Amit Kumar" },
    { id: 4, name: "Anjali Joshi" },
    { id: 5, name: "Vikrant Singh" }
  ];
  
  for (let i = 6; i >= 0; i--) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
    const meals: MealType[] = ["breakfast", "lunch", "snacks", "dinner"];
    
    tenants.forEach(tenant => {
      meals.forEach(meal => {
        const random = Math.random();
        let status: AttendanceStatus;
        if (random > 0.85) {
          status = "absent";
        } else if (random > 0.7) {
          status = "late";
        } else {
          status = "present";
        }
        
        let checkInTime;
        if (status !== "absent") {
          let hour;
          switch (meal) {
            case "breakfast": hour = Math.floor(Math.random() * 2) + 7; break;
            case "lunch": hour = Math.floor(Math.random() * 2) + 12; break;
            case "snacks": hour = Math.floor(Math.random() * 2) + 16; break;
            case "dinner": hour = Math.floor(Math.random() * 2) + 19; break;
          }
          const minute = Math.floor(Math.random() * 60);
          checkInTime = `${hour}:${minute < 10 ? '0' + minute : minute}`;
        }
        
        attendance.push({
          id: attendance.length + 1,
          tenantId: tenant.id,
          tenantName: tenant.name,
          date,
          meal,
          status,
          checkInTime
        });
      });
    });
  }
  
  return attendance;
}

export default function Mess() {
  const [selectedTab, setSelectedTab] = useState("menu");
  const [isAddMenuItemDialogOpen, setIsAddMenuItemDialogOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<MenuDay>("monday");
  const [selectedMeal, setSelectedMeal] = useState<MealType>("breakfast");
  const [newItemName, setNewItemName] = useState("");
  const [newItemDescription, setNewItemDescription] = useState("");
  const [menu, setMenu] = useState<DailyMenu[]>(initialMenu);
  const [attendanceData, setAttendanceData] = useState<MessAttendance[]>(generateSampleAttendanceData());
  const [selectedDateForAttendance, setSelectedDateForAttendance] = useState(new Date());
  const [filterMeal, setFilterMeal] = useState<MealType | "all">("all");
  const { toast } = useToast();

  const currentWeekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const currentWeekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
  const daysInWeek = eachDayOfInterval({
    start: currentWeekStart,
    end: currentWeekEnd
  });

  const handlePreviousWeek = () => {
    setCurrentDate(subDays(currentDate, 7));
  };

  const handleNextWeek = () => {
    setCurrentDate(addDays(currentDate, 7));
  };

  const getDayOfWeekFromDate = (date: Date): MenuDay => {
    const day = format(date, 'EEEE').toLowerCase();
    return day as MenuDay;
  };

  const handleAddMenuItem = () => {
    if (!newItemName.trim()) {
      toast({
        title: "Error",
        description: "Item name is required",
        variant: "destructive",
      });
      return;
    }

    const newItem: MenuItem = {
      id: Math.max(...menu.flatMap(day => [
        ...day.breakfast.map(item => item.id),
        ...day.lunch.map(item => item.id),
        ...day.snacks.map(item => item.id),
        ...day.dinner.map(item => item.id)
      ])) + 1,
      name: newItemName,
      description: newItemDescription || undefined
    };

    const updatedMenu = menu.map(day => {
      if (day.day === selectedDay) {
        return {
          ...day,
          [selectedMeal]: [...day[selectedMeal], newItem]
        };
      }
      return day;
    });

    setMenu(updatedMenu);
    setNewItemName("");
    setNewItemDescription("");
    setIsAddMenuItemDialogOpen(false);

    toast({
      title: "Success",
      description: `${newItem.name} added to ${selectedMeal} menu for ${selectedDay}.`,
      variant: "default",
    });
  };

  const handleDeleteMenuItem = (day: MenuDay, meal: MealType, itemId: number) => {
    const updatedMenu = menu.map(dayMenu => {
      if (dayMenu.day === day) {
        return {
          ...dayMenu,
          [meal]: dayMenu[meal].filter(item => item.id !== itemId)
        };
      }
      return dayMenu;
    });

    setMenu(updatedMenu);

    toast({
      title: "Item Removed",
      description: "Menu item has been removed.",
      variant: "default",
    });
  };

  const filteredAttendance = attendanceData.filter(record => {
    const dateMatches = record.date === format(selectedDateForAttendance, 'yyyy-MM-dd');
    const mealMatches = filterMeal === "all" || record.meal === filterMeal;
    return dateMatches && mealMatches;
  });

  const attendanceTrendData = (() => {
    const days = [...Array(7)].map((_, index) => {
      const date = format(subDays(new Date(), 6 - index), 'MMM dd');
      const dateStr = format(subDays(new Date(), 6 - index), 'yyyy-MM-dd');
      
      const records = attendanceData.filter(record => record.date === dateStr);
      const present = records.filter(record => record.status === "present").length;
      const late = records.filter(record => record.status === "late").length;
      const absent = records.filter(record => record.status === "absent").length;
      
      const total = present + late + absent;
      const presentPercentage = total ? Math.round((present / total) * 100) : 0;
      const latePercentage = total ? Math.round((late / total) * 100) : 0;
      const absentPercentage = total ? Math.round((absent / total) * 100) : 0;
      
      return {
        date,
        present: presentPercentage,
        late: latePercentage,
        absent: absentPercentage
      };
    });
    
    return days;
  })();

  const mealPopularityData = (() => {
    const mealTypes: MealType[] = ["breakfast", "lunch", "snacks", "dinner"];
    return mealTypes.map(mealType => {
      const records = attendanceData.filter(record => record.meal === mealType);
      const present = records.filter(record => record.status === "present").length;
      const late = records.filter(record => record.status === "late").length;
      const total = records.length;
      const attendance = total ? Math.round(((present + late) / total) * 100) : 0;
      
      return {
        meal: mealType.charAt(0).toUpperCase() + mealType.slice(1),
        attendance
      };
    });
  })();

  const getMealIcon = (meal: MealType, className = "h-5 w-5") => {
    switch (meal) {
      case "breakfast": return <Coffee className={className} />;
      case "lunch": return <Utensils className={className} />;
      case "snacks": return <Cookie className={className} />;
      case "dinner": return <Moon className={className} />;
    }
  };

  const getTodaysMenu = () => {
    const today = getDayOfWeekFromDate(new Date());
    return menu.find(day => day.day === today) || menu[0];
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mess Management</h1>
          <p className="text-muted-foreground">
            Manage menus and track attendance for the mess.
          </p>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="w-full md:w-auto">
          <TabsTrigger value="menu">Weekly Menu</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="menu" className="space-y-4">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Weekly Meal Plan</h2>
              <div className="flex items-center gap-2">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-1"
                  onClick={() => {
                    setSelectedDay(getDayOfWeekFromDate(new Date()));
                    setSelectedMeal("breakfast");
                    setIsAddMenuItemDialogOpen(true);
                  }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Menu Item</span>
                </Button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 md:h-[calc(100vh-14rem)] overflow-hidden">
              <Card className="w-full md:w-56 shrink-0">
                <CardHeader className="p-3">
                  <CardTitle className="text-sm font-medium">Days</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="space-y-1 p-3 pt-0">
                    {menu.map((day) => (
                      <Button
                        key={day.day}
                        variant={selectedDay === day.day ? "default" : "ghost"}
                        className="w-full justify-start font-normal"
                        onClick={() => setSelectedDay(day.day)}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        {day.day.charAt(0).toUpperCase() + day.day.slice(1)}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="flex-1 overflow-auto">
                <CardHeader className="p-4 pb-0">
                  <CardTitle>
                    {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)} Menu
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 grid gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coffee className="h-5 w-5" />
                        <h3 className="font-medium text-lg">Breakfast</h3>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedMeal("breakfast");
                          setIsAddMenuItemDialogOpen(true);
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid gap-3">
                      {menu
                        .find(day => day.day === selectedDay)
                        ?.breakfast.map((item) => (
                          <Card key={item.id} className="bg-card shadow-none border">
                            <CardContent className="p-3 flex justify-between items-center">
                              <div>
                                <p className="font-medium">{item.name}</p>
                                {item.description && (
                                  <p className="text-sm text-muted-foreground">{item.description}</p>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8"
                                  onClick={() => handleDeleteMenuItem(selectedDay, "breakfast", item.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      {menu.find(day => day.day === selectedDay)?.breakfast.length === 0 && (
                        <p className="text-center py-2 text-muted-foreground text-sm">No breakfast items added</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Utensils className="h-5 w-5" />
                        <h3 className="font-medium text-lg">Lunch</h3>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedMeal("lunch");
                          setIsAddMenuItemDialogOpen(true);
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid gap-3">
                      {menu
                        .find(day => day.day === selectedDay)
                        ?.lunch.map((item) => (
                          <Card key={item.id} className="bg-card shadow-none border">
                            <CardContent className="p-3 flex justify-between items-center">
                              <div>
                                <p className="font-medium">{item.name}</p>
                                {item.description && (
                                  <p className="text-sm text-muted-foreground">{item.description}</p>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8"
                                  onClick={() => handleDeleteMenuItem(selectedDay, "lunch", item.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      {menu.find(day => day.day === selectedDay)?.lunch.length === 0 && (
                        <p className="text-center py-2 text-muted-foreground text-sm">No lunch items added</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cookie className="h-5 w-5" />
                        <h3 className="font-medium text-lg">Snacks</h3>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedMeal("snacks");
                          setIsAddMenuItemDialogOpen(true);
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid gap-3">
                      {menu
                        .find(day => day.day === selectedDay)
                        ?.snacks.map((item) => (
                          <Card key={item.id} className="bg-card shadow-none border">
                            <CardContent className="p-3 flex justify-between items-center">
                              <div>
                                <p className="font-medium">{item.name}</p>
                                {item.description && (
                                  <p className="text-sm text-muted-foreground">{item.description}</p>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8"
                                  onClick={() => handleDeleteMenuItem(selectedDay, "snacks", item.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      {menu.find(day => day.day === selectedDay)?.snacks.length === 0 && (
                        <p className="text-center py-2 text-muted-foreground text-sm">No snacks items added</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Moon className="h-5 w-5" />
                        <h3 className="font-medium text-lg">Dinner</h3>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedMeal("dinner");
                          setIsAddMenuItemDialogOpen(true);
                        }}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid gap-3">
                      {menu
                        .find(day => day.day === selectedDay)
                        ?.dinner.map((item) => (
                          <Card key={item.id} className="bg-card shadow-none border">
                            <CardContent className="p-3 flex justify-between items-center">
                              <div>
                                <p className="font-medium">{item.name}</p>
                                {item.description && (
                                  <p className="text-sm text-muted-foreground">{item.description}</p>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8"
                                  onClick={() => handleDeleteMenuItem(selectedDay, "dinner", item.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      {menu.find(day => day.day === selectedDay)?.dinner.length === 0 && (
                        <p className="text-center py-2 text-muted-foreground text-sm">No dinner items added</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-4">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              <h2 className="text-xl font-semibold">Mess Attendance</h2>
              
              <div className="flex flex-wrap gap-2 items-center w-full md:w-auto">
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => setSelectedDateForAttendance(subDays(selectedDateForAttendance, 1))}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="min-w-32"
                    onClick={() => setSelectedDateForAttendance(new Date())}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    {format(selectedDateForAttendance, 'dd MMM yyyy')}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={() => setSelectedDateForAttendance(addDays(selectedDateForAttendance, 1))}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                
                <Select 
                  value={filterMeal} 
                  onValueChange={(value) => setFilterMeal(value as MealType | "all")}
                >
                  <SelectTrigger className="w-full md:w-[150px]">
                    <SelectValue placeholder="Filter by meal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Meals</SelectItem>
                    <SelectItem value="breakfast">Breakfast</SelectItem>
                    <SelectItem value="lunch">Lunch</SelectItem>
                    <SelectItem value="snacks">Snacks</SelectItem>
                    <SelectItem value="dinner">Dinner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-4">
              {["breakfast", "lunch", "snacks", "dinner"].map((meal) => {
                const mealRecords = attendanceData.filter(
                  (record) => 
                    record.date === format(selectedDateForAttendance, 'yyyy-MM-dd') && 
                    record.meal === meal
                );
                const presentCount = mealRecords.filter(r => r.status === "present").length;
                const lateCount = mealRecords.filter(r => r.status === "late").length;
                const absentCount = mealRecords.filter(r => r.status === "absent").length;
                const totalCount = mealRecords.length;
                
                return (
                  <Card key={meal} className={filterMeal === "all" || filterMeal === meal ? "" : "opacity-60"}>
                    <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
                      <CardTitle className="text-base flex items-center gap-1">
                        {getMealIcon(meal as MealType)}
                        {meal.charAt(0).toUpperCase() + meal.slice(1)}
                      </CardTitle>
                      <div className="text-sm text-muted-foreground">{
                        totalCount ? `${Math.round(((presentCount + lateCount) / totalCount) * 100)}%` : "0%"
                      } Attendance</div>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        <div className="flex flex-col items-center">
                          <div className="text-xl font-semibold text-green-500">{presentCount}</div>
                          <div className="text-xs text-muted-foreground">Present</div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="text-xl font-semibold text-amber-500">{lateCount}</div>
                          <div className="text-xs text-muted-foreground">Late</div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="text-xl font-semibold text-red-500">{absentCount}</div>
                          <div className="text-xs text-muted-foreground">Absent</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
            
            <Card>
              <CardHeader className="p-4 pb-2">
                <CardTitle>Detailed Attendance</CardTitle>
                <CardDescription>
                  {format(selectedDateForAttendance, 'dd MMMM yyyy')}
                  {filterMeal !== "all" && ` - ${filterMeal.charAt(0).toUpperCase() + filterMeal.slice(1)}`}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {filteredAttendance.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-2">Tenant</th>
                          <th className="text-left py-3 px-2">Meal</th>
                          <th className="text-left py-3 px-2">Status</th>
                          <th className="text-left py-3 px-2">Check-in Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAttendance.map((record) => (
                          <tr key={record.id} className="border-b">
                            <td className="py-2 px-2">{record.tenantName}</td>
                            <td className="py-2 px-2 flex items-center gap-2">
                              {getMealIcon(record.meal, "h-4 w-4")}
                              <span>{record.meal.charAt(0).toUpperCase() + record.meal.slice(1)}</span>
                            </td>
                            <td className="py-2 px-2">
                              <Badge 
                                variant="outline"
                                className={
                                  record.status === "present" ? "bg-green-500/10 text-green-600 border-green-200" :
                                  record.status === "late" ? "bg-amber-500/10 text-amber-600 border-amber-200" :
                                  "bg-red-500/10 text-red-600 border-red-200"
                                }
                              >
                                {record.status === "present" ? <UserCheck className="h-3 w-3 mr-1" /> : 
                                 record.status === "late" ? <Clock className="h-3 w-3 mr-1" /> : 
                                 <UserX className="h-3 w-3 mr-1" />}
                                {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                              </Badge>
                            </td>
                            <td className="py-2 px-2">
                              {record.checkInTime || "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="py-8 text-center text-muted-foreground">
                    <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No attendance records found for this date/meal</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Weekly Attendance Trend</CardTitle>
                <CardDescription>Percentage of students present for meals over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={attendanceTrendData}
                      margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis unit="%" />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="present" 
                        name="Present" 
                        stroke="#10b981" 
                        strokeWidth={2} 
                        dot={{ r: 4 }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="late" 
                        name="Late" 
                        stroke="#f59e0b" 
                        strokeWidth={2} 
                        dot={{ r: 4 }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="absent" 
                        name="Absent" 
                        stroke="#ef4444" 
                        strokeWidth={2} 
                        dot={{ r: 4 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Meal Popularity</CardTitle>
                <CardDescription>Attendance percentage by meal type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={mealPopularityData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="meal" />
                      <YAxis unit="%" />
                      <Tooltip />
                      <Bar dataKey="attendance" name="Attendance" fill="#8884d8" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Today's Menu Highlights</CardTitle>
                <CardDescription>{format(new Date(), 'EEEE, dd MMMM yyyy')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Coffee className="h-4 w-4" />
                    <h3 className="font-medium">Breakfast</h3>
                  </div>
                  <ul className="list-disc list-inside pl-2 space-y-1">
                    {getTodaysMenu().breakfast.map(item => (
                      <li key={item.id} className="text-sm">{item.name}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Utensils className="h-4 w-4" />
                    <h3 className="font-medium">Lunch</h3>
                  </div>
                  <ul className="list-disc list-inside pl-2 space-y-1">
                    {getTodaysMenu().lunch.map(item => (
                      <li key={item.id} className="text-sm">{item.name}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Moon className="h-4 w-4" />
                    <h3 className="font-medium">Dinner</h3>
                  </div>
                  <ul className="list-disc list-inside pl-2 space-y-1">
                    {getTodaysMenu().dinner.map(item => (
                      <li key={item.id} className="text-sm">{item.name}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      
      <Dialog open={isAddMenuItemDialogOpen} onOpenChange={setIsAddMenuItemDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add Menu Item</DialogTitle>
            <DialogDescription>
              Add a new item to the {selectedDay} {selectedMeal} menu.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="day">Day</Label>
                <Select value={selectedDay} onValueChange={(value) => setSelectedDay(value as MenuDay)}>
                  <SelectTrigger id="day">
                    <SelectValue placeholder="Select day" />
                  </SelectTrigger>
                  <SelectContent>
                    {menu.map((day) => (
                      <SelectItem key={day.day} value={day.day}>
                        {day.day.charAt(0).toUpperCase() + day.day.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label htmlFor="meal">Meal</Label>
                <Select value={selectedMeal} onValueChange={(value) => setSelectedMeal(value as MealType)}>
                  <SelectTrigger id="meal">
                    <SelectValue placeholder="Select meal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="breakfast">Breakfast</SelectItem>
                    <SelectItem value="lunch">Lunch</SelectItem>
                    <SelectItem value="snacks">Snacks</SelectItem>
                    <SelectItem value="dinner">Dinner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label htmlFor="item-name">Item Name</Label>
                <Input
                  id="item-name"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="e.g. Masala Dosa"
                />
              </div>
              <div className="col-span-2">
                <Label htmlFor="item-description">Description (Optional)</Label>
                <Textarea
                  id="item-description"
                  value={newItemDescription}
                  onChange={(e) => setNewItemDescription(e.target.value)}
                  placeholder="e.g. Served with coconut chutney and sambar"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleAddMenuItem}>Add Item</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
