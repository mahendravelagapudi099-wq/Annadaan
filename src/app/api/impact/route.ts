import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({
      source: "demo",
      mealsSaved: 1568,
      donationsCompleted: 43,
      partnersJoined: 21,
    });
  }

  const { data, error } = await supabase.rpc("get_public_impact_stats");
  if (error || !data) {
    return NextResponse.json(
      { error: error?.message ?? "Failed to load impact stats" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    source: "supabase",
    mealsSaved: Number(data.meals_saved ?? 0),
    donationsCompleted: Number(data.donations_completed ?? 0),
    partnersJoined: Number(data.partners_joined ?? 0),
  });
}
