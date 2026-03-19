import Link from "next/link";
import { getRecentLeads } from "@/lib/demo-db";

export const dynamic = "force-dynamic";

export default async function DemoLeadsPage() {
  const leads = getRecentLeads(20);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 pb-20 pt-14 md:px-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-4xl font-semibold text-white">Leads Demo</h1>
        <Link href="/" className="text-sm font-semibold text-[#fdba74] hover:text-white">
          Back to home
        </Link>
      </div>

      <p className="mb-6 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
        Database connected. Total recent leads: {leads.length}
      </p>

      <div className="overflow-x-auto rounded-2xl border border-white/15 bg-white/[0.03]">
        <table className="min-w-full text-left text-sm text-white/85">
          <thead className="border-b border-white/15 bg-white/[0.04]">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-white/10 align-top">
                <td className="px-4 py-3">{lead.name}</td>
                <td className="px-4 py-3">{lead.email}</td>
                <td className="px-4 py-3">{lead.message}</td>
                <td className="px-4 py-3">{new Date(lead.createdAt).toLocaleString()}</td>
              </tr>
            ))}
            {leads.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-white/60" colSpan={4}>
                  No leads yet. Submit the contact form on home page to create one.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </main>
  );
}
