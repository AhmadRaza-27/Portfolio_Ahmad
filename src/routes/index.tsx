import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Ahmad Raza — Full Stack Developer" },
      { name: "description", content: "Portfolio of Ahmad Raza, Full Stack Developer based in Karachi. MERN stack, scalable web applications, available for new roles." },
      { property: "og:title", content: "Ahmad Raza — Full Stack Developer" },
      { property: "og:description", content: "MERN stack developer building scalable, production-grade web applications." },
    ],
  }),
});
