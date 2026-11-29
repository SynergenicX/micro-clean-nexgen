import type { MetadataRoute } from "next";

/** Web app manifest: name, colours and icons for "Add to Home Screen". */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NexGen Robotics",
    short_name: "NexGen",
    description:
      "Autonomous hygiene robotics, air quality and building intelligence for healthier buildings.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#133930",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
