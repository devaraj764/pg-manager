
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { QrCode, SquarePlus, Calendar, Clock, Utensils, CheckCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type MessPlan = "one-meal" | "two-meal" | "three-meal" | "none";

type MessDetailsProps = {
  plan: MessPlan;
  cardId?: string;
  validity?: string;
  lastAccess?: string;
  mealHistory?: Array<{date: string, meal: string, attended: boolean}>;
};

type TenantProps = {
  id: number;
  name: string;
  email: string;
  phone: string;
  property: string;
  unit: string;
  moveInDate: string;
  status: string;
  image: string;
  messDetails?: MessDetailsProps;
  [key: string]: any; // for other tenant properties
};

export function MessManagement({ tenant }: { tenant: TenantProps }) {
  const { toast } = useToast();
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isChangingMealPlan, setIsChangingMealPlan] = useState(false);
  const [messDetails, setMessDetails] = useState<MessDetailsProps>(
    tenant.messDetails || {
      plan: "none",
      cardId: "",
      validity: "",
      mealHistory: []
    }
  );

  const form = useForm({
    defaultValues: {
      plan: messDetails.plan || "none",
    },
  });

  const handleUpdateMessPlan = form.handleSubmit((data) => {
    setMessDetails({
      ...messDetails,
      plan: data.plan as MessPlan,
      validity: getValidityDate(),
      cardId: messDetails.cardId || generateCardId(tenant.id)
    });

    toast({
      title: "Mess Plan Updated",
      description: `Updated to ${getPlanLabel(data.plan as MessPlan)}`
    });
    
    setIsChangingMealPlan(false);
  });

  const handleRecordAttendance = (meal: string) => {
    const today = new Date().toLocaleDateString('en-IN');
    const newHistory = [...(messDetails.mealHistory || [])];
    
    // Check if already attended today
    const todaysEntry = newHistory.find(entry => entry.date === today && entry.meal === meal);
    
    if (todaysEntry) {
      toast({
        title: "Already Recorded",
        description: `Attendance for ${meal} already recorded today`,
        variant: "destructive"
      });
      return;
    }
    
    // Add new attendance record
    newHistory.push({
      date: today,
      meal: meal,
      attended: true
    });
    
    setMessDetails({
      ...messDetails,
      lastAccess: new Date().toLocaleString('en-IN'),
      mealHistory: newHistory
    });
    
    toast({
      title: "Attendance Recorded",
      description: `${tenant.name} checked in for ${meal} on ${today}`
    });
  };

  const getPlanLabel = (plan: MessPlan): string => {
    switch(plan) {
      case "one-meal": return "One Meal Per Day";
      case "two-meal": return "Two Meals Per Day";
      case "three-meal": return "Three Meals Per Day";
      default: return "No Meal Plan";
    }
  };
  
  const getValidityDate = () => {
    const today = new Date();
    const nextMonth = new Date(today.setMonth(today.getMonth() + 1));
    return nextMonth.toLocaleDateString('en-IN');
  };
  
  const generateCardId = (tenantId: number) => {
    return `MESS-${tenantId}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
  };

  const showCardModal = () => {
    setIsCardModalOpen(true);
    setTimeout(() => setIsCardModalOpen(false), 5000); // Auto close after 5 seconds
  };

  const getEligibleMeals = () => {
    const plan = messDetails.plan;
    if (plan === "none") return [];
    if (plan === "one-meal") return ["Dinner"];
    if (plan === "two-meal") return ["Lunch", "Dinner"];
    return ["Breakfast", "Lunch", "Dinner"];
  };

  const toggleChangeMealPlan = () => {
    setIsChangingMealPlan(!isChangingMealPlan);
    form.reset({ plan: messDetails.plan });
  };

  return (
    <div className="space-y-6">
      {messDetails.plan === "none" && !isChangingMealPlan ? (
        <Card>
          <CardHeader>
            <CardTitle>Mess Plan</CardTitle>
            <CardDescription>
              This tenant doesn't have a mess plan yet. Set up a meal plan to provide mess access.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={handleUpdateMessPlan} className="space-y-4">
                <FormField
                  control={form.control}
                  name="plan"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Select Meal Plan</FormLabel>
                      <FormControl>
                        <RadioGroup 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                          className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="one-meal" id="one-meal" />
                            <Label htmlFor="one-meal" className="flex flex-col">
                              <span className="font-semibold">One Meal per day</span>
                              <span className="text-muted-foreground text-sm">Dinner only</span>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="two-meal" id="two-meal" />
                            <Label htmlFor="two-meal" className="flex flex-col">
                              <span className="font-semibold">Two Meals per day</span>
                              <span className="text-muted-foreground text-sm">Lunch and Dinner</span>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="three-meal" id="three-meal" />
                            <Label htmlFor="three-meal" className="flex flex-col">
                              <span className="font-semibold">Three Meals per day</span>
                              <span className="text-muted-foreground text-sm">Breakfast, Lunch and Dinner</span>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="none" id="none" />
                            <Label htmlFor="none" className="flex flex-col">
                              <span className="font-semibold">No meal plan</span>
                              <span className="text-muted-foreground text-sm">No mess access</span>
                            </Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                    </FormItem>
                  )}
                />
                <div className="flex justify-end">
                  <Button type="submit">Activate Mess Plan</Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      ) : isChangingMealPlan ? (
        <Card>
          <CardHeader>
            <CardTitle>Change Meal Plan</CardTitle>
            <CardDescription>
              Update the current mess plan for this tenant
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={handleUpdateMessPlan} className="space-y-4">
                <FormField
                  control={form.control}
                  name="plan"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Select New Meal Plan</FormLabel>
                      <FormControl>
                        <RadioGroup 
                          onValueChange={field.onChange} 
                          value={field.value}
                          className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="one-meal" id="one-meal-change" />
                            <Label htmlFor="one-meal-change" className="flex flex-col">
                              <span className="font-semibold">One Meal per day</span>
                              <span className="text-muted-foreground text-sm">Dinner only</span>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="two-meal" id="two-meal-change" />
                            <Label htmlFor="two-meal-change" className="flex flex-col">
                              <span className="font-semibold">Two Meals per day</span>
                              <span className="text-muted-foreground text-sm">Lunch and Dinner</span>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="three-meal" id="three-meal-change" />
                            <Label htmlFor="three-meal-change" className="flex flex-col">
                              <span className="font-semibold">Three Meals per day</span>
                              <span className="text-muted-foreground text-sm">Breakfast, Lunch and Dinner</span>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-2 border p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                            <RadioGroupItem value="none" id="none-change" />
                            <Label htmlFor="none-change" className="flex flex-col">
                              <span className="font-semibold">No meal plan</span>
                              <span className="text-muted-foreground text-sm">No mess access</span>
                            </Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={toggleChangeMealPlan}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Update Meal Plan
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Mess Card</CardTitle>
                  <CardDescription>
                    Current mess plan and card details
                  </CardDescription>
                </div>
                <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                  {getPlanLabel(messDetails.plan)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-4 bg-muted/30 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <QrCode className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Card ID</p>
                      <p className="font-medium">{messDetails.cardId || "Not generated"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Valid Until</p>
                      <p className="font-medium">{messDetails.validity || "Not set"}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Last Access</p>
                      <p className="font-medium">{messDetails.lastAccess || "Never accessed"}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center border rounded-lg p-4 space-y-3">
                  <Button variant="outline" className="w-full" onClick={showCardModal}>
                    <QrCode className="h-5 w-5 mr-2" />
                    Show QR Card
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="w-full">
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Record Attendance
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {getEligibleMeals().map((meal) => (
                        <DropdownMenuItem key={meal} onClick={() => handleRecordAttendance(meal)}>
                          <Utensils className="h-4 w-4 mr-2" />
                          {meal}
                        </DropdownMenuItem>
                      ))}
                      {getEligibleMeals().length === 0 && (
                        <DropdownMenuItem disabled>No meals available</DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Button variant="outline" className="w-full" onClick={toggleChangeMealPlan}>
                    <SquarePlus className="h-5 w-5 mr-2" />
                    Change Meal Plan
                  </Button>
                </div>
              </div>

              {isCardModalOpen && (
                <div className="mt-6 border rounded-lg p-4 bg-muted/10 flex flex-col items-center justify-center space-y-3">
                  <div className="bg-white p-5 rounded-md">
                    <QrCode className="h-32 w-32" />
                  </div>
                  <p className="font-bold">{messDetails.cardId}</p>
                  <p className="text-sm text-muted-foreground">Valid until {messDetails.validity}</p>
                  <p className="text-sm text-muted-foreground">
                    Scan this code at the mess entrance to record attendance
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance History</CardTitle>
              <CardDescription>
                Recent mess attendance records
              </CardDescription>
            </CardHeader>
            <CardContent>
              {messDetails.mealHistory && messDetails.mealHistory.length > 0 ? (
                <div className="space-y-3">
                  {messDetails.mealHistory.slice(-10).reverse().map((entry, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 border rounded-md bg-muted/10">
                      <div className="flex items-center gap-3">
                        <div className="bg-green-100 p-2 rounded-full">
                          <Utensils className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{entry.meal}</p>
                          <p className="text-xs text-muted-foreground">{entry.date}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                        Attended
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No attendance records available
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-center border-t pt-4">
              <Button variant="outline" size="sm">
                View All Records
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}
