export default {
  async fetch(request) {
    return new Response(JSON.stringify({
      message: "Luna is alive 💜",
      status: "hello from the itel empire"
    }), {
      headers: { "content-type": "application/json" }
    });
  },
};
