import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState, useEffect } from "react";

export default function App() {
  const [entries, setEntries] = useState([]);
  const [active, setActive] = useState("dashboard");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("entries");
    if (stored) setEntries(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("entries", JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry) => {
    setEntries([
      { ...entry, id: Date.now(), time: new Date().toLocaleString() },
      ...entries,
    ]);
  };

  const updateEntry = (updated) => {
    const confirmUpdate = window.confirm("Are you sure you want to update this entry?");
    if (!confirmUpdate) return;

    setEntries(entries.map((e) => (e.id === updated.id ? updated : e)));
    setEditing(null);
  };

  const deleteEntry = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this entry?");
    if (!confirmDelete) return;

    setEntries(entries.filter((e) => e.id !== id));
  };

  return (
    <div className="min-h-screen bg-muted/40 flex">
      <aside className="w-64 border-r bg-background p-4 hidden md:flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold mb-6">Swagat</h2>
          <nav className="space-y-1 text-sm">
            {["dashboard", "entries", "qr"].map((key) => (
              <div
                key={key}
                onClick={() => setActive(key)}
                className={`p-2 rounded-md cursor-pointer ${
                  active === key ? "bg-muted font-medium" : "hover:bg-muted"
                }`}
              >
                {key}
              </div>
            ))}
          </nav>
        </div>
        <div className="text-xs text-muted-foreground">Admin Panel</div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b bg-background flex items-center justify-between px-6">
          <h1 className="text-base font-semibold capitalize">{active}</h1>
          <div className="flex items-center gap-3">
            <Input placeholder="Search..." className="h-8 w-40" />
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-sm">
              A
            </div>
          </div>
        </header>

        <main className="p-6 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Total Visitors</p>
              <h2 className="text-xl font-semibold">{entries.length}</h2>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Today</p>
              <h2 className="text-xl font-semibold">
                {entries.filter(
                  (e) =>
                    new Date(e.time).toDateString() ===
                    new Date().toDateString()
                ).length}
              </h2>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-4">
              <h3 className="font-medium mb-4">
                {editing ? "Edit Entry" : "New Entry"}
              </h3>
              <RegistrationForm
                onAdd={addEntry}
                onUpdate={updateEntry}
                editing={editing}
              />
            </Card>

            <Card className="p-4 flex items-center justify-center">
              <p className="text-muted-foreground">QR Code Section</p>
            </Card>
          </div>

          <Card className="p-4">
            <h3 className="font-medium mb-4">Entries</h3>
            <EntriesList
              entries={entries}
              onEdit={setEditing}
              onDelete={deleteEntry}
            />
          </Card>
        </main>
      </div>
    </div>
  );
}

function RegistrationForm({ onAdd, onUpdate, editing }) {
  const [form, setForm] = useState({ name: "", phone: "", purpose: "" });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleSubmit = () => {
    if (!form.name.trim()) return;

    if (editing) {
      onUpdate(form);
    } else {
      onAdd(form);
    }

    setForm({ name: "", phone: "", purpose: "" });
  };

  return (
    <div className="space-y-4">
      <Input
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <Input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <Input
        placeholder="Purpose"
        value={form.purpose}
        onChange={(e) => setForm({ ...form, purpose: e.target.value })}
      />

      <Button className="w-full" onClick={handleSubmit}>
        {editing ? "Update Entry" : "Register Entry"}
      </Button>
    </div>
  );
}

function EntriesList({ entries, onEdit, onDelete }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Phone</TableHead>
          <TableHead>Purpose</TableHead>
          <TableHead>Time</TableHead>
          <TableHead></TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {entries.map((entry) => (
          <TableRow key={entry.id} className="hover:bg-muted/50">
            <TableCell>{entry.name}</TableCell>
            <TableCell>{entry.phone}</TableCell>
            <TableCell>{entry.purpose}</TableCell>
            <TableCell>{entry.time}</TableCell>
            <TableCell className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => onEdit(entry)}>
                Edit
              </Button>
              <Button size="sm" variant="destructive" onClick={() => onDelete(entry.id)}>
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
