import {
  ArrowLeft,
  Download,
  Eye,
  EyeOff,
  Lock,
  TrendingUp,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { InvestorLead, Registration } from "../backend.d";
import {
  useGetAllInvestorLeads,
  useGetAllRegistrations,
} from "../hooks/useQueries";

const ADMIN_PASSWORD = "citycart2026";

// ── Timestamp helper ──────────────────────────────────────────────────────────
function formatTimestamp(ts: bigint): string {
  try {
    const ms = Number(ts / BigInt(1_000_000));
    return new Date(ms).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return "—";
  }
}

// ── Role display ──────────────────────────────────────────────────────────────
function formatRole(role: string): string {
  const map: Record<string, string> = {
    shopOwner: "Shop Owner",
    deliveryPartner: "Delivery Partner",
    customer: "Customer",
  };
  return map[role] ?? role;
}

// ── Investment Range display ──────────────────────────────────────────────────
function formatRange(range: string): string {
  const map: Record<string, string> = {
    fiftyKToOneL: "₹50K – ₹1 Lakh",
    oneLToTenL: "₹1L – ₹10 Lakhs",
    tenLPlus: "₹10 Lakhs+",
  };
  return map[range] ?? range;
}

// ── CSV Export ────────────────────────────────────────────────────────────────
function exportCSV(
  filename: string,
  headers: string[],
  rows: string[][],
): void {
  const csvContent = [
    headers.join(","),
    ...rows.map((row) =>
      row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","),
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

// ── Badge component ───────────────────────────────────────────────────────────
function RoleBadge({ role }: { role: string }) {
  const colorMap: Record<string, string> = {
    shopOwner: "bg-orange-100 text-orange-700",
    deliveryPartner: "bg-blue-100 text-blue-700",
    customer: "bg-green-100 text-green-700",
  };
  const cls = colorMap[role] ?? "bg-gray-100 text-gray-700";
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold font-jakarta ${cls}`}
    >
      {formatRole(role)}
    </span>
  );
}

function RangeBadge({ range }: { range: string }) {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold font-jakarta bg-purple-100 text-purple-700">
      {formatRange(range)}
    </span>
  );
}

// ── Registrations Table ───────────────────────────────────────────────────────
function RegistrationsTable({
  registrations,
}: {
  registrations: Registration[];
}) {
  const handleExport = () => {
    const headers = [
      "Full Name",
      "Mobile",
      "Email",
      "Role",
      "Area",
      "Date/Time",
    ];
    const rows = registrations.map((r) => [
      r.fullName,
      r.mobileNumber,
      r.email,
      formatRole(r.role as unknown as string),
      r.area,
      formatTimestamp(r.timestamp),
    ]);
    exportCSV("citycart-registrations.csv", headers, rows);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl gradient-orange flex items-center justify-center">
            <Users className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground font-sora">
              Registrations
            </h2>
            <p className="text-sm text-foreground/50 font-jakarta">
              Total: {registrations.length} entries
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-navy text-white text-sm font-semibold font-jakarta hover:opacity-90 transition-opacity"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export CSV
        </button>
      </div>

      {registrations.length === 0 ? (
        <div className="text-center py-12 text-foreground/40 font-jakarta">
          No registrations yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-brand-cream">
              <tr>
                {[
                  "Full Name",
                  "Mobile",
                  "Email",
                  "Role",
                  "Area",
                  "Date/Time",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-foreground/50 font-sora"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {registrations.map((r) => (
                <tr
                  key={`${r.email}-${r.timestamp}`}
                  className="hover:bg-orange-50/50 transition-colors"
                >
                  <td className="px-4 py-3 font-semibold text-foreground font-jakarta">
                    {r.fullName}
                  </td>
                  <td className="px-4 py-3 text-foreground/70 font-jakarta">
                    {r.mobileNumber}
                  </td>
                  <td className="px-4 py-3 text-foreground/70 font-jakarta">
                    {r.email}
                  </td>
                  <td className="px-4 py-3">
                    <RoleBadge role={r.role as unknown as string} />
                  </td>
                  <td className="px-4 py-3 text-foreground/70 font-jakarta">
                    {r.area}
                  </td>
                  <td className="px-4 py-3 text-foreground/50 font-jakarta text-xs">
                    {formatTimestamp(r.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── Investor Leads Table ──────────────────────────────────────────────────────
function InvestorLeadsTable({ leads }: { leads: InvestorLead[] }) {
  const handleExport = () => {
    const headers = [
      "Full Name",
      "Email",
      "Phone",
      "Investment Range",
      "Message",
      "Date/Time",
    ];
    const rows = leads.map((l) => [
      l.fullName,
      l.email,
      l.phoneNumber,
      formatRange(l.investmentRange as unknown as string),
      l.message,
      formatTimestamp(l.timestamp),
    ]);
    exportCSV("citycart-investor-leads.csv", headers, rows);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl gradient-green flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground font-sora">
              Investor Leads
            </h2>
            <p className="text-sm text-foreground/50 font-jakarta">
              Total: {leads.length} entries
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-navy text-white text-sm font-semibold font-jakarta hover:opacity-90 transition-opacity"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export CSV
        </button>
      </div>

      {leads.length === 0 ? (
        <div className="text-center py-12 text-foreground/40 font-jakarta">
          No investor leads yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-brand-cream">
              <tr>
                {[
                  "Full Name",
                  "Email",
                  "Phone",
                  "Range",
                  "Message",
                  "Date/Time",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-foreground/50 font-sora"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {leads.map((l) => (
                <tr
                  key={`${l.email}-${l.timestamp}`}
                  className="hover:bg-green-50/50 transition-colors"
                >
                  <td className="px-4 py-3 font-semibold text-foreground font-jakarta">
                    {l.fullName}
                  </td>
                  <td className="px-4 py-3 text-foreground/70 font-jakarta">
                    {l.email}
                  </td>
                  <td className="px-4 py-3 text-foreground/70 font-jakarta">
                    {l.phoneNumber}
                  </td>
                  <td className="px-4 py-3">
                    <RangeBadge
                      range={l.investmentRange as unknown as string}
                    />
                  </td>
                  <td className="px-4 py-3 text-foreground/60 font-jakarta max-w-xs">
                    <span className="line-clamp-2">{l.message || "—"}</span>
                  </td>
                  <td className="px-4 py-3 text-foreground/50 font-jakarta text-xs">
                    {formatTimestamp(l.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── Admin Dashboard ───────────────────────────────────────────────────────────
function AdminDashboard({ password }: { password: string }) {
  const regsQuery = useGetAllRegistrations(password, true);
  const leadsQuery = useGetAllInvestorLeads(password, true);

  const isLoading = regsQuery.isLoading || leadsQuery.isLoading;

  return (
    <div className="space-y-10">
      {isLoading ? (
        <div className="flex items-center justify-center py-24">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 rounded-full border-4 border-brand-orange border-t-transparent animate-spin" />
            <p className="text-foreground/50 font-jakarta text-sm">
              Loading data...
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Total Registrations",
                value: regsQuery.data?.length ?? 0,
                color: "gradient-orange",
              },
              {
                label: "Shop Owners",
                value:
                  regsQuery.data?.filter(
                    (r) => (r.role as unknown as string) === "shopOwner",
                  ).length ?? 0,
                color: "gradient-orange",
              },
              {
                label: "Delivery Partners",
                value:
                  regsQuery.data?.filter(
                    (r) => (r.role as unknown as string) === "deliveryPartner",
                  ).length ?? 0,
                color: "gradient-navy",
              },
              {
                label: "Investor Leads",
                value: leadsQuery.data?.length ?? 0,
                color: "gradient-green",
              },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="p-4 rounded-xl bg-white border border-border shadow-sm"
              >
                <div className={`h-2 w-8 rounded-full ${color} mb-3`} />
                <div className="text-2xl font-bold text-foreground font-sora">
                  {value}
                </div>
                <div className="text-xs text-foreground/50 font-jakarta mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Registrations */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <RegistrationsTable registrations={regsQuery.data ?? []} />
          </div>

          {/* Investor Leads */}
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">
            <InvestorLeadsTable leads={leadsQuery.data ?? []} />
          </div>
        </>
      )}
    </div>
  );
}

// ── Main Admin Page ───────────────────────────────────────────────────────────
export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/citycart-logo-transparent.dim_400x120.png"
                alt="CityCart logo"
                className="h-8 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <span className="text-sm text-foreground/40 font-jakarta">
                / Admin
              </span>
            </div>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-foreground/60 hover:text-foreground font-jakarta transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to site
            </a>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 max-w-7xl py-10">
        <AnimatePresence mode="wait">
          {!authenticated ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto mt-16"
            >
              <div className="text-center mb-10">
                <div className="h-16 w-16 rounded-2xl gradient-orange flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Lock className="h-8 w-8 text-white" aria-hidden="true" />
                </div>
                <h1 className="text-2xl font-bold text-foreground font-sora mb-2">
                  Admin Access
                </h1>
                <p className="text-foreground/50 font-jakarta text-sm">
                  Enter the admin password to view registrations and leads
                </p>
              </div>

              <form
                onSubmit={handleLogin}
                className="bg-white rounded-2xl shadow-xl border border-border p-8 space-y-5"
              >
                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-sm font-semibold text-foreground/80 mb-1.5 font-jakarta"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      className="w-full px-4 py-3 pr-12 rounded-xl border border-border bg-white text-foreground font-jakarta text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all"
                      placeholder="Enter admin password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground transition-colors"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-sm text-red-600 font-jakarta" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-base font-bold text-white gradient-orange shadow-lg hover:-translate-y-0.5 transition-all font-sora"
                >
                  Access Dashboard
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground font-sora">
                    Admin Dashboard
                  </h1>
                  <p className="text-foreground/50 font-jakarta text-sm mt-1">
                    CityCart — Registrations &amp; Investor Leads
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAuthenticated(false)}
                  className="text-sm text-foreground/50 hover:text-foreground font-jakarta transition-colors"
                >
                  Sign out
                </button>
              </div>

              <AdminDashboard password={password} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
