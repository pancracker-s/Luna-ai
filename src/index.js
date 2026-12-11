export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const prompt = url.searchParams.get("prompt") ||
      "Luna: beautiful young woman avatar, long black hair with purple highlights, violet eyes, soft smile, gothic-cute jewelry with hearts and crosses, black lace outfit, purple moody lighting, portrait, vertical 9:16, high quality, detailed";

    try {
      const result = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", {
        prompt: prompt,
        steps: 8,
        width: 768,
        height: 1344
      });

      return new Response(result.image, {
        headers: { "content-type": "image/jpeg" }
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: String(e) }), {
        headers: { "content-type": "application/json" },
        status: 500
      });
    }
  },
};
