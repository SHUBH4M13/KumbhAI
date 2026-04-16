import React, { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function Report() {
  const [status, setStatus] = useState("idle");
  const [preview, setPreview] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setStatus("scanning");

    setTimeout(() => {
      setStatus("success");
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex items-center justify-center px-6">
      
      <div className="w-full max-w-xl text-center space-y-10">
        
        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold">
            Report Missing Person / Item
          </h1>
          <p className="text-text-secondary text-sm">
            Upload a clear image for AI-based identification and matching.
          </p>
        </div>

        {/* Upload Container */}
        <div className="relative group">
          
        <label
  className="
    relative w-full h-72 rounded-2xl
    border-2 border-dashed border-white/20
    bg-[#0B1220]
    
    flex flex-col items-center justify-center
    gap-3
    
    cursor-pointer
    transition-all duration-200
    
    hover:border-primary
    hover:bg-[#111827]
  "
>

            {/* INNER PANEL */}
            <div className="absolute inset-3 rounded-xl border border-white bg-black/20 backdrop-blur-sm" />

            {/* PREVIEW */}
            {preview && (
              <img
                src={preview}
                alt="preview"
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
            )}

            {/* IDLE STATE */}
            {status === "idle" && (
              <div className="relative z-10 flex flex-col items-center gap-4">
                <UploadCloud className="w-10 h-10 text-primary opacity-80" />
                <div className="text-sm text-text-secondary">
                  Click to upload or drag image
                </div>
                <div className="text-xs text-text-muted">
                  JPG, PNG • Max 5MB
                </div>
              </div>
            )}

            {/* SCANNING STATE */}
            {status === "scanning" && (
              <div className="absolute inset-0">
                
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Scan line */}
                <div className="absolute left-0 w-full h-[2px] bg-primary animate-scan shadow-[0_0_12px_rgba(37,99,235,0.8)]" />

                {/* Text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-primary text-sm tracking-wide">
                    Analyzing Image...
                  </div>
                </div>
              </div>
            )}

            {/* SUCCESS STATE */}
            {status === "success" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#020617]/80">
                
                <div className="text-accent-success text-xl font-semibold">
                  Report Submitted
                </div>

                <div className="text-text-muted text-sm mt-2">
                  Stored successfully. AI matching in progress.
                </div>
              </div>
            )}

            {/* FILE INPUT */}
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

      </div>
    </div>
  );
}