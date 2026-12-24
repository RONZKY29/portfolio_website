import type { Metadata } from "next";
import OpsPilotClient from "@/components/OpsPilotClient";

export const metadata: Metadata = {
  title: "OpsPilot AI — agent operations command center",
  description:
    "Real AI agents with a genuine tool-execution loop: task delegation, persistent memory, approval checkpoints and downloadable deliverables over a sandboxed business.",
};

export default function OpsPilotPage() {
  return <OpsPilotClient />;
}
