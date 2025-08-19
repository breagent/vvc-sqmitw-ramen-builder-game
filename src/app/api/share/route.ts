import { NextRequest, NextResponse } from "next/server";

// Generate a shareable link for a bowl
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { bowlId, bowlName } = body;

    if (!bowlId) {
      return NextResponse.json(
        { error: "Bowl ID is required" },
        { status: 400 }
      );
    }

    // Generate share code (in production, this would be stored in database)
    const shareCode = Math.random().toString(36).substr(2, 9);
    
    // Get the base URL from environment or request
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 
                   `${request.headers.get("x-forwarded-proto") || "http"}://${request.headers.get("host")}`;
    
    const shareUrl = `${baseUrl}/gallery/${bowlId}?share=${shareCode}`;
    
    // Generate social sharing URLs
    const socialLinks = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `Check out my ramen creation "${bowlName || "Amazing Ramen Bowl"}" on Ramen Builder!`
      )}&url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(
        `Check out my ramen creation on Ramen Builder: ${shareUrl}`
      )}`,
      email: `mailto:?subject=${encodeURIComponent(
        "Check out my Ramen Creation!"
      )}&body=${encodeURIComponent(
        `I just created an amazing ramen bowl on Ramen Builder! Check it out: ${shareUrl}`
      )}`
    };

    return NextResponse.json({
      shareUrl,
      shareCode,
      socialLinks,
      message: "Share link generated successfully"
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate share link" },
      { status: 500 }
    );
  }
}

// GET /api/share - Get share statistics
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const shareCode = searchParams.get("code");

    if (!shareCode) {
      return NextResponse.json(
        { error: "Share code is required" },
        { status: 400 }
      );
    }

    // Mock share statistics (would be from database in production)
    const stats = {
      views: Math.floor(Math.random() * 1000),
      clicks: Math.floor(Math.random() * 100),
      shares: Math.floor(Math.random() * 50),
      createdAt: new Date().toISOString()
    };

    return NextResponse.json({
      shareCode,
      stats,
      message: "Share statistics retrieved successfully"
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to get share statistics" },
      { status: 500 }
    );
  }
}