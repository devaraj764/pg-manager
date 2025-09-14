
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useForm } from "react-hook-form";
import { Unit, RentFrequency } from "@/types/units";

// Now we only have one property with multiple units
const availableUnits = [
  "Room 101", "Room 102", "Room 103", "Room 201", "Room 202", 
  "Room 203", "Room 301", "Room 302", "Room 303", "Room 401", "Room 402"
];

// Updated sample room data for rent calculation including rent frequency
const roomData: Partial<Unit>[] = [
  { number: "Room 101", perHeadRent: 12000, rent: 12000, sharingType: "Single", rentFrequency: "Monthly" },
  { number: "Room 102", perHeadRent: 12500, rent: 12500, sharingType: "Single", rentFrequency: "Monthly" },
  { number: "Room 103", perHeadRent: 8000, rent: 16000, sharingType: "Double", rentFrequency: "Monthly" },
  { number: "Room 201", perHeadRent: 9000, rent: 18000, sharingType: "Double", rentFrequency: "Monthly" },
  { number: "Room 202", perHeadRent: 9000, rent: 18000, sharingType: "Double", rentFrequency: "Monthly" },
  { number: "Room 203", perHeadRent: 12000, rent: 12000, sharingType: "Single", rentFrequency: "Monthly" },
  { number: "Room 301", perHeadRent: 7000, rent: 21000, sharingType: "Triple", rentFrequency: "Monthly" },
  { number: "Room 302", perHeadRent: 9000, rent: 18000, sharingType: "Double", rentFrequency: "Monthly" },
  { number: "Room 303", perHeadRent: 15000, rent: 15000, sharingType: "Single", rentFrequency: "Monthly" },
  { number: "Room 401", perHeadRent: 7000, rent: 14000, sharingType: "Double", rentFrequency: "Monthly" },
  { number: "Room 402", perHeadRent: 7000, rent: 14000, sharingType: "Double", rentFrequency: "Monthly" },
];

type MessPlan = "one-meal" | "two-meal" | "three-meal" | "none";

export default function AddTenantForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [showMessOptions, setShowMessOptions] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState<string>("");
  const [roomRent, setRoomRent] = useState<number | null>(null);
  const [roomInfo, setRoomInfo] = useState<Partial<Unit> | null>(null);

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      unit: "",
      moveInDate: "",
      age: "",
      occupation: "",
      emergencyContact: "",
      rentAmount: "",
      securityDeposit: "",
      notes: "",
      includeMess: "no",
      messPlan: "none" as MessPlan
    },
  });

  // Format rent display based on frequency
  const formatRentWithFrequency = (rent: number, frequency: RentFrequency = "Monthly", customDays?: number) => {
    switch (frequency) {
      case "Monthly": return `₹${rent.toLocaleString()}/month`;
      case "Weekly": return `₹${rent.toLocaleString()}/week`;
      case "Daily": return `₹${rent.toLocaleString()}/day`;
      case "Custom": return customDays 
        ? `₹${rent.toLocaleString()}/${customDays} days` 
        : `₹${rent.toLocaleString()}/custom`;
      default: return `₹${rent.toLocaleString()}`;
    }
  };

  // Update rent when unit is selected
  useEffect(() => {
    const selectedRoomData = roomData.find(room => room.number === selectedUnit);
    if (selectedRoomData) {
      setRoomInfo(selectedRoomData);
      const rentValue = selectedRoomData.perHeadRent || (selectedRoomData.rent || 0);
      setRoomRent(rentValue);
      form.setValue("rentAmount", rentValue.toString());
      form.setValue("securityDeposit", (rentValue * 2).toString());
    } else {
      setRoomInfo(null);
      setRoomRent(null);
    }
  }, [selectedUnit, form]);

  const handleFormSubmit = form.handleSubmit((data) => {
    const formattedData = {
      ...data,
      property: "Harmony PG", // Set the default property
      age: parseInt(data.age),
      rentAmount: parseInt(data.rentAmount),
      securityDeposit: parseInt(data.securityDeposit),
      status: "Pending",
      rentStatus: "Not Due",
      documents: ["Rental Agreement Pending"],
      lastPaymentDate: "",
      image: "",
      sharingType: roomInfo?.sharingType || "Single",
      rentFrequency: roomInfo?.rentFrequency || "Monthly",
      customFrequencyDays: roomInfo?.customFrequencyDays,
    };

    // Create messDetails only if mess is included and a plan is selected
    if (data.includeMess === "yes" && data.messPlan !== "none") {
      const messData = {
        ...formattedData,
        messDetails: {
          plan: data.messPlan as MessPlan,
          cardId: `MESS-${Math.floor(Math.random() * 10000)}`,
          validity: getValidityDate(),
          mealHistory: []
        }
      };
      onSubmit(messData);
    } else {
      onSubmit(formattedData);
    }
  });

  const getValidityDate = () => {
    const today = new Date();
    const nextMonth = new Date(today.setMonth(today.getMonth() + 1));
    return nextMonth.toLocaleDateString('en-IN');
  };

  return (
    <Form {...form}>
      <form onSubmit={handleFormSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Personal Information</h3>
            
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} required />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="johndoe@example.com" type="email" {...field} required />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+91 98765 43210" {...field} required />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age</FormLabel>
                    <FormControl>
                      <Input placeholder="25" type="number" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="occupation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Occupation</FormLabel>
                    <FormControl>
                      <Input placeholder="Software Engineer" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="emergencyContact"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Emergency Contact</FormLabel>
                  <FormControl>
                    <Input placeholder="+91 98765 43210" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Accommodation Details</h3>
            
            <div className="mb-2">
              <p className="text-muted-foreground text-sm mb-1">Property</p>
              <p className="font-medium">Harmony PG</p>
            </div>
            
            <FormField
              control={form.control}
              name="unit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unit</FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      setSelectedUnit(value);
                    }}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a unit" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {availableUnits.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                          {roomData.find(room => room.number === unit)?.sharingType && (
                            <span className="ml-2 text-muted-foreground">
                              {roomData.find(room => room.number === unit)?.customSharingType || 
                               `(${roomData.find(room => room.number === unit)?.sharingType} Sharing)`}
                            </span>
                          )}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            
            {roomInfo && (
              <div className="p-3 rounded-md bg-muted">
                <h4 className="text-sm font-medium mb-1">Room Information</h4>
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span>
                      {roomInfo.customSharingType || (roomInfo.sharingType ? `${roomInfo.sharingType} Sharing` : "Standard")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rent per person:</span>
                    <span>
                      {formatRentWithFrequency(
                        roomInfo.perHeadRent || roomInfo.rent || 0, 
                        roomInfo.rentFrequency,
                        roomInfo.customFrequencyDays
                      )}
                    </span>
                  </div>
                  {roomInfo.rentFrequency && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Billing cycle:</span>
                      <span>
                        {roomInfo.rentFrequency === "Custom" && roomInfo.customFrequencyDays 
                          ? `Every ${roomInfo.customFrequencyDays} days` 
                          : roomInfo.rentFrequency}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <FormField
              control={form.control}
              name="moveInDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Move-in Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} required />
                  </FormControl>
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="rentAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rent Amount (₹)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="15000" 
                        type="number" 
                        {...field} 
                        required 
                      />
                    </FormControl>
                    {roomRent && roomInfo?.rentFrequency && (
                      <p className="text-xs text-muted-foreground">
                        Suggested: {formatRentWithFrequency(
                          roomRent, 
                          roomInfo.rentFrequency, 
                          roomInfo.customFrequencyDays
                        )}
                      </p>
                    )}
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="securityDeposit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Security Deposit (₹)</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="30000" 
                        type="number" 
                        {...field} 
                        required 
                      />
                    </FormControl>
                    {roomRent && (
                      <p className="text-xs text-muted-foreground">
                        Suggested: ₹{(roomRent * 2).toLocaleString()}
                      </p>
                    )}
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="includeMess"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Include Mess Service</FormLabel>
                  <FormControl>
                    <RadioGroup 
                      onValueChange={(value) => {
                        field.onChange(value);
                        if (value === "no") {
                          form.setValue("messPlan", "none");
                        }
                      }}
                      defaultValue={field.value}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="yes-mess" />
                        <Label htmlFor="yes-mess">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="no-mess" />
                        <Label htmlFor="no-mess">No</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />
            
            {form.watch("includeMess") === "yes" && (
              <FormField
                control={form.control}
                name="messPlan"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Select Meal Plan</FormLabel>
                    <FormControl>
                      <RadioGroup 
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-1 gap-2"
                      >
                        <div className="flex items-center space-x-2 border p-2 rounded-md hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="one-meal" id="one-meal" />
                          <Label htmlFor="one-meal" className="flex flex-col">
                            <span className="font-medium">One Meal per day (Dinner)</span>
                          </Label>
                        </div>
                        
                        <div className="flex items-center space-x-2 border p-2 rounded-md hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="two-meal" id="two-meal" />
                          <Label htmlFor="two-meal" className="flex flex-col">
                            <span className="font-medium">Two Meals per day (Lunch & Dinner)</span>
                          </Label>
                        </div>
                        
                        <div className="flex items-center space-x-2 border p-2 rounded-md hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value="three-meal" id="three-meal" />
                          <Label htmlFor="three-meal" className="flex flex-col">
                            <span className="font-medium">Three Meals per day (All meals)</span>
                          </Label>
                        </div>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />
            )}
            
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Notes</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Any additional information about the tenant..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button type="submit">Add Tenant</Button>
        </div>
      </form>
    </Form>
  );
}
