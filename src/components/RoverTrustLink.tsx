import { cityConfig } from "@/lib/site";
import { roverCredentialsLine } from "@/lib/roverCredentials";
import { cn } from "@/lib/utils";

/** Verified Rover line, linked to the profile. */
export function RoverTrustLink({ className }: { className?: string }) {
  return (
    <a
      href={cityConfig.rover.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("underline decoration-current/40 underline-offset-4 hover:decoration-current", className)}
    >
      {roverCredentialsLine}
    </a>
  );
}
