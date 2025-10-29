import { Ninetailed } from "@ninetailed/experience.js";

export default defineNuxtPlugin({
  name: "ninetailed",
  async setup() {
    const client = new Ninetailed({
      clientId: "anApiKey",
      environment: "main",
    });
    return {
      provide: {
        ninetailed: client,
      },
    };
  },
});
