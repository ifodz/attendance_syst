import React, { useState, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from "html5-qrcode";
import toast from 'react-hot-toast';

const QRScanner = () => {
  const [scanResult, setScanResult] = useState(null);
  const scannerRef = useRef(null);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    scanner.render(
      onScanSuccess,
      onScanError
    );

    scannerRef.current = scanner;

    return () => {
      scanner.clear();
    };
  }, []);

  const onScanSuccess = async (decodedText) => {
    try {
      const response = await fetch('http://localhost:3000/api/attendance/check-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qr_code: decodedText })
      });
      const data = await response.json();
      if (response.ok) {
        setScanResult({ success: true, message: data.message, employee: data.employee });
        toast.success(data.message);
      } else {
        setScanResult({ success: false, message: data.message });
        toast.error(data.message);
      }
    } catch (error) {
      setScanResult({ success: false, message: 'خطأ في الاتصال' });
      toast.error('خطأ في الاتصال');
    }
  };

  const onScanError = (error) => {
    // console.log(`Scan error: ${error}`);
  };

  return (
    <div className="container mt-5">
      <h2>مسح كود QR لتسجيل الحضور</h2>
      <div id="reader" style={{ width: "100%", maxWidth: "500px", margin: "0 auto" }}></div>
      {scanResult && (
        <div className={`alert mt-3 ${scanResult.success ? 'alert-success' : 'alert-danger'}`}>
          <h5>{scanResult.success ? 'نجح!' : 'خطأ'}</h5>
          <p>{scanResult.message}</p>
          {scanResult.employee && <p><strong>الموظف:</strong> {scanResult.employee}</p>}
          <button className="btn btn-primary" onClick={() => setScanResult(null)}>
            مسح جديد
          </button>
        </div>
      )}
    </div>
  );
};

export default QRScanner;