import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!supabase) {
    console.error("/api/organizations/[id] PATCH error: Supabase not configured");
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 500 });
  }
  const { id } = await context.params;
  const body = await request.json();
  const updates: Record<string, any> = {};
  if (body.pipeline_status) updates.pipeline_status = body.pipeline_status;
  if (body.notes !== undefined) updates.notes = body.notes;

  const { data, error } = await supabase
    .from("organizations")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("/api/organizations/[id] PATCH error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}
