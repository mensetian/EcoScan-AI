import React, { useRef, useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface CameraViewProps {
  onCapture: (base64: string) => void;
  onClose: () => void;
  texts: any;
}

const CameraView: React.FC<CameraViewProps> = ({ onCapture, onClose, texts }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'environment', // Use back camera on mobile
            width: { ideal: 1920 },
            height: { ideal: 1080 }
          }
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      } catch (err) {
        console.error("Camera access denied:", err);
        setError(texts.cameraPermissionError);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [texts]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        // Get Base64 string (remove data prefix for Gemini)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const base64 = dataUrl.split(',')[1];
        onCapture(base64);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const base64 = result.split(',')[1];
        onCapture(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-zinc-900 text-white">
        <p className="mb-4 text-red-400">{error}</p>
        <div className="mb-4">
            <label htmlFor="file-upload-error" className="px-6 py-3 bg-white text-black rounded-full font-semibold cursor-pointer">
                {texts.manualUpload}
            </label>
            <input 
                id="file-upload-error" 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileUpload}
            />
        </div>
        <button onClick={onClose} className="text-zinc-400 underline">{texts.back}</button>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden flex flex-col">
      {/* Video Feed */}
      <video 
        ref={videoRef} 
        className="absolute inset-0 w-full h-full object-cover" 
        playsInline 
        muted 
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* Overlay UI */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10 bg-gradient-to-b from-black/50 to-transparent">
        <button onClick={onClose} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
          <X size={24} />
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8 pb-12 flex flex-col items-center justify-end z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent space-y-6">
        <p className="text-white/80 text-sm font-medium">{texts.pointAtObject}</p>
        
        <div className="flex items-center justify-around w-full max-w-sm">
            {/* File Upload Fallback */}
            <label className="p-3 bg-white/10 backdrop-blur-sm rounded-full text-white cursor-pointer hover:bg-white/20 transition">
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                <span className="text-xs font-bold">{texts.gallery}</span>
            </label>

            {/* Shutter Button */}
            <button 
            onClick={handleCapture}
            className="h-20 w-20 rounded-full border-4 border-white bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-all active:scale-95 shadow-[0_0_15px_rgba(255,255,255,0.5)]"
            >
            <div className="h-16 w-16 bg-white rounded-full"></div>
            </button>

             {/* Spacer for alignment */}
             <div className="w-12"></div>
        </div>
      </div>
    </div>
  );
};

export default CameraView;
