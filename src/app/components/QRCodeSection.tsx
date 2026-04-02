import { useState } from "react";
import { Card } from "./ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { QrCode } from "lucide-react";

export function QRCodeSection() {
  const [selectedQR, setSelectedQR] = useState<{
    type: string;
    code: string;
  } | null>(null);

  const qrSections = [
    {
      type: "Admission QR",
      description: "Admission verification code",
      code: "ADM2026SAMPLE",
      color: "from-blue-500 to-blue-600",
      hoverColor: "hover:from-blue-600 hover:to-blue-700",
    },
    {
      type: "Identity QR",
      description: "Student identity verification",
      code: "ID2026SAMPLE",
      color: "from-purple-500 to-purple-600",
      hoverColor: "hover:from-purple-600 hover:to-purple-700",
    },
    {
      type: "Facility QR",
      description: "Campus facility access",
      code: "FAC2026SAMPLE",
      color: "from-green-500 to-green-600",
      hoverColor: "hover:from-green-600 hover:to-green-700",
    },
  ];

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

  return (
    <div>
      <h3 className="text-xl mb-4 text-gray-900">College QR Codes</h3>
      <p className="text-sm text-gray-600 mb-4">
        Click on any QR code to view in detail
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {qrSections.map((section) => (
          <Card
            key={section.type}
            className={`relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-to-br ${section.color} ${section.hoverColor} group`}
            onClick={() => setSelectedQR(section)}
          >
            <div className="p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <QrCode className="w-6 h-6" />
                <h4 className="text-lg">{section.type}</h4>
              </div>

              <div className="bg-white rounded-lg p-4 mb-3 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={generateQRCodeDataURL(section.code)}
                  alt={section.type}
                  className="w-full h-auto"
                />
              </div>

              <p className="text-sm opacity-90">{section.description}</p>
              <p className="text-xs mt-2 font-mono opacity-75">{section.code}</p>
            </div>

            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedQR} onOpenChange={() => setSelectedQR(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="w-5 h-5" />
              {selectedQR?.type}
            </DialogTitle>
          </DialogHeader>

          {selectedQR && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-6 flex items-center justify-center">
                <img
                  src={generateQRCodeDataURL(selectedQR.code)}
                  alt={selectedQR.type}
                  className="w-64 h-64"
                />
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-sm text-gray-600">Description</p>
                  <p>{selectedQR.description}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Code</p>
                  <p className="font-mono text-sm bg-gray-100 px-3 py-2 rounded">
                    {selectedQR.code}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
