-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'super-secret-jwt-token-with-at-least-32-characters-long';

-- Create enum types
CREATE TYPE user_role AS ENUM ('admin', 'manager', 'staff', 'viewer', 'tenant');
CREATE TYPE unit_status AS ENUM ('Vacant', 'Occupied', 'Under Maintenance');
CREATE TYPE rent_frequency AS ENUM ('Monthly', 'Weekly', 'Daily', 'Custom');
CREATE TYPE sharing_type AS ENUM ('Single', 'Double', 'Triple', 'Quad', 'Other');
CREATE TYPE tenant_status AS ENUM ('active', 'inactive', 'terminated');
CREATE TYPE access_status AS ENUM ('active', 'deactivated', 'pending');
CREATE TYPE payment_status AS ENUM ('Paid', 'Pending', 'Partially Paid', 'Overdue');
CREATE TYPE payment_method AS ENUM ('cash', 'upi', 'bank_transfer', 'other');
CREATE TYPE maintenance_status AS ENUM ('open', 'in_progress', 'completed', 'cancelled');
CREATE TYPE priority_level AS ENUM ('low', 'medium', 'high', 'urgent');

-- Create profiles table (extends Supabase auth.users)
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role user_role DEFAULT 'viewer',
    avatar_url TEXT,
    permissions TEXT[] DEFAULT ARRAY[]::TEXT[],
    access_status access_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create properties table
CREATE TABLE public.properties (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    description TEXT,
    total_rooms INTEGER NOT NULL DEFAULT 0,
    total_floors INTEGER NOT NULL DEFAULT 1,
    owner_id UUID REFERENCES public.profiles(id) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create floors table
CREATE TABLE public.floors (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    property_id INTEGER REFERENCES public.properties(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create units/rooms table
CREATE TABLE public.units (
    id SERIAL PRIMARY KEY,
    number TEXT NOT NULL,
    property_id INTEGER REFERENCES public.properties(id) ON DELETE CASCADE,
    floor_id INTEGER REFERENCES public.floors(id) ON DELETE CASCADE,
    type TEXT NOT NULL,
    rent DECIMAL(10,2) NOT NULL,
    per_head_rent DECIMAL(10,2),
    rent_frequency rent_frequency DEFAULT 'Monthly',
    custom_frequency_days INTEGER,
    status unit_status DEFAULT 'Vacant',
    amenities TEXT[] DEFAULT ARRAY[]::TEXT[],
    area TEXT NOT NULL,
    description TEXT NOT NULL,
    security_deposit DECIMAL(10,2) NOT NULL,
    last_maintenance_date DATE DEFAULT CURRENT_DATE,
    total_beds INTEGER NOT NULL DEFAULT 1,
    occupied_beds INTEGER DEFAULT 0,
    sharing_type sharing_type DEFAULT 'Single',
    custom_sharing_type TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(property_id, number)
);

-- Create beds table
CREATE TABLE public.beds (
    id SERIAL PRIMARY KEY,
    number TEXT NOT NULL,
    unit_id INTEGER REFERENCES public.units(id) ON DELETE CASCADE,
    is_occupied BOOLEAN DEFAULT FALSE,
    tenant_id INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(unit_id, number)
);

-- Create tenants table
CREATE TABLE public.tenants (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT NOT NULL,
    emergency_contact TEXT NOT NULL,
    address TEXT NOT NULL,
    id_proof_type TEXT NOT NULL,
    id_proof_number TEXT NOT NULL,
    occupation TEXT NOT NULL,
    company TEXT,
    monthly_income DECIMAL(10,2) NOT NULL,
    bed_id INTEGER REFERENCES public.beds(id),
    unit_id INTEGER REFERENCES public.units(id),
    move_in_date DATE NOT NULL,
    move_out_date DATE,
    security_deposit DECIMAL(10,2) NOT NULL,
    monthly_rent DECIMAL(10,2) NOT NULL,
    status tenant_status DEFAULT 'active',
    access_status access_status DEFAULT 'active',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add foreign key constraint for beds.tenant_id
ALTER TABLE public.beds ADD CONSTRAINT beds_tenant_id_fkey 
    FOREIGN KEY (tenant_id) REFERENCES public.tenants(id) ON DELETE SET NULL;

-- Create tenant_fees table
CREATE TABLE public.tenant_fees (
    id SERIAL PRIMARY KEY,
    tenant_id INTEGER REFERENCES public.tenants(id) ON DELETE CASCADE,
    rent_amount DECIMAL(10,2) NOT NULL,
    pending_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    paid_amount DECIMAL(10,2) DEFAULT 0,
    due_date DATE NOT NULL,
    status payment_status DEFAULT 'Pending',
    last_payment_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create payment_records table
CREATE TABLE public.payment_records (
    id SERIAL PRIMARY KEY,
    tenant_id INTEGER REFERENCES public.tenants(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    date DATE NOT NULL,
    method payment_method NOT NULL,
    reference TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create maintenance_requests table
CREATE TABLE public.maintenance_requests (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    priority priority_level DEFAULT 'medium',
    status maintenance_status DEFAULT 'open',
    unit_id INTEGER REFERENCES public.units(id),
    tenant_id INTEGER REFERENCES public.tenants(id),
    assigned_to UUID REFERENCES public.profiles(id),
    estimated_cost DECIMAL(10,2),
    actual_cost DECIMAL(10,2),
    scheduled_date DATE,
    completed_date DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create suppliers table
CREATE TABLE public.suppliers (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    contact_person TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    address TEXT NOT NULL,
    category TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create inventory_items table
CREATE TABLE public.inventory_items (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0,
    unit TEXT NOT NULL,
    cost_per_unit DECIMAL(10,2) NOT NULL,
    total_value DECIMAL(10,2) GENERATED ALWAYS AS (quantity * cost_per_unit) STORED,
    supplier_id INTEGER REFERENCES public.suppliers(id),
    location TEXT NOT NULL,
    minimum_stock_level INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create mess_menus table
CREATE TABLE public.mess_menus (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
    items TEXT[] NOT NULL,
    cost_per_person DECIMAL(8,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(date, meal_type)
);

-- Create outing_leaves table
CREATE TABLE public.outing_leaves (
    id SERIAL PRIMARY KEY,
    tenant_id INTEGER REFERENCES public.tenants(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('outing', 'leave')),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    approved_by UUID REFERENCES public.profiles(id),
    approved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CHECK (end_date >= start_date)
);

-- Create messages table
CREATE TABLE public.messages (
    id SERIAL PRIMARY KEY,
    sender_id UUID REFERENCES public.profiles(id) NOT NULL,
    recipient_id UUID REFERENCES public.profiles(id),
    recipient_type TEXT DEFAULT 'individual' CHECK (recipient_type IN ('individual', 'broadcast', 'group')),
    subject TEXT,
    content TEXT NOT NULL,
    message_type TEXT DEFAULT 'message' CHECK (message_type IN ('message', 'notification', 'announcement')),
    priority priority_level DEFAULT 'medium',
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived')),
    read_at TIMESTAMP WITH TIME ZONE,
    parent_message_id INTEGER REFERENCES public.messages(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create support_tickets table
CREATE TABLE public.support_tickets (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    priority priority_level DEFAULT 'medium',
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
    tenant_id INTEGER REFERENCES public.tenants(id),
    assigned_to UUID REFERENCES public.profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_profiles_email ON public.profiles(email);
CREATE INDEX idx_units_property_id ON public.units(property_id);
CREATE INDEX idx_units_floor_id ON public.units(floor_id);
CREATE INDEX idx_beds_unit_id ON public.beds(unit_id);
CREATE INDEX idx_tenants_unit_id ON public.tenants(unit_id);
CREATE INDEX idx_tenant_fees_tenant_id ON public.tenant_fees(tenant_id);
CREATE INDEX idx_payment_records_tenant_id ON public.payment_records(tenant_id);
CREATE INDEX idx_maintenance_requests_unit_id ON public.maintenance_requests(unit_id);
CREATE INDEX idx_maintenance_requests_status ON public.maintenance_requests(status);
CREATE INDEX idx_messages_recipient_id ON public.messages(recipient_id);
CREATE INDEX idx_messages_sender_id ON public.messages(sender_id);

-- Create functions for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON public.properties FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_floors_updated_at BEFORE UPDATE ON public.floors FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_units_updated_at BEFORE UPDATE ON public.units FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_beds_updated_at BEFORE UPDATE ON public.beds FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tenants_updated_at BEFORE UPDATE ON public.tenants FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tenant_fees_updated_at BEFORE UPDATE ON public.tenant_fees FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_payment_records_updated_at BEFORE UPDATE ON public.payment_records FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_maintenance_requests_updated_at BEFORE UPDATE ON public.maintenance_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON public.suppliers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_inventory_items_updated_at BEFORE UPDATE ON public.inventory_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_mess_menus_updated_at BEFORE UPDATE ON public.mess_menus FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_outing_leaves_updated_at BEFORE UPDATE ON public.outing_leaves FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_messages_updated_at BEFORE UPDATE ON public.messages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_support_tickets_updated_at BEFORE UPDATE ON public.support_tickets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.floors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.beds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mess_menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outing_leaves ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Profiles: Users can view and update their own profile, admins can view all
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Properties: Property owners and managers can access their properties
CREATE POLICY "Property access" ON public.properties FOR ALL USING (
    owner_id = auth.uid() OR 
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role IN ('admin', 'manager'))
);

-- Default policies for other tables (can be customized based on business needs)
-- For now, allowing access for authenticated users - refine as needed
CREATE POLICY "Authenticated users access" ON public.floors FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.units FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.beds FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.tenants FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.tenant_fees FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.payment_records FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.maintenance_requests FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.suppliers FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.inventory_items FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.mess_menus FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.outing_leaves FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.messages FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users access" ON public.support_tickets FOR ALL USING (auth.role() = 'authenticated');

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
    INSERT INTO public.profiles (id, name, email)
    VALUES (new.id, new.raw_user_meta_data->>'name', new.email);
    RETURN new;
END;
$$ language plpgsql security definer;

-- Trigger to automatically create profile for new users
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert sample data (optional - for testing)
-- Note: You'll need to create users through Supabase Auth first, then update these with real UUIDs

-- Sample profiles (replace with actual UUIDs after user creation)
-- INSERT INTO public.profiles (id, name, email, role, permissions) VALUES
-- ('sample-uuid-1', 'Admin User', 'admin@example.com', 'admin', ARRAY['manage_all', 'view_all', 'edit_all', 'delete_all']),
-- ('sample-uuid-2', 'Manager', 'manager@example.com', 'manager', ARRAY['manage_tenants', 'manage_rooms', 'view_finances', 'manage_maintenance']);

COMMIT;