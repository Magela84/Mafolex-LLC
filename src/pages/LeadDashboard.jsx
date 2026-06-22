import { useMemo, useState } from "react";
import {
  Lock, LogOut, Download, Phone, Mail, Users, Inbox, Trophy, TrendingUp,
  CheckCheck, Filter, Search,
} from "lucide-react";
import { useLeads, LEAD_STATUSES } from "../context/LeadsContext.jsx";
import { BRAND, telHref } from "../data/siteData.js";
import Logo from "../components/Logo.jsx";
import useSeo from "../hooks/useSeo.js";

const PIN = "4108";

const STATUS_COLOR = {
  New: "bg-amber-100 text-amber-800 border-amber-200",
  Contacted: "bg-sky-100 text-sky-800 border-sky-200",
  "Estimate Sent": "bg-violet-100 text-violet-800 border-violet-200",
  "Closed Won": "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Closed Lost": "bg-slate-100 text-slate-600 border-slate-200",
};

function fmtDate(iso) {
  try {
    return new Date(iso).toLocaleString("en-US", {
      month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit",
    });
  } catch { return iso; }
}

function PinGate({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (pin === PIN) onUnlock();
    else { setError(true); setPin(""); }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-brand-green px-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-green/8 text-brand-green">
          <Lock size={30} />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-brand-green">{BRAND.name}</h1>
        <p className="text-sm text-slate-500">Lead Tracker — Staff Access</p>
        <input
          autoFocus type="password" inputMode="numeric" value={pin}
          onChange={(e) => { setPin(e.target.value); setError(false); }}
          placeholder="Enter 4-digit PIN"
          className={`mt-6 w-full rounded-lg border px-4 py-3 text-center text-lg tracking-[0.4em] outline-none focus:ring-2 focus:ring-brand-green/20 ${error ? "border-red-400 bg-red-50" : "border-slate-300 focus:border-brand-green"}`}
        />
        {error && <p className="mt-2 text-sm font-semibold text-red-600">Incorrect PIN. Try again.</p>}
        <button type="submit" className="mt-4 w-full rounded-lg bg-brand-gold px-6 py-3 font-bold text-brand-green hover:bg-brand-gold-light transition-colors">
          Unlock Dashboard
        </button>
      </form>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, tint }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500">{label}</span>
        <span className={`grid h-9 w-9 place-items-center rounded-lg ${tint}`}><Icon size={18} /></span>
      </div>
      <p className="mt-2 text-3xl font-bold text-brand-green">{value}</p>
    </div>
  );
}

export default function LeadDashboard() {
  useSeo({ title: "Lead Tracker — Mafolex LLC", noindex: true });
  const { leads, updateLeadStatus, markAllNewContacted } = useLeads();
  const [unlocked, setUnlocked] = useState(false);
  const [fStatus, setFStatus] = useState("All");
  const [fProperty, setFProperty] = useState("All");
  const [fService, setFService] = useState("All");
  const [query, setQuery] = useState("");

  const stats = useMemo(() => {
    const total = leads.length;
    const neu = leads.filter((l) => l.status === "New").length;
    const won = leads.filter((l) => l.status === "Closed Won").length;
    const closed = leads.filter((l) => l.status === "Closed Won" || l.status === "Closed Lost").length;
    const rate = closed ? Math.round((won / closed) * 100) : 0;
    return { total, neu, won, rate };
  }, [leads]);

  const propertyTypes = useMemo(() => ["All", ...new Set(leads.map((l) => l.propertyType).filter(Boolean))], [leads]);
  const services = useMemo(() => ["All", ...new Set(leads.map((l) => l.service).filter(Boolean))], [leads]);

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (fStatus !== "All" && l.status !== fStatus) return false;
      if (fProperty !== "All" && l.propertyType !== fProperty) return false;
      if (fService !== "All" && l.service !== fService) return false;
      if (query) {
        const hay = `${l.fullName} ${l.email} ${l.phone} ${l.message}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [leads, fStatus, fProperty, fService, query]);

  const exportCSV = () => {
    const cols = ["Date", "Name", "Phone", "Email", "Property Type", "Service", "Sq Ft", "Heard About", "Message", "Status"];
    const rows = filtered.map((l) => [
      fmtDate(l.createdAt), l.fullName, l.phone, l.email, l.propertyType,
      l.service, l.sqft, l.heardAbout, l.message, l.status,
    ]);
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols, ...rows].map((r) => r.map(esc).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mafolex-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!unlocked) return <PinGate onUnlock={() => setUnlocked(true)} />;

  const selCls = "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-[1400px] px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden sm:inline rounded-full bg-brand-green/8 px-3 py-1 text-xs font-bold text-brand-green">
              Lead Tracker
            </span>
          </div>
          <button onClick={() => setUnlocked(false)} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <LogOut size={16} /> Lock
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] px-4 py-6">
        <h1 className="font-display text-2xl font-bold text-brand-green">Mafolex LLC — Lead Tracker</h1>
        <p className="text-sm text-slate-500">Manage and track every estimate request.</p>

        {/* Stats */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Users} label="Total Leads" value={stats.total} tint="bg-brand-green/10 text-brand-green" />
          <StatCard icon={Inbox} label="New (Uncontacted)" value={stats.neu} tint="bg-amber-100 text-amber-700" />
          <StatCard icon={Trophy} label="Closed Won" value={stats.won} tint="bg-emerald-100 text-emerald-700" />
          <StatCard icon={TrendingUp} label="Conversion Rate" value={`${stats.rate}%`} tint="bg-violet-100 text-violet-700" />
        </div>

        {/* Toolbar */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500">
            <Filter size={16} /> <span className="text-sm font-semibold">Filters</span>
          </div>
          <select value={fStatus} onChange={(e) => setFStatus(e.target.value)} className={selCls}>
            <option value="All">All Statuses</option>
            {LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select value={fProperty} onChange={(e) => setFProperty(e.target.value)} className={selCls}>
            {propertyTypes.map((s) => <option key={s} value={s}>{s === "All" ? "All Property Types" : s}</option>)}
          </select>
          <select value={fService} onChange={(e) => setFService(e.target.value)} className={selCls}>
            {services.map((s) => <option key={s} value={s}>{s === "All" ? "All Services" : s}</option>)}
          </select>
          <div className="relative">
            <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email…"
              className={`${selCls} pl-8`} />
          </div>

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button onClick={markAllNewContacted} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-green px-3 py-2 text-sm font-semibold text-white hover:bg-brand-green-light">
              <CheckCheck size={16} /> Mark New as Contacted
            </button>
            <button onClick={exportCSV} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-gold px-3 py-2 text-sm font-bold text-brand-green hover:bg-brand-gold-light">
              <Download size={16} /> Export CSV
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[1100px] text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Contact</th>
                <th className="px-4 py-3 font-semibold">Property</th>
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Sq Ft</th>
                <th className="px-4 py-3 font-semibold">Source</th>
                <th className="px-4 py-3 font-semibold">Message</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 && (
                <tr><td colSpan={10} className="px-4 py-12 text-center text-slate-400">No leads match your filters.</td></tr>
              )}
              {filtered.map((l) => (
                <tr key={l.id} className="align-top hover:bg-slate-50/60">
                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">{fmtDate(l.createdAt)}</td>
                  <td className="px-4 py-3 font-semibold text-brand-green">{l.fullName}</td>
                  <td className="px-4 py-3">
                    <div className="text-slate-700">{l.phone || "—"}</div>
                    <div className="text-xs text-slate-400 break-all">{l.email}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{l.propertyType}</td>
                  <td className="px-4 py-3 text-slate-600">{l.service}</td>
                  <td className="px-4 py-3 text-slate-600">{l.sqft || "—"}</td>
                  <td className="px-4 py-3 text-slate-600">{l.heardAbout}</td>
                  <td className="px-4 py-3 max-w-[220px] text-slate-500">
                    <span className="line-clamp-2" title={l.message}>{l.message || "—"}</span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={l.status}
                      onChange={(e) => updateLeadStatus(l.id, e.target.value)}
                      className={`rounded-full border px-2.5 py-1 text-xs font-bold outline-none ${STATUS_COLOR[l.status] || ""}`}
                    >
                      {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <a href={l.phone ? telHref(l.phone) : undefined}
                        className={`grid h-8 w-8 place-items-center rounded-lg ${l.phone ? "bg-brand-green/10 text-brand-green hover:bg-brand-green hover:text-white" : "bg-slate-100 text-slate-300 pointer-events-none"}`}
                        title="Call" aria-label="Call">
                        <Phone size={15} />
                      </a>
                      <a href={`mailto:${l.email}`}
                        className="grid h-8 w-8 place-items-center rounded-lg bg-brand-gold/20 text-brand-green hover:bg-brand-gold"
                        title="Email" aria-label="Email">
                        <Mail size={15} />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          Showing {filtered.length} of {leads.length} leads · Data stored locally in this browser
        </p>
      </div>
    </div>
  );
}
