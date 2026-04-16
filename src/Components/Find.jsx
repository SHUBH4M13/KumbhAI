import React, { useState } from "react";
import ItemSelector from "./Find/ItemSelector"
import QuizForm from "./Find/QuizForm";

export default function Find() {
  const [selectedItem, setSelectedItem] = useState("");
  const [verified, setVerified] = useState(false);

  return (
    <div className="min-h-screen bg-background text-text-primary flex items-center justify-center px-6">
      
      <div className="w-full max-w-xl space-y-8 text-center">
        
        <h1 className="text-3xl font-bold">Find Your Lost Item</h1>

        {!selectedItem && (
          <ItemSelector onSelect={setSelectedItem} />
        )}

        {selectedItem && !verified && (
          <QuizForm item={selectedItem} onSuccess={() => setVerified(true)} />
        )}

      </div>
    </div>
  );
}