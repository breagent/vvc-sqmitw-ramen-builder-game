import { NextRequest, NextResponse } from "next/server";

// Mock data store (in production, this would be a database)
const bowls = [
  {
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
    trending: true
  },
  {
    id: "2",
    name: "Tropical Tonkotsu Paradise",
    description: "Creamy tonkotsu meets tropical vibes",
    creator: "NoodleNinja",
    creatorId: "user2",
    broth: "tonkotsu",
    noodles: "medium_wavy",
    toppings: ["chashu", "pineapple", "coconut"],
    votes: { up: 287, down: 23 },
    createdAt: new Date("2024-01-14").toISOString(),
    trending: false
  }
];

// GET /api/bowls - Get all bowls with optional filtering
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sortBy = searchParams.get("sortBy") || "trending";
    const filter = searchParams.get("filter");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    let filteredBowls = [...bowls];

    // Apply filters
    if (filter === "trending") {
      filteredBowls = filteredBowls.filter(bowl => bowl.trending);
    } else if (filter === "vegetarian") {
      // Filter for vegetarian bowls (no meat toppings)
      filteredBowls = filteredBowls.filter(bowl => 
        !bowl.toppings.some(t => ["chashu", "chicken", "pork"].includes(t))
      );
    }

    // Apply sorting
    if (sortBy === "new") {
      filteredBowls.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sortBy === "top") {
      filteredBowls.sort((a, b) => b.votes.up - a.votes.up);
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedBowls = filteredBowls.slice(startIndex, endIndex);

    return NextResponse.json({
      bowls: paginatedBowls,
      total: filteredBowls.length,
      page,
      totalPages: Math.ceil(filteredBowls.length / limit)
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch bowls" },
      { status: 500 }
    );
  }
}

// POST /api/bowls - Create a new bowl
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.broth || !body.noodles || !body.toppings) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create new bowl
    const newBowl = {
      id: Math.random().toString(36).substr(2, 9),
      name: body.name,
      description: body.description || "",
      creator: body.creator || "Anonymous",
      creatorId: body.creatorId || "anonymous",
      broth: body.broth,
      noodles: body.noodles,
      toppings: body.toppings,
      votes: { up: 0, down: 0 },
      createdAt: new Date().toISOString(),
      trending: false
    };

    // Add to mock database
    bowls.push(newBowl);

    return NextResponse.json(
      { 
        message: "Bowl created successfully",
        bowl: newBowl 
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create bowl" },
      { status: 500 }
    );
  }
}