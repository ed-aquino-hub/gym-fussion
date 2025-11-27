import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Upload, X } from "lucide-react";
import { toast } from "sonner";

interface QRScannerProps {
  onScan: (data: string) => void;
  onClose: () => void;
}

const QRScanner = ({ onScan, onClose }: QRScannerProps) => {
  const [scanMode, setScanMode] = useState<'camera' | 'file' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simular lectura de QR desde archivo
      toast.info("Procesando código QR del archivo...");
      setTimeout(() => {
        onScan("mock-qr-data-from-file");
      }, 1000);
    }
  };

  const handleCameraClick = () => {
    toast.info("Abriendo cámara...");
    setScanMode('camera');
    // En producción, aquí iría la integración real con la cámara
    setTimeout(() => {
      toast.info("Función de cámara en desarrollo. Usa la opción de archivo por ahora.");
      setScanMode(null);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-2 border-primary/20">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl">Escanear Código QR</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            variant="secondary"
            size="lg"
            className="w-full text-lg font-bold py-8"
            onClick={handleCameraClick}
          >
            <Camera className="h-8 w-8 mr-3" />
            Usar Cámara
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted-foreground/20" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">O</span>
            </div>
          </div>

          <Button
            variant="outline"
            size="lg"
            className="w-full text-lg font-bold py-8"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-8 w-8 mr-3" />
            Subir desde Galería
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
          />

          {scanMode === 'camera' && (
            <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Vista de cámara aquí...</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default QRScanner;
