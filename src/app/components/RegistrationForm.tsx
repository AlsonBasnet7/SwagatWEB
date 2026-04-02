import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner";
import type { Entry } from "../App";
import { QRCodeSection } from "./QRCodeSection";

interface RegistrationFormProps {
  onSubmit: (entry: Omit<Entry, "id" | "registrationDate" | "status" | "qrCodes">) => void;
}

export function RegistrationForm({ onSubmit }: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    phone: "",
    address: "",
    collegeName: "",
    course: "",
    year: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.studentName.trim()) newErrors.studentName = "Student name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.collegeName.trim()) newErrors.collegeName = "College name is required";
    if (!formData.course.trim()) newErrors.course = "Course is required";
    if (!formData.year) newErrors.year = "Year is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
      setFormData({
        studentName: "",
        email: "",
        phone: "",
        address: "",
        collegeName: "",
        course: "",
        year: "",
      });
      toast.success("Student registered successfully!");
    } else {
      toast.error("Please fix the errors in the form");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h3 className="text-xl mb-4 text-gray-900">Student Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="studentName">Full Name *</Label>
            <Input
              id="studentName"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              placeholder="Enter full name"
              className={errors.studentName ? "border-red-500" : ""}
            />
            {errors.studentName && (
              <p className="text-sm text-red-500">{errors.studentName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="student@college.edu"
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className={errors.phone ? "border-red-500" : ""}
            />
            {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Input
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Complete address"
              className={errors.address ? "border-red-500" : ""}
            />
            {errors.address && (
              <p className="text-sm text-red-500">{errors.address}</p>
            )}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl mb-4 text-gray-900">Academic Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="collegeName">College Name *</Label>
            <Input
              id="collegeName"
              name="collegeName"
              value={formData.collegeName}
              onChange={handleChange}
              placeholder="Enter college name"
              className={errors.collegeName ? "border-red-500" : ""}
            />
            {errors.collegeName && (
              <p className="text-sm text-red-500">{errors.collegeName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="course">Course / Stream *</Label>
            <Input
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              placeholder="e.g., Computer Science"
              className={errors.course ? "border-red-500" : ""}
            />
            {errors.course && <p className="text-sm text-red-500">{errors.course}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="year">Year *</Label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                errors.year ? "border-red-500" : ""
              }`}
            >
              <option value="">Select year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
            {errors.year && <p className="text-sm text-red-500">{errors.year}</p>}
          </div>
        </div>
      </div>

      <QRCodeSection />

      <div className="flex justify-end pt-4 border-t">
        <Button type="submit" size="lg" className="px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          Register Student
        </Button>
      </div>
    </form>
  );
}
