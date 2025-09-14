
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import TenantDetailsView from "@/components/tenants/TenantDetailsView";
import { useIsMobile } from "@/hooks/use-mobile";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { UserRoundPen } from "lucide-react";
import EditTenantForm from "@/components/tenants/EditTenantForm";

// Sample tenants data
const tenants = [
  { 
    id: 1, 
    name: "Rahul Sharma", 
    email: "rahul.s@example.com",
    phone: "+91 9876543210",
    property: "Green Park PG",
    unit: "Room 101",
    moveInDate: "01 Jan 2025",
    status: "Active",
    rentStatus: "Paid",
    image: "",
    age: 25,
    occupation: "Software Engineer",
    emergencyContact: "+91 9876543211",
    documents: ["Aadhar Card", "PAN Card", "Rent Agreement"],
    rentAmount: 12000,
    securityDeposit: 24000,
    lastPaymentDate: "02 Apr 2025",
    notes: "Prefers quiet environment. Works from home most days."
  },
  {
    id: 2,
    name: "Anjali Joshi",
    email: "anjali.j@example.com",
    phone: "+91 8765432109",
    property: "Vasant Vihar Apartments",
    unit: "Flat 201",
    moveInDate: "15 Feb 2025",
    status: "Active",
    rentStatus: "Paid",
    image: "",
    age: 32,
    occupation: "Product Manager",
    emergencyContact: "+91 8765432100",
    documents: ["Aadhar Card", "PAN Card", "Rent Agreement", "Employment Certificate"],
    rentAmount: 28000,
    securityDeposit: 56000,
    lastPaymentDate: "03 Apr 2025",
    notes: "Living with spouse and one child. Requires parking for one car."
  },
  {
    id: 3,
    name: "Manish Verma",
    email: "manish.v@example.com",
    phone: "+91 7654321098",
    property: "Rohini Heights",
    unit: "Flat 102",
    moveInDate: "05 Mar 2025",
    status: "Active",
    rentStatus: "Pending",
    image: "",
    age: 28,
    occupation: "Teacher",
    emergencyContact: "+91 7654321099",
    documents: ["Aadhar Card", "PAN Card", "Rent Agreement"],
    rentAmount: 18000,
    securityDeposit: 36000,
    lastPaymentDate: "01 Mar 2025",
    notes: "Teaches at a nearby school."
  },
  {
    id: 4,
    name: "Priya Singh",
    email: "priya.s@example.com",
    phone: "+91 6543210987",
    property: "Green Park PG",
    unit: "Room 205",
    moveInDate: "20 Feb 2025",
    status: "Active",
    rentStatus: "Paid",
    image: "",
    age: 23,
    occupation: "Student",
    emergencyContact: "+91 6543210988",
    documents: ["Aadhar Card", "College ID", "Rent Agreement"],
    rentAmount: 13000,
    securityDeposit: 26000,
    lastPaymentDate: "02 Apr 2025",
    notes: "Pursuing Masters in Computer Science."
  },
  {
    id: 5,
    name: "Ankit Kumar",
    email: "ankit.k@example.com",
    phone: "+91 5432109876",
    property: "Mayur Enclave",
    unit: "Room 103",
    moveInDate: "10 Jan 2025",
    status: "Active",
    rentStatus: "Paid",
    image: "",
    age: 26,
    occupation: "Graphic Designer",
    emergencyContact: "+91 5432109877",
    documents: ["Aadhar Card", "PAN Card", "Rent Agreement"],
    rentAmount: 16000,
    securityDeposit: 32000,
    lastPaymentDate: "01 Apr 2025",
    notes: "Works remotely. Has requested permission for small modifications to room setup."
  }
];

interface ViewTenantDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ViewTenantDialog({ open, onOpenChange }: ViewTenantDialogProps) {
  const [searchParams] = useSearchParams();
  const [selectedTenant, setSelectedTenant] = useState<typeof tenants[0] | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const tenantId = searchParams.get('id');
    if (tenantId) {
      const tenant = tenants.find(t => t.id === parseInt(tenantId));
      setSelectedTenant(tenant || null);
      onOpenChange(true);
    } else {
      setSelectedTenant(null);
    }
  }, [searchParams, onOpenChange]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveEdit = (updatedTenant: typeof tenants[0]) => {
    // In a real app, this would update the database
    // For now, just update the local state
    setSelectedTenant(updatedTenant);
    setIsEditing(false);
  };

  // Render drawer for mobile and dialog for desktop
  if (isMobile) {
    return (
      <Drawer open={open && selectedTenant !== null} onOpenChange={onOpenChange}>
        <DrawerContent className="max-h-[90vh] pt-4 rounded-t-[20px]">
          <div className="sheet-indicator"></div>
          <div className="px-4 py-2 overflow-y-auto">
            {selectedTenant && (
              <>
                {isEditing ? (
                  <EditTenantForm 
                    tenant={selectedTenant} 
                    onCancel={handleCancelEdit} 
                    onSave={handleSaveEdit} 
                  />
                ) : (
                  <>
                    <div className="flex justify-end mb-4">
                      <Button 
                        onClick={handleEditClick} 
                        size="sm" 
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <UserRoundPen className="h-4 w-4" />
                        Edit Profile
                      </Button>
                    </div>
                    <TenantDetailsView tenant={selectedTenant} />
                  </>
                )}
              </>
            )}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open && selectedTenant !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        {selectedTenant && (
          <>
            {isEditing ? (
              <EditTenantForm 
                tenant={selectedTenant} 
                onCancel={handleCancelEdit} 
                onSave={handleSaveEdit} 
              />
            ) : (
              <>
                <div className="flex justify-end mb-4">
                  <Button 
                    onClick={handleEditClick} 
                    size="sm" 
                    variant="outline"
                    className="flex items-center gap-1"
                  >
                    <UserRoundPen className="h-4 w-4" />
                    Edit Profile
                  </Button>
                </div>
                <TenantDetailsView tenant={selectedTenant} />
              </>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
