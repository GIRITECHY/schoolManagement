"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";

interface CameraScannerProps {
  onScanSuccess: (decodedText: string) => void;
  isScanningActive: boolean;
}

export const CameraScanner: React.FC<CameraScannerProps> = ({
  onScanSuccess,
  isScanningActive,
}) => {
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualCode, setManualCode] = useState<string>("");
  const [cameras, setCameras] = useState<{ id: string; label: string }[]>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<string>("");
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const lastScannedTime = useRef<number>(0);
  const scannerContainerId = "html5-camera-viewfinder";

  const handleDecoded = useCallback(
    (decodedText: string) => {
      const now = Date.now();
      // 2.5 second cooldown between identical scans
      if (now - lastScannedTime.current < 2500) {
        return;
      }
      lastScannedTime.current = now;
      onScanSuccess(decodedText.trim());
    },
    [onScanSuccess]
  );

  const startCamera = async (cameraIdToUse?: string) => {
    setCameraError(null);

    try {
      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode(scannerContainerId, {
          formatsToSupport: [
            Html5QrcodeSupportedFormats.CODE_128,
            Html5QrcodeSupportedFormats.CODE_39,
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
            Html5QrcodeSupportedFormats.QR_CODE,
            Html5QrcodeSupportedFormats.DATA_MATRIX,
          ],
          verbose: false,
        });
      }

      // Check available cameras
      const devices = await Html5Qrcode.getCameras();
      if (devices && devices.length > 0) {
        setCameras(devices.map((d) => ({ id: d.id, label: d.label || `Camera ${d.id}` })));
        const activeCameraId = cameraIdToUse || selectedCameraId || devices[devices.length - 1].id;
        setSelectedCameraId(activeCameraId);

        await scannerRef.current.start(
          activeCameraId,
          {
            fps: 15,
            qrbox: { width: 300, height: 180 },
            aspectRatio: 1.333333,
          },
          (decodedText) => {
            handleDecoded(decodedText);
          },
          () => {
            // Ignore scan failure frame noise
          }
        );

        setCameraActive(true);
      } else {
        setCameraError("No video cameras found on this device.");
      }
    } catch (err: any) {
      console.warn("Camera start error:", err);
      setCameraError(
        err?.message || "Camera permission denied or camera unavailable. Please check permissions."
      );
      setCameraActive(false);
    }
  };

  const stopCamera = async () => {
    if (scannerRef.current && scannerRef.current.isScanning) {
      try {
        await scannerRef.current.stop();
        await scannerRef.current.clear();
      } catch (err) {
        console.warn("Camera stop error:", err);
      }
    }
    setCameraActive(false);
  };

  useEffect(() => {
    startCamera();

    return () => {
      if (scannerRef.current && scannerRef.current.isScanning) {
        scannerRef.current.stop().catch(() => {}).finally(() => {
          scannerRef.current?.clear();
        });
      }
    };
  }, []);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualCode.trim()) {
      onScanSuccess(manualCode.trim());
      setManualCode("");
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {/* Live Camera Viewfinder Box */}
      <div className="relative w-full max-w-lg bg-slate-900/90 rounded-2xl border-2 border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.25)] overflow-hidden backdrop-blur-md">
        <div id={scannerContainerId} className="w-full min-h-[260px] flex items-center justify-center" />

        {/* Laser scanner line when camera is active */}
        {cameraActive && isScanningActive && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee] animate-scan-line" />
            <div className="absolute inset-x-8 top-8 bottom-8 border-2 border-dashed border-cyan-400/40 rounded-xl" />
          </div>
        )}

        {/* Fallback info when camera is off or error */}
        {!cameraActive && (
          <div className="p-8 text-center flex flex-col items-center justify-center min-h-[260px]">
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
              </svg>
            </div>
            <p className="text-slate-300 text-sm font-medium mb-3">
              {cameraError || "Camera is currently inactive."}
            </p>
            <button
              type="button"
              onClick={() => startCamera()}
              className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-lg transition-all"
            >
              Start Camera
            </button>
          </div>
        )}
      </div>

      {/* Camera Controls & Manual Input Toolbar */}
      <div className="w-full max-w-lg mt-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          {cameraActive ? (
            <button
              type="button"
              onClick={stopCamera}
              className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-semibold transition-all"
            >
              Stop Camera
            </button>
          ) : (
            <button
              type="button"
              onClick={() => startCamera()}
              className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all"
            >
              Enable Camera
            </button>
          )}

          {cameras.length > 1 && (
            <select
              value={selectedCameraId}
              onChange={(e) => {
                const newId = e.target.value;
                setSelectedCameraId(newId);
                stopCamera().then(() => startCamera(newId));
              }}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-cyan-400"
            >
              {cameras.map((cam) => (
                <option key={cam.id} value={cam.id}>
                  {cam.label}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Manual Barcode / RegNo Input */}
        <form onSubmit={handleManualSubmit} className="flex gap-2">
          <input
            type="text"
            placeholder="Type or paste barcode / Register No..."
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
          />
          <button
            type="submit"
            className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-bold text-sm rounded-xl shadow-md transition-all active:scale-95"
          >
            Mark
          </button>
        </form>
      </div>
    </div>
  );
};

export default CameraScanner;
