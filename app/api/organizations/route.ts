import { NextResponse } from "next/server";
import { requireSupabase } from "@/lib/supabaseClient";
import { starterOrganizations } from "@/lib/seedData";

export async function GET(request: Request) {
  const supabase = requireSupabase();
  const url = new URL(request.url);
  const search = url.searchParams.get("search") ?? "";
  const ownership = url.searchParams.get("ownership") ?? "";
  const confidence = url.searchParams.get("confidence") ?? "";
  const score = url.searchParams.get("score") ?? "";
  const industry = url.searchParams.get("industry") ?? "";
  const pill = url.searchParams.get("pill") ?? "";

  let query = supabase.from("organizations").select("*");

  if (search) {
    const filter = `%${search}%`;
    query = query.or(
      `company.ilike.${filter},industry.ilike.${filter},sector.ilike.${filter},contact.ilike.${filter},role.ilike.${filter}`
    );
  }

  if (ownership) {
    query = query.eq("ownership", ownership);
  }
  if (confidence) {
    query = query.eq("confidence", confidence);
  }
  if (industry) {
    query = query.eq("industry", industry);
  }
  if (score) {
    const minimum = Number(score);
    if (!Number.isNaN(minimum)) {
      query = query.gte("score", minimum);
    }
  }

  if (pill) {
    switch (pill) {
      case "pe_backed":
        query = query.eq("pe_backed", true);
        break;
      case "hot":
        query = query.gte("score", 85);
        break;
      case "founder_led":
        query = query.eq("founder_led", true);
        break;
      case "acquisition":
        query = query.eq("acquisition", true);
        break;
      case "gta":
        query = query.eq("gta", true);
        break;
      default:
        break;
    }
  }

  try {
    const { data, error } = await query.order("score", { ascending: false });
    if (error) {
      console.error("/api/organizations GET error:", error);
      // Fallback to local seed data when Supabase query fails
      return NextResponse.json(starterOrganizations, { status: 200 });
    }
    return NextResponse.json(data || []);
  } catch (e) {
    console.error("/api/organizations GET exception:", e);
    return NextResponse.json(starterOrganizations, { status: 200 });
  }
}

export async function POST(request: Request) {
  const supabase = requireSupabase();
  const body = await request.json();
  const values = {
    ...body,
    signal_types: Array.isArray(body.signal_types) ? body.signal_types : [],
    signals: Array.isArray(body.signals) ? body.signals : [],
    pipeline_status: body.pipeline_status ?? "new",
    created_at: new Date().toISOString(),
  };
  const { data, error } = await supabase.from("organizations").insert(values).select().single();
  if (error) {
    console.error("/api/organizations POST error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data, { status: 201 });
}
