
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Menu, UserRoundPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import TenantDetailsView from "@/components/tenants/TenantDetailsView";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import EditTenantForm from "@/components/tenants/EditTenantForm";

type MessPlan = "one-meal" | "two-meal" | "three-meal" | "none";

type TenantProps = {
  id: number;
  name: string;
  email: string;
  phone: string;
  property: string;
  unit: string;
  moveInDate: string;
  status: string;
  rentStatus: string;
  image: string;
  age: number;
  occupation: string;
  emergencyContact: string;
  documents: string[];
  rentAmount: number;
  securityDeposit: number;
  lastPaymentDate: string;
  notes: string;
  messDetails?: {
    plan: MessPlan;
    cardId?: string;
    validity?: string;
    lastAccess?: string;
    mealHistory?: Array<{date: string, meal: string, attended: boolean}>;
  };
};

// Sample data for tenants - in a real app, this would come from an API or database
const initialTenants: TenantProps[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.s@example.com",
    phone: "+91 98765 43210",
    property: "Harmony PG",
    unit: "Room 101",
    moveInDate: "15 Jan 2025",
    status: "Active",
    rentStatus: "Paid",
    image: "",
    age: 28,
    occupation: "Software Engineer",
    emergencyContact: "+91 87654 32109",
    documents: ["Aadhar Card", "Rental Agreement"],
    rentAmount: 12000,
    securityDeposit: 24000,
    lastPaymentDate: "01 Jan 2025",
    notes: "Prefers quiet environment. Works from home most days.",
    messDetails: {
      plan: "three-meal",
      cardId: "MESS-1-4267",
      validity: "15 May 2025",
      lastAccess: "04 Apr 2025, 8:30 AM",
      mealHistory: [
        {date: "03 Apr 2025", meal: "Dinner", attended: true},
        {date: "03 Apr 2025", meal: "Lunch", attended: true},
        {date: "03 Apr 2025", meal: "Breakfast", attended: true},
        {date: "02 Apr 2025", meal: "Dinner", attended: true},
        {date: "02 Apr 2025", meal: "Lunch", attended: true}
      ]
    }
  },
  {
    id: 2,
    name: "Priya Patel",
    email: "priya.p@example.com",
    phone: "+91 87654 32109",
    property: "Harmony PG",
    unit: "Flat 201",
    moveInDate: "10 Feb 2025",
    status: "Active",
    rentStatus: "Paid",
    image: "",
    age: 32,
    occupation: "Marketing Manager",
    emergencyContact: "+91 76543 21098",
    documents: ["Aadhar Card", "Rental Agreement", "Employment Letter"],
    rentAmount: 28000,
    securityDeposit: 56000,
    lastPaymentDate: "05 Feb 2025",
    notes: "Has a small dog (approved pet).",
    messDetails: {
      plan: "one-meal",
      cardId: "MESS-2-8901",
      validity: "10 Jun 2025",
      lastAccess: "03 Apr 2025, 7:45 PM",
      mealHistory: [
        {date: "03 Apr 2025", meal: "Dinner", attended: true},
        {date: "02 Apr 2025", meal: "Dinner", attended: true},
        {date: "01 Apr 2025", meal: "Dinner", attended: true}
      ]
    }
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit.k@example.com",
    phone: "+91 76543 21098",
    property: "Harmony PG",
    unit: "Room 302",
    moveInDate: "02 Mar 2025",
    status: "Active",
    rentStatus: "Pending",
    image: "",
    age: 24,
    occupation: "Graduate Student",
    emergencyContact: "+91 65432 10987",
    documents: ["Aadhar Card", "Rental Agreement", "University ID"],
    rentAmount: 15000,
    securityDeposit: 30000,
    lastPaymentDate: "28 Feb 2025",
    notes: "Scholarship student at Delhi University.",
    messDetails: {
      plan: "two-meal",
      cardId: "MESS-3-5623",
      validity: "02 Jul 2025",
      lastAccess: "03 Apr 2025, 12:30 PM",
      mealHistory: [
        {date: "03 Apr 2025", meal: "Lunch", attended: true},
        {date: "02 Apr 2025", meal: "Dinner", attended: true},
        {date: "02 Apr 2025", meal: "Lunch", attended: true}
      ]
    }
  },
  {
    id: 4,
    name: "Sunita Verma",
    email: "sunita.v@example.com",
    phone: "+91 65432 10987",
    property: "Harmony PG",
    unit: "Flat 102",
    moveInDate: "28 Dec 2024",
    status: "Active",
    rentStatus: "Paid",
    image: "",
    age: 45,
    occupation: "Doctor",
    emergencyContact: "+91 54321 09876",
    documents: ["Aadhar Card", "Rental Agreement", "Medical License"],
    rentAmount: 35000,
    securityDeposit: 70000,
    lastPaymentDate: "26 Dec 2024",
    notes: "Works night shifts at City Hospital."
  },
  {
    id: 5,
    name: "Vikrant Singh",
    email: "vikrant.s@example.com",
    phone: "+91 54321 09876",
    property: "Harmony PG",
    unit: "Room 205",
    moveInDate: "05 Mar 2025",
    status: "Pending",
    rentStatus: "Not Due",
    image: "",
    age: 26,
    occupation: "Financial Analyst",
    emergencyContact: "+91 43210 98765",
    documents: ["Aadhar Card", "Rental Agreement Pending"],
    rentAmount: 18000,
    securityDeposit: 36000,
    lastPaymentDate: "",
    notes: "Moving from Bangalore. First time renting in Delhi."
  }
];

export default function TenantDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tenant, setTenant] = useState<TenantProps | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();
  const isMobile = useIsMobile();
  
  useEffect(() => {
    if (!id) {
      toast({
        variant: "destructive",
        title: "Tenant not found",
        description: "The requested tenant could not be found.",
      });
      navigate("/tenants");
      return;
    }
    
    const foundTenant = initialTenants.find(t => t.id === parseInt(id));
    
    if (foundTenant) {
      setTenant(foundTenant);
    } else {
      toast({
        variant: "destructive",
        title: "Tenant not found",
        description: "The requested tenant could not be found.",
      });
      navigate("/tenants");
    }
  }, [id, navigate, toast]);
  
  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveEdit = (updatedTenant: TenantProps) => {
    // In a real app, this would update the database
    // For now, just update the local state
    setTenant(updatedTenant);
    setIsEditing(false);
    toast({
      title: "Profile updated",
      description: "Tenant profile has been updated successfully.",
    });
  };
  
  // Mobile optimized layout
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Mobile header */}
        <div className="sticky top-0 z-10 bg-background border-b px-4 py-3 flex items-center">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate("/tenants")}
            className="mr-2 h-8 w-8 rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">{tenant?.name || 'Tenant'}</h1>
            <p className="text-xs text-muted-foreground">
              {tenant?.unit || 'Loading details...'}
            </p>
          </div>
          {tenant && !isEditing && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleEditClick}
              className="flex items-center gap-1"
            >
              <UserRoundPen className="h-4 w-4" />
              Edit
            </Button>
          )}
        </div>
        
        {/* Content */}
        <div className="flex-1 animate-fade-in">
          {tenant ? (
            isEditing ? (
              <div className="p-4">
                <EditTenantForm 
                  tenant={tenant} 
                  onCancel={handleCancelEdit} 
                  onSave={handleSaveEdit}
                />
              </div>
            ) : (
              <TenantDetailsView tenant={tenant} />
            )
          ) : (
            <div className="flex items-center justify-center h-64">
              <p className="text-muted-foreground">Loading tenant details...</p>
            </div>
          )}
        </div>
      </div>
    );
  }
  
  // Desktop layout
  return (
    <div className="container mx-auto px-4 py-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate("/tenants")}
            className="h-9 w-9 rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Tenant Details</h1>
            <p className="text-muted-foreground">
              View and manage tenant information
            </p>
          </div>
        </div>
        
        {tenant && !isEditing && (
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              onClick={handleEditClick}
              className="flex items-center gap-1"
            >
              <UserRoundPen className="h-4 w-4" />
              Edit Profile
            </Button>
            <Button variant="outline" onClick={() => navigate(`/tenants?id=${tenant.id}`)}>
              Close
            </Button>
          </div>
        )}
        
        {isEditing && (
          <Button variant="outline" onClick={handleCancelEdit}>
            Cancel
          </Button>
        )}
      </div>
      
      <div className="bg-card rounded-xl shadow overflow-hidden border">
        {tenant ? (
          isEditing ? (
            <div className="p-6">
              <EditTenantForm 
                tenant={tenant} 
                onCancel={handleCancelEdit} 
                onSave={handleSaveEdit}
              />
            </div>
          ) : (
            <TenantDetailsView tenant={tenant} />
          )
        ) : (
          <div className="flex items-center justify-center h-64">
            <p className="text-lg text-muted-foreground">Loading tenant details...</p>
          </div>
        )}
      </div>
    </div>
  );
}
