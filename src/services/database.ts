import { supabase, handleSupabaseError } from '@/lib/supabase';
import { Database } from '@/types/database';

// Type helpers
type Tables = Database['public']['Tables'];
type Tenant = Tables['tenants']['Row'];
type Unit = Tables['units']['Row'];
type Property = Tables['properties']['Row'];
type MaintenanceRequest = Tables['maintenance_requests']['Row'];
type PaymentRecord = Tables['payment_records']['Row'];
type TenantFee = Tables['tenant_fees']['Row'];

// Tenants Service
export const tenantsService = {
  // Get all tenants
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('tenants')
        .select(`
          *,
          units (
            id,
            number,
            properties (
              id,
              name
            )
          ),
          beds (
            id,
            number
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Get tenant by ID
  async getById(id: number) {
    try {
      const { data, error } = await supabase
        .from('tenants')
        .select(`
          *,
          units (
            id,
            number,
            properties (
              id,
              name
            )
          ),
          beds (
            id,
            number
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Create new tenant
  async create(tenant: Tables['tenants']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('tenants')
        .insert(tenant)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Update tenant
  async update(id: number, tenant: Tables['tenants']['Update']) {
    try {
      const { data, error } = await supabase
        .from('tenants')
        .update(tenant)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Delete tenant
  async delete(id: number) {
    try {
      const { error } = await supabase
        .from('tenants')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      handleSupabaseError(error);
    }
  }
};

// Units Service
export const unitsService = {
  // Get all units
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('units')
        .select(`
          *,
          properties (
            id,
            name
          ),
          floors (
            id,
            name
          ),
          beds (
            id,
            number,
            is_occupied,
            tenants (
              id,
              name
            )
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Get unit by ID
  async getById(id: number) {
    try {
      const { data, error } = await supabase
        .from('units')
        .select(`
          *,
          properties (
            id,
            name
          ),
          floors (
            id,
            name
          ),
          beds (
            id,
            number,
            is_occupied,
            tenants (
              id,
              name,
              email,
              phone
            )
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Create new unit
  async create(unit: Tables['units']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('units')
        .insert(unit)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Update unit
  async update(id: number, unit: Tables['units']['Update']) {
    try {
      const { data, error } = await supabase
        .from('units')
        .update(unit)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Delete unit
  async delete(id: number) {
    try {
      const { error } = await supabase
        .from('units')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      handleSupabaseError(error);
    }
  }
};

// Properties Service
export const propertiesService = {
  // Get all properties
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('properties')
        .select(`
          *,
          floors (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Create new property
  async create(property: Tables['properties']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('properties')
        .insert(property)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  }
};

// Maintenance Requests Service
export const maintenanceService = {
  // Get all maintenance requests
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('maintenance_requests')
        .select(`
          *,
          units (
            id,
            number,
            properties (
              id,
              name
            )
          ),
          tenants (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Create new maintenance request
  async create(request: Tables['maintenance_requests']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('maintenance_requests')
        .insert(request)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Update maintenance request
  async update(id: number, request: Tables['maintenance_requests']['Update']) {
    try {
      const { data, error } = await supabase
        .from('maintenance_requests')
        .update(request)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  }
};

// Payments Service
export const paymentsService = {
  // Get all payment records
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('payment_records')
        .select(`
          *,
          tenants (
            id,
            name,
            units (
              id,
              number
            )
          )
        `)
        .order('date', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Get payments for a specific tenant
  async getByTenantId(tenantId: number) {
    try {
      const { data, error } = await supabase
        .from('payment_records')
        .select('*')
        .eq('tenant_id', tenantId)
        .order('date', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Create new payment record
  async create(payment: Tables['payment_records']['Insert']) {
    try {
      const { data, error } = await supabase
        .from('payment_records')
        .insert(payment)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  }
};

// Tenant Fees Service
export const tenantFeesService = {
  // Get all tenant fees
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('tenant_fees')
        .select(`
          *,
          tenants (
            id,
            name,
            units (
              id,
              number
            )
          )
        `)
        .order('due_date', { ascending: true });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Get fees for a specific tenant
  async getByTenantId(tenantId: number) {
    try {
      const { data, error } = await supabase
        .from('tenant_fees')
        .select('*')
        .eq('tenant_id', tenantId)
        .order('due_date', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  // Update tenant fee
  async update(id: number, fee: Tables['tenant_fees']['Update']) {
    try {
      const { data, error } = await supabase
        .from('tenant_fees')
        .update(fee)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  }
};

// Dashboard Analytics
export const analyticsService = {
  // Get dashboard stats
  async getDashboardStats() {
    try {
      // Get total tenants count
      const { count: totalTenants } = await supabase
        .from('tenants')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active');

      // Get total units count
      const { count: totalUnits } = await supabase
        .from('units')
        .select('*', { count: 'exact', head: true });

      // Get occupied units count
      const { count: occupiedUnits } = await supabase
        .from('units')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'Occupied');

      // Get pending maintenance requests
      const { count: pendingMaintenance } = await supabase
        .from('maintenance_requests')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'open');

      // Calculate occupancy rate
      const occupancyRate = totalUnits ? Math.round((occupiedUnits! / totalUnits) * 100) : 0;

      // Get current month revenue (you might need to adjust based on your payment structure)
      const currentDate = new Date();
      const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
      
      const { data: monthlyPayments } = await supabase
        .from('payment_records')
        .select('amount')
        .gte('date', firstDayOfMonth.toISOString().split('T')[0]);

      const monthlyRevenue = monthlyPayments?.reduce((sum, payment) => sum + payment.amount, 0) || 0;

      return {
        totalTenants: totalTenants || 0,
        occupancyRate,
        monthlyRevenue,
        pendingMaintenance: pendingMaintenance || 0,
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      return {
        totalTenants: 0,
        occupancyRate: 0,
        monthlyRevenue: 0,
        pendingMaintenance: 0,
      };
    }
  }
};