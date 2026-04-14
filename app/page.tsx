"use client";

import { useState } from "react";

export default function TrainStackDemo() {
  const [dataset, setDataset] = useState<File | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const handleTrain = () => {
    if (!dataset) {
      setLogs(["Please upload a dataset first."]);
      return;
    }

    const steps = [
      "Initializing environment...",
      "Allocating GPU...",
      "Uploading dataset...",
      "Starting training...",
      "Epoch 1/3 — Loss: 0.52",
      "Epoch 2/3 — Loss: 0.34",
      "Epoch 3/3 — Loss: 0.21",
      "Finalizing model...",
      "✅ Training complete"
    ];

    setLogs([]);

    steps.forEach((step, i) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step]);
      }, i * 700);
    });
  };

  return (
    <div className="min-h-screen bg-[#fafafa] px-6 py-12 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <h1 className="text-5xl font-semibold tracking-tight mb-4">
          Train your own AI models
        </h1>
        <p className="text-lg text-gray-500 mb-10 max-w-xl">
          Fine-tune models in minutes. No infrastructure, no setup.
        </p>

        {/* Input Section */}
        <div className="space-y-4 mb-6">
          <input
            type="file"
            className="w-full border border-gray-200 p-3 rounded-xl bg-white"
            onChange={(e) => setDataset(e.target.files?.[0] ?? null)}
          />

          <select className="w-full border border-gray-200 p-3 rounded-xl bg-white">
            <option>LLaMA 3</option>
            <option>Mistral</option>
            <option>Custom Model</option>
          </select>

          <button
            onClick={handleTrain}
            className="w-full bg-black text-white py-3 rounded-xl text-sm hover:opacity-90"
          >
            Start training
          </button>
        </div>

        {/* Code Example */}
        <div className="bg-black text-green-400 text-sm rounded-xl p-4 mb-6 font-mono">
          train_model(dataset="data.csv", model="llama3")
        </div>

        {/* Logs */}
        {logs.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-sm font-mono space-y-1">
            {logs.map((log, i) => (
              <div key={i}>{log}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
