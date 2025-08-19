import { NextRequest, NextResponse } from "next/server";

// Mock data (would be database in production)
const bowls: Record<string, any> = {
  "1": {
    id: "1",
    name: "Midnight Miso Madness",
    description: "A dark and mysterious miso blend with coffee undertones",
    creator: "RamenRebel",
    creatorId: "user1",
    broth: "miso",
    noodles: "thick_chewy",
    toppings: ["chashu", "ajitama", "nori", "coffee"],
    votes: { up: 342, down: 12 },
    createdAt: new Date("2024-01-15").toISOString(),
    trending: true,
  },
};

// GET /api/bowls/[id] - Get a specific bowl by ID
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const params = await context.params;
    const bowl = bowls[params.id];

    if (!bowl) {
      return NextResponse.json({ error: "Bowl not found" }, { status: 404 });
    }

    return NextResponse.json(bowl);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch bowl" },
      { status: 500 },
    );
  }
}

// PUT /api/bowls/[id] - Update a bowl
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const params = await context.params;
    const bowl = bowls[params.id];

    if (!bowl) {
      return NextResponse.json({ error: "Bowl not found" }, { status: 404 });
    }

    const body = await request.json();

    // Update bowl properties
    const updatedBowl = {
      ...bowl,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    // Update in mock database
    bowls[params.id] = updatedBowl;

    return NextResponse.json({
      message: "Bowl updated successfully",
      bowl: updatedBowl,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update bowl" },
      { status: 500 },
    );
  }
}

// DELETE /api/bowls/[id] - Delete a bowl
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const params = await context.params;
    const bowl = bowls[params.id];

    if (!bowl) {
      return NextResponse.json({ error: "Bowl not found" }, { status: 404 });
    }

    // Delete from mock database
    delete bowls[params.id];

    return NextResponse.json({
      message: "Bowl deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete bowl" },
      { status: 500 },
    );
  }
}
