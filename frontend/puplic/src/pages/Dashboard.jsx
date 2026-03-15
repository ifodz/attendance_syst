import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5"> لوحة التحكم</h1>
      <div className="row text-center">
        <div className="col-md-3 mb-4">
          <Link to="/qr-scanner" className="btn btn-primary btn-lg w-100" style={{height: '120px'}}>
            // مسح QR Code
          </Link>
        </div>
        <div className="col-md-3 mb-4">
          <Link to="/employees" className="btn btn-success btn-lg w-100" style={{height: '120px'}}>
            // الموظفين
          </Link>
        </div>
        <div className="col-md-3 mb-4">
          <Link to="/attendance" className="btn btn-info btn-lg w-100" style={{height: '120px'}}>
           // قائمة الحضور
          </Link>
        </div>
        <div className="col-md-3 mb-4">
          <Link to="/statistics" className="btn btn-warning btn-lg w-100" style={{height: '120px'}}>
           // إحصائيات
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;