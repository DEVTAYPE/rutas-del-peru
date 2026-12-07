import { cn } from "@/lib/cn";

export default function Divider({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <hr
      className={cn("h-px w-full border-0", tone === "dark" ? "bg-border-inverse" : "bg-border", className)}
    />
  );
}
