
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";

interface TenantFeeFiltersProps {
  filters: {
    floor: string;
    status: string;
    room: string;
    searchQuery: string;
  };
  onFilterChange: (filters: any) => void;
}

export function TenantFeeFilters({ filters, onFilterChange }: TenantFeeFiltersProps) {
  const handleChange = (key: string, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    onFilterChange({
      floor: "all",
      status: "all",
      room: "all",
      searchQuery: ""
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== "" && value !== "all");

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="searchQuery">Search</Label>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="searchQuery"
                placeholder="Search by name or room..."
                className="pl-9"
                value={filters.searchQuery}
                onChange={(e) => handleChange("searchQuery", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="floor">Floor</Label>
            <Select
              value={filters.floor}
              onValueChange={(value) => handleChange("floor", value)}
            >
              <SelectTrigger id="floor">
                <SelectValue placeholder="All Floors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Floors</SelectItem>
                <SelectItem value="1">Floor 1</SelectItem>
                <SelectItem value="2">Floor 2</SelectItem>
                <SelectItem value="3">Floor 3</SelectItem>
                <SelectItem value="4">Floor 4</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Payment Status</Label>
            <Select
              value={filters.status}
              onValueChange={(value) => handleChange("status", value)}
            >
              <SelectTrigger id="status">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Partially Paid">Partially Paid</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="room">Room</Label>
            <Select
              value={filters.room}
              onValueChange={(value) => handleChange("room", value)}
            >
              <SelectTrigger id="room">
                <SelectValue placeholder="All Rooms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Rooms</SelectItem>
                <SelectItem value="101">Room 101</SelectItem>
                <SelectItem value="201">Room 201</SelectItem>
                <SelectItem value="205">Room 205</SelectItem>
                <SelectItem value="103">Room 103</SelectItem>
                <SelectItem value="303">Room 303</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex justify-end mt-4">
            <Button variant="outline" size="sm" onClick={resetFilters} className="gap-1">
              <X className="h-4 w-4" />
              Reset Filters
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
