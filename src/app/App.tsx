import { useState } from "react";
import { RegistrationForm } from "./components/RegistrationForm";
import { EntriesList } from "./components/EntriesList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Card } from "./components/ui/card";
import { Toaster } from "./components/ui/sonner";
import { UserPlus, List, Sparkles } from "lucide-react";

export interface Entry {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  address: string;
  collegeName: string;
  course: string;
  year: string;
  registrationDate: string;
  status: "pending" | "approved" | "rejected";
  qrCodes: {
    admission: string;
    identity: string;
    facility: string;
  };
}

export default function App() {
  const [entries, setEntries] = useState<Entry[]>([
    {
      id: "1",
      studentName: "Priya Sharma",
      email: "priya.sharma@college.edu",
      phone: "+91 98765 43210",
      address: "123 MG Road, Bangalore, Karnataka, 560001",
      collegeName: "St. Xavier's College",
      course: "Computer Science",
      year: "3rd Year",
      registrationDate: "2026-03-28",
      status: "approved",
      qrCodes: {
        admission: "ADM2026001",
        identity: "ID2026001",
        facility: "FAC2026001",
      },
    },
    {
      id: "2",
      studentName: "Rahul Kumar",
      email: "rahul.kumar@college.edu",
      phone: "+91 87654 32109",
      address: "456 Park Street, Mumbai, Maharashtra, 400001",
      collegeName: "Miranda House",
      course: "Business Administration",
      year: "2nd Year",
      registrationDate: "2026-03-30",
      status: "pending",
      qrCodes: {
        admission: "ADM2026002",
        identity: "ID2026002",
        facility: "FAC2026002",
      },
    },
    {
      id: "3",
      studentName: "Ananya Patel",
      email: "ananya.p@college.edu",
      phone: "+91 76543 21098",
      address: "789 Anna Salai, Chennai, Tamil Nadu, 600002",
      collegeName: "Loyola College",
      course: "Mechanical Engineering",
      year: "4th Year",
      registrationDate: "2026-04-01",
      status: "approved",
      qrCodes: {
        admission: "ADM2026003",
        identity: "ID2026003",
        facility: "FAC2026003",
      },
    },
  ]);

  const handleAddEntry = (entry: Omit<Entry, "id" | "registrationDate" | "status" | "qrCodes">) => {
    const newId = Date.now().toString();
    const newEntry: Entry = {
      ...entry,
      id: newId,
      registrationDate: new Date().toISOString().split("T")[0],
      status: "pending",
      qrCodes: {
        admission: `ADM${newId}`,
        identity: `ID${newId}`,
        facility: `FAC${newId}`,
      },
    };
    setEntries([newEntry, ...entries]);
  };

  const handleUpdateStatus = (id: string, status: Entry["status"]) => {
    setEntries(entries.map((entry) => (entry.id === id ? { ...entry, status } : entry)));
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8">
      <Toaster />
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sparkles className="w-10 h-10 text-purple-600" />
            <h1 className="text-5xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Swagat
            </h1>
            <Sparkles className="w-10 h-10 text-blue-600" />
          </div>
          <p className="text-lg text-gray-700">
            College Student Registration & Entry Management System
          </p>
        </div>

        <Card className="shadow-2xl border-0 overflow-hidden bg-white/80 backdrop-blur">
          <Tabs defaultValue="register" className="w-full">
            <TabsList className="w-full grid grid-cols-2 h-auto bg-gradient-to-r from-blue-50 to-purple-50">
              <TabsTrigger
                value="register"
                className="flex items-center gap-2 py-4 data-[state=active]:bg-white data-[state=active]:shadow-md"
              >
                <UserPlus className="w-5 h-5" />
                <span>Register Student</span>
              </TabsTrigger>
              <TabsTrigger
                value="entries"
                className="flex items-center gap-2 py-4 data-[state=active]:bg-white data-[state=active]:shadow-md"
              >
                <List className="w-5 h-5" />
                <span>View Students ({entries.length})</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="register" className="p-6 md:p-8">
              <RegistrationForm onSubmit={handleAddEntry} />
            </TabsContent>

            <TabsContent value="entries" className="p-6 md:p-8">
              <EntriesList
                entries={entries}
                onUpdateStatus={handleUpdateStatus}
                onDeleteEntry={handleDeleteEntry}
              />
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}