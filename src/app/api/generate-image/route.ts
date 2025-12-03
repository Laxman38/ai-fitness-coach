import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    console.log("Fetching image for:", prompt);

    // Using Unsplash API for high-quality stock photos
    // This is more reliable and doesn't require special API access
    const unsplashAccessKey = process.env.UNSPLASH_ACCESS_KEY || 'demo'; // demo key for testing
    
    const searchQuery = encodeURIComponent(prompt);
    const unsplashUrl = `https://api.unsplash.com/search/photos?query=${searchQuery}&per_page=1&orientation=landscape`;

    const response = await fetch(unsplashUrl, {
      headers: {
        'Authorization': `Client-ID ${unsplashAccessKey}`
      }
    });

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      // Fallback to a generic fitness/food image
      const fallbackQuery = prompt.toLowerCase().includes('food') || 
                            prompt.toLowerCase().includes('meal') || 
                            prompt.toLowerCase().includes('diet') 
                            ? 'healthy food' 
                            : 'fitness exercise';
      
      const fallbackUrl = `https://api.unsplash.com/search/photos?query=${fallbackQuery}&per_page=1&orientation=landscape`;
      const fallbackResponse = await fetch(fallbackUrl, {
        headers: {
          'Authorization': `Client-ID ${unsplashAccessKey}`
        }
      });
      
      const fallbackData = await fallbackResponse.json();
      if (fallbackData.results && fallbackData.results.length > 0) {
        return NextResponse.json({
          image: fallbackData.results[0].urls.regular,
          prompt: prompt,
          photographer: fallbackData.results[0].user.name,
          photographerUrl: fallbackData.results[0].user.links.html
        });
      }
      
      throw new Error("No images found");
    }

    const photo = data.results[0];

    console.log("Image fetched successfully from Unsplash");

    return NextResponse.json({
      image: photo.urls.regular,
      prompt: prompt,
      photographer: photo.user.name,
      photographerUrl: photo.user.links.html
    });
  } catch (error: any) {
    console.error("Image fetch error:", error);
    console.error("Error message:", error.message);
    
    return NextResponse.json(
      { 
        error: error.message || "Failed to fetch image",
        details: "Using Unsplash API for stock photos. Add UNSPLASH_ACCESS_KEY to env for better results."
      },
      { status: 500 }
    );
  }
}
