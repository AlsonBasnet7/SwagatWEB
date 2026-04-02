import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { MoreHorizontal, Search, Eye } from "lucide-react";
import { toast } from "sonner";
import type { Entry } from "../App";
import { EntryDetailsDialog } from "./EntryDetailsDialog";

interface EntriesListProps {
  entries: Entry[];
  onUpdateStatus: (id: string, status: Entry["status"]) => void;
  onDeleteEntry: (id: string) => void;
}

export function EntriesList({ entries, onUpdateStatus, onDeleteEntry }: EntriesListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<Entry | null>(null);

  const filteredEntries = entries.filter(
    (entry) =>
      entry.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: Entry["status"]) => {
    switch (status) {
      case "approved":
        return "bg-green-500 hover:bg-green-600";
      case "pending":
        return "bg-yellow-500 hover:bg-yellow-600";
      case "rejected":
        return "bg-red-500 hover:bg-red-600";
    }
  };

  const handleStatusChange = (id: string, status: Entry["status"]) => {
    onUpdateStatus(id, status);
    toast.success(`Student status updated to ${status}`);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}'s entry?`)) {
      onDeleteEntry(id);
      toast.success("Entry deleted successfully");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by name, email, college, or course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>No students found</p>
          {searchTerm && (
            <p className="text-sm mt-2">Try adjusting your search criteria</p>
          )}
        </div>
      ) : (
        <div className="rounded-lg border overflow-hidden bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Student Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>College</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Year</TableHead>
                <TableHead>Registration Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEntries.map((entry) => (
                <TableRow key={entry.id} className="hover:bg-gray-50">
                  <TableCell>{entry.studentName}</TableCell>
                  <TableCell className="text-gray-600">{entry.email}</TableCell>
                  <TableCell className="text-gray-600">{entry.collegeName}</TableCell>
                  <TableCell className="text-gray-600">{entry.course}</TableCell>
                  <TableCell className="text-gray-600">{entry.year}</TableCell>
                  <TableCell className="text-gray-600">
                    {new Date(entry.registrationDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(entry.status)}>
                      {entry.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => setSelectedEntry(entry)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleStatusChange(entry.id, "approved")}
                        >
                          Mark as Approved
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleStatusChange(entry.id, "pending")}
                        >
                          Mark as Pending
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleStatusChange(entry.id, "rejected")}
                        >
                          Mark as Rejected
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() =>
                            handleDelete(entry.id, entry.studentName)
                          }
                          className="text-red-600"
                        >
                          Delete Entry
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <EntryDetailsDialog
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />
    </div>
  );
}
