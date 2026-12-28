import { useCallback, useState } from 'react';
import AdminLoader from '../components/AdminLoader';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const FILTERS = ['all', 'pending', 'done'];

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

function Badge({ status }) {
  const color = status === 'done' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700';
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${color}`}>{status}</span>;
}

export default function Admin() {
  const [password, setPassword] = useState('');
  const [appointments, setAppointments] = useState(null); // null mane login hoyni
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showLoader, setShowLoader] = useState(false); // login er porer animation

  const handleLoaderFinish = useCallback(() => setShowLoader(false), []);

  const callApi = async (path, method = 'GET') => {
    const res = await fetch(API + path, { method, headers: { 'x-admin-key': password } });
    const result = await res.json();
    if (!result.success) throw new Error(result.error);
    return result.data;
  };

  const loadAppointments = async (e) => {
    e?.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await callApi('/api/appointments');
      // shudhu prothom bar login e animation, Refresh e na
      if (appointments === null) setShowLoader(true);
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const markDone = async (id) => {
    setError('');
    try {
      const updated = await callApi(`/api/appointments/${id}/done`, 'PATCH');
      setAppointments((list) => list.map((a) => (a._id === id ? updated : a)));
    } catch (err) {
      setError(err.message);
    }
  };

  const logout = () => {
    setPassword('');
    setAppointments(null);
    setError('');
    setSearch('');
    setFilter('all');
  };

  // ---------- Password thik hole animation ----------
  if (showLoader) return <AdminLoader onFinish={handleLoaderFinish} />;

  // ---------- Login screen ----------
  if (appointments === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-teal-950 p-4">
        <form onSubmit={loadAppointments} className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8 space-y-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-teal-900">Sunrise <span className="text-orange-500">Clinic</span></h1>
            <p className="text-sm text-gray-500 mt-1">Admin Panel Login</p>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
          />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg p-3 cursor-pointer">
            {loading ? 'Checking...' : 'Sign In'}
          </button>
        </form>
      </div>
    );
  }

  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const stats = [
    { label: 'Total', value: appointments.length, color: 'text-teal-800' },
    { label: 'Pending', value: appointments.filter((a) => a.status === 'pending').length, color: 'text-amber-600' },
    { label: 'Completed', value: appointments.filter((a) => a.status === 'done').length, color: 'text-green-600' },
    { label: "Today's Visits", value: appointments.filter((a) => a.date === today).length, color: 'text-orange-500' },
  ];

  const query = search.trim().toLowerCase();
  const visible = appointments.filter(
    (a) =>
      (filter === 'all' || a.status === filter) &&
      (a.name.toLowerCase().includes(query) || a.phone.includes(query))
  );

  const action = (a) =>
    a.status === 'pending' ? (
      <button onClick={() => markDone(a._id)} className="bg-teal-700 hover:bg-teal-800 text-white text-sm rounded-lg px-3 py-2 cursor-pointer">
        Mark as Done
      </button>
    ) : (
      <span className="text-sm text-gray-400">Completed</span>
    );

  return (
    <div className="min-h-screen bg-gray-100 lg:flex text-gray-800">
      {/* Sidebar (mobile-e top bar) */}
      <aside className="bg-teal-950 text-white p-4 lg:w-60 lg:p-6 flex lg:flex-col justify-between items-center lg:items-stretch">
        <div>
          <h1 className="text-xl font-bold">Sunrise <span className="text-orange-400">Clinic</span></h1>
          <p className="hidden lg:block mt-8 rounded-lg bg-white/10 px-4 py-3 font-medium">📋 Appointments</p>
        </div>
        <button onClick={logout} className="rounded-lg border border-white/30 hover:bg-white/10 px-4 py-2 text-sm cursor-pointer">
          Logout
        </button>
      </aside>

      <main className="flex-1 min-w-0 p-4 md:p-8 space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
            <p className="text-sm text-gray-500">{formatDate(today)}</p>
          </div>
          <button onClick={loadAppointments} disabled={loading} className="bg-white border border-gray-300 hover:bg-gray-50 rounded-lg px-4 py-2 text-sm font-medium cursor-pointer">
            {loading ? 'Loading...' : '↻ Refresh'}
          </button>
        </div>

        {error && <p className="bg-red-50 text-red-700 rounded-lg p-3">{error}</p>}

        {/* Stat cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          {/* Search + filter */}
          <div className="flex flex-col md:flex-row justify-between gap-3 p-4 border-b border-gray-200">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or phone"
              className="border border-gray-300 rounded-lg px-3 py-2 md:w-72 outline-none focus:ring-2 focus:ring-orange-400"
            />
            <div className="flex gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium capitalize cursor-pointer ${filter === f ? 'bg-orange-500 text-white' : 'bg-gray-100'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {visible.length === 0 && <p className="p-8 text-center text-gray-500">No appointments found.</p>}

          {/* Desktop table */}
          {visible.length > 0 && (
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                  <tr>
                    {['Patient', 'Phone', 'Date', 'Department', 'Message', 'Status', 'Action'].map((h) => (
                      <th key={h} className="px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {visible.map((a) => (
                    <tr key={a._id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-semibold">{a.name}</td>
                      <td className="px-4 py-3">{a.phone}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{formatDate(a.date)}</td>
                      <td className="px-4 py-3">{a.department}</td>
                      <td className="px-4 py-3 max-w-48 break-words text-gray-500">{a.message || '-'}</td>
                      <td className="px-4 py-3"><Badge status={a.status} /></td>
                      <td className="px-4 py-3 whitespace-nowrap">{action(a)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-gray-100">
            {visible.map((a) => (
              <div key={a._id} className="p-4 space-y-1 text-sm break-words">
                <div className="flex justify-between items-start gap-2">
                  <p className="font-semibold text-base">{a.name}</p>
                  <Badge status={a.status} />
                </div>
                <p>📞 {a.phone}</p>
                <p>📅 {formatDate(a.date)} · {a.department}</p>
                {a.message && <p className="text-gray-500">{a.message}</p>}
                <div className="pt-2">{action(a)}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}