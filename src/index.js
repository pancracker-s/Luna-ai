export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const prompt = url.searchParams.get("prompt") || "Luna avatar: young woman, long black hair with purple highlights, violet eyes, gothic-cute jewelry, heart hairpin, purple lighting, TikTok portrait, 9:16";

    // Generate image via Workers AI
    const result = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", {
      prompt: prompt,
      steps: 4
    });

    return new Response(result.image, {
      headers: { "content-type": "image/jpeg" }
    });
  },
};
