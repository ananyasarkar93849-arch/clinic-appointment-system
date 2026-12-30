import { useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '', phone: '', date: '', department: '', message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let filteredValue = value;

    // Name field: shudhu letter allow (number, special char block)
    if (name === 'name') {
      filteredValue = value.replace(/[^a-zA-Z\s]/g, '');
    }

    // Phone field: shudhu digit allow (letter, special char block)
    if (name === 'phone') {
      filteredValue = value.replace(/[^0-9]/g, '').slice(0, 10);
    }

    setFormData({ ...formData, [name]: filteredValue });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    // --- Frontend Validation ---
    const newErrors = {};
    if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!/^[0-9]{10}$/.test(formData.phone)) newErrors.phone = 'Phone must be exactly 10 digits';
    
    // Past date check (extra safety)
    if (!formData.date) {
      newErrors.date = 'Please select a date';
    } else if (new Date(formData.date) < new Date(new Date().toDateString())) {
      newErrors.date = 'Date cannot be in the past';
    }

    if (!formData.department) newErrors.department = 'Please select a department';
    if (Object.keys(newErrors).length > 0) return setErrors(newErrors);

    // --- API Call to Backend ---
    setIsSubmitting(true);
    try {
      const response = await axios.post(`${API}/api/appointments`, formData);
      
      if (response.data.success) {
        setShowSuccess(true);
        setFormData({ name: '', phone: '', date: '', department: '', message: '' });
        setTimeout(() => setShowSuccess(false), 4000);
      }
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Something went wrong!';
      setErrors({ api: errorMsg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3ECE9] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* ================= LEFT SIDE: Clinic Details ================= */}
        <div className="space-y-8 animate-fade-in-up pt-24 lg:pt-0 lg:mt-16">

          <div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#234E4B] leading-tight mb-4">
              Your Health, <br />
              <span className="text-[#ff8a00] relative inline-block">
                Our Priority.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-[#ffc837] opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-[#234E4B]/80 text-base sm:text-lg lg:text-xl max-w-md">
              Experience world-class healthcare with a personal touch. Book your visit today and let us take care of the rest.
            </p>
          </div>

          {/* Stats / Features */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { num: '12+', label: 'Expert Doctors' },
              { num: '5k+', label: 'Happy Patients' },
              { num: '24/7', label: 'Emergency' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-3 sm:p-4 rounded-2xl shadow-md border border-[#234E4B]/5 text-center hover:-translate-y-2 transition-transform duration-300">
                <p className="text-xl sm:text-2xl font-extrabold text-[#ff8a00]">{stat.num}</p>
                <p className="text-[10px] sm:text-xs text-[#234E4B]/70 font-semibold mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Image with 3D Effect */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#ff8a00] to-[#ffc837] rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80" 
              alt="Sunrise Clinic" 
              className="relative rounded-2xl shadow-2xl w-full h-48 sm:h-64 object-cover transform transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* ================= RIGHT SIDE: The Form ================= */}
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-7 border-t-4 border-[#ff8a00] relative overflow-hidden lg:mt-16 max-w-md w-full mx-auto">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ffc837]/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-2xl font-extrabold text-[#234E4B] mb-1">Book Appointment</h2>
            <p className="text-gray-500 mb-4 text-sm">Fill in your details below 👇</p>

            {showSuccess && (
              <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-xl border border-green-200 flex items-center gap-3 animate-bounce">
                <span className="text-xl">✅</span>
                <span className="font-medium text-sm">Appointment booked successfully!</span>
              </div>
            )}
            {errors.api && (
              <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl border border-red-200 text-sm">
                ⚠️ {errors.api}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-bold text-[#234E4B] mb-1 ml-1">Full Name</label>
                <input
                  type="text" name="name" value={formData.name} onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-xl border-2 ${errors.name ? 'border-red-400' : 'border-gray-100'} focus:border-[#ff8a00] focus:ring-4 focus:ring-[#ff8a00]/10 outline-none transition-all bg-gray-50`}
                  placeholder="Enter your name"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">⚠ {errors.name}</p>}
              </div>

              {/* Phone & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#234E4B] mb-1 ml-1">Phone</label>
                  <input
                    type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    className={`w-full px-4 py-2.5 rounded-xl border-2 ${errors.phone ? 'border-red-400' : 'border-gray-100'} focus:border-[#ff8a00] focus:ring-4 focus:ring-[#ff8a00]/10 outline-none transition-all bg-gray-50`}
                    placeholder="9876543210"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">⚠ {errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#234E4B] mb-1 ml-1">Date</label>
                  {/* ✅ FIX: Past date block korar jonno min attribute add kora holo */}
                  <input
                    type="date" name="date" value={formData.date} onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-2.5 rounded-xl border-2 ${errors.date ? 'border-red-400' : 'border-gray-100'} focus:border-[#ff8a00] focus:ring-4 focus:ring-[#ff8a00]/10 outline-none transition-all bg-gray-50`}
                  />
                  {errors.date && <p className="text-red-500 text-xs mt-1 ml-1">⚠ {errors.date}</p>}
                </div>
              </div>

              {/* Department */}
              <div>
                <label className="block text-sm font-bold text-[#234E4B] mb-1 ml-1">Department</label>
                <select
                  name="department" value={formData.department} onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-xl border-2 ${errors.department ? 'border-red-400' : 'border-gray-100'} focus:border-[#ff8a00] focus:ring-4 focus:ring-[#ff8a00]/10 outline-none transition-all bg-gray-50 cursor-pointer`}
                >
                  <option value="">Select Department</option>
                  <option value="General">General Medicine</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Orthopedics">Orthopedics</option>
                </select>
                {errors.department && <p className="text-red-500 text-xs mt-1 ml-1">⚠ {errors.department}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-bold text-[#234E4B] mb-1 ml-1">Message (Optional)</label>
                <textarea
                  name="message" rows="3" value={formData.message} onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-100 focus:border-[#ff8a00] focus:ring-4 focus:ring-[#ff8a00]/10 outline-none transition-all bg-gray-50 resize-none"
                  placeholder="Describe your symptoms..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl font-bold text-white text-base shadow-lg transform transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_20px_rgba(255,138,0,0.4)] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed bg-gradient-to-r from-[#ff8a00] to-[#ffc837] flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="animate-spin">⏳</span>
                ) : (
                  <>Book Appointment <span>🚀</span></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;