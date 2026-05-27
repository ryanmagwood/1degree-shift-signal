import { NextResponse } from "next/server";
import { requireSupabase } from "@/lib/supabaseClient";
import { starterOrganizations } from "@/lib/seedData";

export async function GET() {
  const supabase = requireSupabase();
  try {
    const { data, error } = await supabase
      .from("organizations")
      .select("id,score,pe_backed,pipeline_status,contact,first_name");
    if (error) {
      console.error("/api/stats GET error:", error);
      // Fallback to local seed data
      const organizations = starterOrganizations;
      const total = organizations.length;
      const highPriority = organizations.filter((org) => org.score >= 85).length;
      const peBacked = organizations.filter((org) => org.pe_backed).length;
      const namedContacts = organizations.filter((org) => org.contact && org.first_name).length;
      const avgScore = total ? Math.round(organizations.reduce((sum, org) => sum + (org.score ?? 0), 0) / total) : 0;
      const outreachReady = organizations.filter((org) => org.pipeline_status === "outreach").length;
      return NextResponse.json({ total, highPriority, peBacked, namedContacts, avgScore, outreachReady });
    }
    const organizations = data || [];
    const total = organizations.length;
    const highPriority = organizations.filter((org) => org.score >= 85).length;
    const peBacked = organizations.filter((org) => org.pe_backed).length;
    const namedContacts = organizations.filter((org) => org.contact && org.first_name).length;
    const avgScore = total ? Math.round(organizations.reduce((sum, org) => sum + (org.score ?? 0), 0) / total) : 0;
    const outreachReady = organizations.filter((org) => org.pipeline_status === "outreach").length;
    return NextResponse.json({ total, highPriority, peBacked, namedContacts, avgScore, outreachReady });
  } catch (e) {
    console.error("/api/stats GET exception:", e);
    const organizations = starterOrganizations;
    const total = organizations.length;
    const highPriority = organizations.filter((org) => org.score >= 85).length;
    const peBacked = organizations.filter((org) => org.pe_backed).length;
    const namedContacts = organizations.filter((org) => org.contact && org.first_name).length;
    const avgScore = total ? Math.round(organizations.reduce((sum, org) => sum + (org.score ?? 0), 0) / total) : 0;
    const outreachReady = organizations.filter((org) => org.pipeline_status === "outreach").length;
    return NextResponse.json({ total, highPriority, peBacked, namedContacts, avgScore, outreachReady });
  }
  const total = organizations.length;
  const highPriority = organizations.filter((org) => org.score >= 85).length;
  const peBacked = organizations.filter((org) => org.pe_backed).length;
  const namedContacts = organizations.filter((org) => org.contact && org.first_name).length;
  const avgScore = total ? Math.round(organizations.reduce((sum, org) => sum + (org.score ?? 0), 0) / total) : 0;
  const outreachReady = organizations.filter((org) => org.pipeline_status === "outreach").length;

  return NextResponse.json({ total, highPriority, peBacked, namedContacts, avgScore, outreachReady });
}
