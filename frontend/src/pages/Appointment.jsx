import { useEffect, useRef, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const EMPTY_FORM = { name: '', phone: '', date: '', department: '', message: '' };

const DEPARTMENTS = [
  { value: 'General', name: 'General Medicine', text: 'Fever, infections and routine check-ups.',
    icon: 'M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2M20 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4' },
  { value: 'Cardiology', name: 'Cardiology', text: 'Heart health and blood pressure.',
    icon: 'M12 20s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.4-8 11-8 11z' },
  { value: 'Dermatology', name: 'Dermatology', text: 'Skin, hair and nail conditions.',
    icon: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z' },
  { value: 'Pediatrics', name: 'Pediatrics', text: 'Care for infants, children and teens.',
    icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14s1.2 2 3.5 2 3.5-2 3.5-2M9 9h.01M15 9h.01' },
  { value: 'Orthopedics', name: 'Orthopedics', text: 'Bone, joint and muscle problems.',
    icon: 'M8 16l8-8M8 16a2.5 2.5 0 1 1-3 3 2.5 2.5 0 1 1 3-3zM16 8a2.5 2.5 0 1 0 3-3 2.5 2.5 0 1 0-3 3z' },
];

const STEPS = [
  ['Choose a department', 'Pick the care you are looking for.'],
  ['Select a date', 'Tell us when you would like to visit.'],
  ['Send your request', 'Add your name and phone number.'],
];

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
    <path d={d} />
  </svg>
);


const ClinicArt = () => (
  <svg viewBox="0 0 400 300" className="h-full w-full bg-[#dff5f1]" aria-hidden="true">
    <circle cx="320" cy="70" r="34" fill="#ffb347" />
    <ellipse cx="200" cy="300" rx="260" ry="60" fill="#9fdcd2" />
    <rect x="95" y="110" width="210" height="150" rx="10" fill="#fff" />
    <rect x="135" y="70" width="130" height="60" rx="10" fill="#0f766e" />
    <path d="M192 80h16v12h12v16h-12v12h-16v-12h-12V92h12z" fill="#fff" />
    <g fill="#bfe9e2">
      <rect x="115" y="150" width="40" height="35" rx="5" />
      <rect x="245" y="150" width="40" height="35" rx="5" />
      <rect x="115" y="200" width="40" height="35" rx="5" />
      <rect x="245" y="200" width="40" height="35" rx="5" />
    </g>
    <rect x="175" y="185" width="50" height="75" rx="6" fill="#14b8a6" />
  </svg>
);

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShow(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`h-full transition duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      {children}
    </div>
  );
};

const Appointment = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [imgError, setImgError] = useState(false);
  const today = new Date().toLocaleDateString('en-CA');

  const inputClass = (field) =>
    `w-full rounded-xl border bg-[#f6fbfa] px-4 py-2.5 outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/15 ${
      errors[field] ? 'border-red-500' : 'border-teal-900/10'
    }`;
  const labelClass = 'mb-1 block text-sm font-semibold text-[#0f4c4a]';
  const errorClass = 'mt-1 text-xs text-red-600';

  const handleChange = (e) => {
    const { name, value } = e.target;
    let filtered = value;
    if (name === 'name') filtered = value.replace(/[^\p{L}\p{M}\s.'-]/gu, '');
    if (name === 'phone') filtered = value.replace(/\D/g, '').slice(0, 10);
    setFormData({ ...formData, [name]: filtered });
    setErrors({ ...errors, [name]: '', api: '' });
    setShowSuccess(false);
  };

  const goToForm = () => document.getElementById('book').scrollIntoView({ behavior: 'smooth' });

  const chooseDepartment = (value) => {
    setFormData((prev) => ({ ...prev, department: value }));
    setErrors((prev) => ({ ...prev, department: '' }));
    goToForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (formData.name.trim().length < 2) newErrors.name = 'Please enter your full name';
    if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Enter a 10-digit phone number';
    if (!formData.date) newErrors.date = 'Please select a date';
    else if (formData.date < today) newErrors.date = 'Date cannot be in the past';
    if (!formData.department) newErrors.department = 'Please select a department';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const { data } = await axios.post(`${API}/api/appointments`, formData);
      if (data.success) {
        setShowSuccess(true);
        setFormData(EMPTY_FORM);
      }
    } catch (error) {
      setErrors({ api: error.response?.data?.error || 'We could not submit your request. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Welcome */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#e3f6f2] via-[#f6fcfb] to-[#fff1e0] px-4 pb-16 pt-32 sm:px-6 lg:px-8">
        <div className="float absolute -left-20 top-24 h-72 w-72 rounded-full bg-teal-300/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="rise">
            <p className="mb-3 font-semibold text-teal-700">Welcome to Sunrise Clinic</p>
            <h1 className="mb-4 text-4xl font-extrabold leading-tight text-[#0f4c4a] sm:text-5xl">
              A brighter start to <span className="text-[#ff8a00]">better health.</span>
            </h1>
            <p className="max-w-md text-lg text-[#0f4c4a]/75">
              From everyday check-ups to specialist care, request your visit online in a few simple steps.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={goToForm}
                className="rounded-full bg-[#0f766e] px-7 py-3 font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:-translate-y-1">
                Book Appointment
              </button>
              <a href="#departments"
                className="rounded-full border border-teal-700/30 bg-white px-7 py-3 font-semibold text-[#0f4c4a] transition hover:-translate-y-1">
                Our Departments
              </a>
            </div>
            <svg viewBox="0 0 400 80" className="mt-8 h-14 w-full max-w-md text-teal-600" fill="none" aria-hidden="true">
              <path d="M0 45H90L105 30L120 45H145L160 8L178 72L192 45H235L250 25L265 45H400"
                stroke="currentColor" strokeWidth="3" strokeLinejoin="round" opacity="0.2" />
              <path className="ecg" pathLength="100" d="M0 45H90L105 30L120 45H145L160 8L178 72L192 45H235L250 25L265 45H400"
                stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="rise relative">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-r from-teal-400 to-orange-300 opacity-30 blur-xl" />
            <div className="relative h-64 overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl sm:h-80">
              {imgError ? (
                <ClinicArt />
              ) : (
                <img src="/hero.jpg" alt="Sunrise Clinic care" onError={() => setImgError(true)}
                  className="h-full w-full object-cover" />
              )}
            </div>
            <div className="float absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-xl">
              <span className="rounded-xl bg-orange-50 p-2 text-[#ff8a00]">
                <Icon d={DEPARTMENTS[1].icon} />
              </span>
              <span className="font-bold text-[#0f4c4a]">5 departments</span>
            </div>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="scroll-mt-4 bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="mb-3 text-3xl font-bold text-[#0f4c4a] sm:text-4xl">Your visit starts here</h2>
            <p className="mb-8 max-w-md text-[#0f4c4a]/70">
              Taking care of your health should feel simple. Tell us what you need and when you would like to come.
            </p>
            <ol className="space-y-5">
              {STEPS.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 font-bold text-teal-800">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-[#0f4c4a]">{title}</span>
                    <span className="block text-sm text-[#0f4c4a]/65">{text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="mx-auto w-full max-w-md rounded-3xl border border-teal-900/5 bg-white p-6 shadow-2xl shadow-teal-900/10 sm:p-8">
            <h2 className="mb-1 text-2xl font-bold text-[#0f4c4a]">Book Appointment</h2>
            <p className="mb-5 text-sm text-gray-500">All fields are required unless marked optional.</p>

            {showSuccess && (
              <p role="status" className="rise mb-4 rounded-xl border border-teal-200 bg-teal-50 p-3 text-sm text-teal-800">
                Your appointment request has been submitted.
              </p>
            )}
            {errors.api && (
              <p role="alert" className="rise mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {errors.api}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="name" className={labelClass}>Full Name</label>
                <input id="name" name="name" autoComplete="name" placeholder="Enter your name"
                  value={formData.name} onChange={handleChange} className={inputClass('name')} />
                {errors.name && <p className={errorClass}>{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className={labelClass}>Phone</label>
                  <input id="phone" name="phone" type="tel" inputMode="numeric" placeholder="10-digit number"
                    value={formData.phone} onChange={handleChange} className={inputClass('phone')} />
                  {errors.phone && <p className={errorClass}>{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="date" className={labelClass}>Date</label>
                  <input id="date" name="date" type="date" min={today}
                    value={formData.date} onChange={handleChange} className={inputClass('date')} />
                  {errors.date && <p className={errorClass}>{errors.date}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="department" className={labelClass}>Department</label>
                <select id="department" name="department" value={formData.department}
                  onChange={handleChange} className={inputClass('department')}>
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((d) => <option key={d.value} value={d.value}>{d.name}</option>)}
                </select>
                {errors.department && <p className={errorClass}>{errors.department}</p>}
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Message (optional)</label>
                <textarea id="message" name="message" rows="3" maxLength={500}
                  placeholder="Briefly describe your symptoms" value={formData.message}
                  onChange={handleChange} className={`${inputClass('message')} resize-none`} />
              </div>

              <button type="submit" disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0f766e] to-[#14b8a6] py-3 font-semibold text-white shadow-lg shadow-teal-600/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
                {isSubmitting ? 'Submitting...' : 'Book Appointment'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="bg-[#f4fbfa] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-3xl font-bold text-[#0f4c4a]">Our Departments</h2>
          <p className="mb-10 text-center text-[#0f4c4a]/65">Tap a department to book it.</p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((d, i) => (
              <Reveal key={d.value} delay={i * 100}>
                <button type="button" onClick={() => chooseDepartment(d.value)}
                  className="group h-full w-full rounded-2xl border border-teal-900/10 bg-white p-6 text-left transition duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <span className="mb-4 inline-block rounded-xl bg-teal-100 p-3 text-teal-700 transition group-hover:rotate-6 group-hover:bg-teal-700 group-hover:text-white">
                    <Icon d={d.icon} />
                  </span>
                  <span className="block font-bold text-[#0f4c4a]">{d.name}</span>
                  <span className="mt-1 block text-sm text-[#0f4c4a]/65">{d.text}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Appointment;