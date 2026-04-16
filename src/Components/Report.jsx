import React, { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function Report() {
  const [status, setStatus] = useState("idle");
  const [preview, setPreview] = useState(null);
  const [data, setData] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setStatus("scanning");

    setTimeout(() => {
      setStatus("success");

      setData({
        item: "Wallet",
        color: "Dark Green",
        type: "Bi-fold",
        details: "PAN card inside",
        Type: "Leather Wallet",
      });
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary flex items-center justify-center px-6">

      <div className="w-full max-w-xl text-center space-y-10">

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-white">
            Report Missing Item
          </h1>
          <p className="text-text-secondary text-sm">
            Upload a clear image for AI-based identification and matching.
          </p>
        </div>

        {/* Upload Container */}
        <div className="relative">

          <label
            className="
              relative w-full h-72 rounded-2xl
              border-2 border-dashed border-white/20
              bg-[#0B1220]
              flex flex-col items-center justify-center
              gap-3
              cursor-pointer
              transition-all duration-200
              hover:border-primary hover:bg-[#111827]
            "
          >
            {/* PREVIEW */}
            {preview && (
              <img
                src={preview}
                alt="preview"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
            )}

            {/* IDLE */}
            {status === "idle" && (
              <div className="relative z-10 flex flex-col items-center gap-4 text-white">
                <UploadCloud className="w-10 h-10 text-primary opacity-90" />
                <div className="text-sm">Click to upload or drag image</div>
                <div className="text-xs text-text-muted">
                  JPG, PNG • Max 5MB
                </div>
              </div>
            )}

            {/* SCANNING */}
            {status === "scanning" && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <div className="absolute left-0 w-full h-[2px] bg-primary animate-scan" />
                <div className="text-white text-sm">Analyzing Image...</div>
              </div>
            )}

            {/* SUCCESS */}
            {status === "success" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80">
                <div className="text-accent-success text-xl font-semibold">
                  Report Submitted
                </div>
                <div className="text-text-secondary text-sm mt-2">
                  AI matching in progress
                </div>
              </div>
            )}

            {/* INPUT */}
            <input
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* DATA PANEL (NOW CORRECT POSITION) */}
        {data && (
          <div
            className="
      p-6 rounded-2xl
      bg-[#111827] border border-white/10
      text-white
      text-left space-y-4
    "
          >
            <div className="text-xs uppercase tracking-wide text-text-muted">
              Extracted Details
            </div>

            <div className="space-y-3 text-sm">

              <div className="flex justify-between">
                <span className="text-text-muted">Item</span>
                <span className="font-medium">{data.item}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-text-muted">Color</span>
                <span className="font-medium">{data.color}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-text-muted">Type</span>
                <span className="font-medium">{data.type}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-text-muted">Details</span>
                <span className="font-medium text-right max-w-[60%]">
                  {data.details}
                </span>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}