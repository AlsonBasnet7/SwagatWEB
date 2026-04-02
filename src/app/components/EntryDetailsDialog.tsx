import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card } from "./ui/card";
import type { Entry } from "../App";
import { Calendar, Mail, MapPin, Phone, User, GraduationCap, QrCode } from "lucide-react";

interface EntryDetailsDialogProps {
  entry: Entry | null;
  onClose: () => void;
}

export function EntryDetailsDialog({ entry, onClose }: EntryDetailsDialogProps) {
  const [selectedQR, setSelectedQR] = useState<string | null>(null);

  if (!entry) return null;

  const getStatusColor = (status: Entry["status"]) => {
    switch (status) {
      case "approved":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "rejected":
        return "bg-red-500";
    }
  };

  const generateQRCodeDataURL = (text: string) => {
    const canvas = document.createElement("canvas");
    const size = 256;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    if (!ctx) return "";

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, size, size);

    const moduleSize = 8;
    const modules = 32;
    const offset = (size - modules * moduleSize) / 2;

    ctx.fillStyle = "#000000";

    for (let i = 0; i < modules; i++) {
      for (let j = 0; j < modules; j++) {
        const random = Math.sin(i * 123.456 + j * 789.012 + text.charCodeAt(0)) > 0;
        if (random) {
          ctx.fillRect(
            offset + i * moduleSize,
            offset + j * moduleSize,
            moduleSize,
            moduleSize
          );
        }
      }
    }

    const cornerSize = 7 * moduleSize;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(offset, offset, cornerSize, cornerSize);
    ctx.fillRect(offset + (modules - 7) * moduleSize, offset, cornerSize, cornerSize);
    ctx.fillRect(offset, offset + (modules - 7) * moduleSize, cornerSize, cornerSize);

    ctx.strokeStyle = "#000000";
    ctx.lineWidth = moduleSize;
    ctx.strokeRect(offset, offset, cornerSize, cornerSize);
    ctx.strokeRect(offset + (modules - 7) * moduleSize, offset, cornerSize, cornerSize);
    ctx.strokeRect(offset, offset + (modules - 7) * moduleSize, cornerSize, cornerSize);

    ctx.fillStyle = "#000000";
    const innerSize = 3 * moduleSize;
    const innerOffset = offset + 2 * moduleSize;
    ctx.fillRect(innerOffset, innerOffset, innerSize, innerSize);
    ctx.fillRect(innerOffset + (modules - 7) * moduleSize, innerOffset, innerSize, innerSize);
    ctx.fillRect(innerOffset, innerOffset + (modules - 7) * moduleSize, innerSize, innerSize);

    return canvas.toDataURL();
  };

  const qrCodes = [
    {
      type: "Admission QR",
      code: entry.qrCodes.admission,
      color: "from-blue-500 to-blue-600",
    },
    {
      type: "Identity QR",
      code: entry.qrCodes.identity,
      color: "from-purple-500 to-purple-600",
    },
    {
      type: "Facility QR",
      code: entry.qrCodes.facility,
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <>
      <Dialog open={!!entry && !selectedQR} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Student Details</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl">{entry.studentName}</h3>
                <p className="text-gray-600 mt-1">Student ID: {entry.id}</p>
              </div>
              <Badge className={getStatusColor(entry.status)}>{entry.status}</Badge>
            </div>

            <Separator />

            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">Personal & Academic</TabsTrigger>
                <TabsTrigger value="qrcodes">QR Codes</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-6 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-sm text-gray-500 uppercase tracking-wide">Contact Information</h4>

                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p>{entry.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p>{entry.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Address</p>
                        <p>{entry.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-sm text-gray-500 uppercase tracking-wide">Academic Information</h4>

                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">College</p>
                        <p>{entry.collegeName}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <User className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Course</p>
                        <p>{entry.course}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Year</p>
                        <p>{entry.year}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Registration Date</p>
                        <p>{new Date(entry.registrationDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="qrcodes" className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {qrCodes.map((qr) => (
                    <Card
                      key={qr.type}
                      className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg bg-gradient-to-br ${qr.color} overflow-hidden`}
                      onClick={() => setSelectedQR(qr.code)}
                    >
                      <div className="p-4 text-white">
                        <div className="flex items-center gap-2 mb-3">
                          <QrCode className="w-5 h-5" />
                          <h4>{qr.type}</h4>
                        </div>

                        <div className="bg-white rounded-lg p-3 mb-2">
                          <img
                            src={generateQRCodeDataURL(qr.code)}
                            alt={qr.type}
                            className="w-full h-auto"
                          />
                        </div>

                        <p className="text-xs font-mono opacity-75">{qr.code}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedQR} onOpenChange={() => setSelectedQR(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              QR Code Details
            </DialogTitle>
          </DialogHeader>

          {selectedQR && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-6 flex items-center justify-center">
                <img
                  src={generateQRCodeDataURL(selectedQR)}
                  alt="QR Code"
                  className="w-64 h-64"
                />
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Code</p>
                <p className="font-mono text-sm bg-gray-100 px-3 py-2 rounded">
                  {selectedQR}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
