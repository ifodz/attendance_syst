import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';

const AddEmployee = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    department: '',
    job_title: ''
  });
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/api/employees/add-employee', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message);
        setFormData({ full_name: '', email: '', department: '', job_title: '' });
        setQrCode(data.qr_code);
      } else {
        toast.error(data.message || 'خطأ في الإضافة');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('خطأ في الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="container mt-5" dir="rtl">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h3 className="mb-0">
                <i className="fas fa-user-plus me-2"></i>
                إضافة موظف جديد
              </h3>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label">الاسم الكامل</label>
                    <input 
                      className="form-control" 
                      name="full_name"
                      placeholder="أدخل الاسم الكامل"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">البريد الإلكتروني</label>
                    <input 
                      className="form-control" 
                      type="email"
                      name="email"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">القسم</label>
                    <input 
                      className="form-control" 
                      name="department"
                      placeholder="مثال: التقنية"
                      value={formData.department}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">المسمى الوظيفي</label>
                    <input 
                      className="form-control" 
                      name="job_title"
                      placeholder="مثال: مبرمج"
                      value={formData.job_title}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary w-100 mb-3"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      جار الإضافة...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-plus me-2"></i>
                      إضافة الموظف
                    </>
                  )}
                </button>
              </form>

              {qrCode && (
                <div className="alert alert-success mt-4">
                  <h5 className="alert-heading">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    تم الإضافة بنجاح!
                  </h5>
                  <hr />
                  <p className="mb-3">
                    <strong>كود QR للموظف:</strong><br />
                    <code className="bg-light p-2 d-block">{qrCode}</code>
                  </p>
                  <div className="d-flex gap-2">
                    <button 
                      className="btn btn-outline-success"
                      onClick={() => {
                        navigator.clipboard.writeText(qrCode);
                        toast.success('تم نسخ الكود');
                      }}
                    >
                      <i className="fas fa-copy me-1"></i>
                      نسخ الكود
                    </button>
                    <a 
                      href={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrCode}`} 
                      className="btn btn-success"
                      target="_blank" rel="noopener noreferrer"
                    >
                      <i className="fas fa-qrcode me-1"></i>
                      تحميل QR
                    </a>
                  </div>
                </div>
              )}

              <div className="text-center mt-4">
                <button 
                  className="btn btn-outline-secondary"
                  onClick={() => navigate('/employees')}
                >
                  <i className="fas fa-arrow-right me-2"></i>
                  عرض جميع الموظفين
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;