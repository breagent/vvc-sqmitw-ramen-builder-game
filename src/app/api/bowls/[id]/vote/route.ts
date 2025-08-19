import { NextRequest, NextResponse } from "next/server";

// Mock vote storage (would be database in production)
const votes: Record<
  string,
  { up: number; down: number; userVotes: Record<string, "up" | "down"> }
> = {
  "1": {
    up: 342,
    down: 12,
    userVotes: {},
  },
};

// POST /api/bowls/[id]/vote - Vote on a bowl
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const params = await context.params;
    const body = await request.json();
    const { voteType, userId } = body;

    // Validate vote type
    if (!voteType || !["up", "down"].includes(voteType)) {
      return NextResponse.json(
        { error: "Invalid vote type. Must be 'up' or 'down'" },
        { status: 400 },
      );
    }

    // Initialize votes for bowl if not exists
    if (!votes[params.id]) {
      votes[params.id] = {
        up: 0,
        down: 0,
        userVotes: {},
      };
    }

    const bowlVotes = votes[params.id];
    const previousVote = bowlVotes.userVotes[userId];

    // Remove previous vote if exists
    if (previousVote) {
      if (previousVote === "up") {
        bowlVotes.up--;
      } else if (previousVote === "down") {
        bowlVotes.down--;
      }
    }

    // Add new vote
    if (voteType === "up") {
      bowlVotes.up++;
    } else if (voteType === "down") {
      bowlVotes.down--;
    }

    bowlVotes.userVotes[userId] = voteType as "up" | "down";

    return NextResponse.json({
      message: "Vote recorded successfully",
      votes: {
        up: bowlVotes.up,
        down: bowlVotes.down,
      },
      userVote: voteType,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to record vote" },
      { status: 500 },
    );
  }
}

// GET /api/bowls/[id]/vote - Get vote counts
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const params = await context.params;
    const bowlVotes = votes[params.id];

    if (!bowlVotes) {
      return NextResponse.json({
        up: 0,
        down: 0,
      });
    }

    return NextResponse.json({
      up: bowlVotes.up,
      down: bowlVotes.down,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch votes" },
      { status: 500 },
    );
  }
}
