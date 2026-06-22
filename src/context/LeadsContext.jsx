import { createContext, useContext, useEffect, useState } from "react";

const LeadsContext = createContext(null);

const LEADS_KEY = "mafolex_leads";
const REVIEWS_KEY = "mafolex_reviews";

export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Estimate Sent",
  "Closed Won",
  "Closed Lost",
];

// Pre-populated sample leads so the dashboard is never empty on first load.
const SAMPLE_LEADS = [
  {
    id: "sample-1",
    createdAt: "2026-06-12T14:32:00.000Z",
    fullName: "Robert Mitchell",
    phone: "404-555-0182",
    email: "rmitchell@example.com",
    propertyType: "Residential",
    service: "Residential Turf",
    sqft: 1200,
    heardAbout: "Google",
    message: "Looking to replace my whole backyard before the summer. Two large dogs.",
    status: "New",
  },
  {
    id: "sample-2",
    createdAt: "2026-06-10T09:15:00.000Z",
    fullName: "Priya Nair",
    phone: "678-555-0147",
    email: "priya.nair@example.com",
    propertyType: "Commercial",
    service: "Commercial Turf",
    sqft: 4500,
    heardAbout: "Referral",
    message: "HOA common area near the clubhouse. Need a quote for the board meeting.",
    status: "Contacted",
  },
  {
    id: "sample-3",
    createdAt: "2026-06-05T17:48:00.000Z",
    fullName: "Greg Patterson",
    phone: "770-555-0199",
    email: "greg.p@example.com",
    propertyType: "Residential",
    service: "Putting Green",
    sqft: 400,
    heardAbout: "Driving By",
    message: "Saw your truck in the neighborhood. Want a putting green in the side yard.",
    status: "Closed Won",
  },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function LeadsProvider({ children }) {
  const [leads, setLeads] = useState(() => {
    const existing = localStorage.getItem(LEADS_KEY);
    if (existing === null) return SAMPLE_LEADS;
    return load(LEADS_KEY, SAMPLE_LEADS);
  });
  const [reviews, setReviews] = useState(() => load(REVIEWS_KEY, []));

  useEffect(() => {
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const addLead = (lead) => {
    const newLead = {
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      status: "New",
      ...lead,
    };
    setLeads((prev) => [newLead, ...prev]);
    return newLead;
  };

  const updateLeadStatus = (id, status) =>
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));

  const markAllNewContacted = () =>
    setLeads((prev) =>
      prev.map((l) => (l.status === "New" ? { ...l, status: "Contacted" } : l))
    );

  const addReview = (review) => {
    const newReview = {
      id: `review-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...review,
    };
    setReviews((prev) => [newReview, ...prev]);
    return newReview;
  };

  return (
    <LeadsContext.Provider
      value={{
        leads,
        reviews,
        addLead,
        updateLeadStatus,
        markAllNewContacted,
        addReview,
      }}
    >
      {children}
    </LeadsContext.Provider>
  );
}

export function useLeads() {
  const ctx = useContext(LeadsContext);
  if (!ctx) throw new Error("useLeads must be used within LeadsProvider");
  return ctx;
}
