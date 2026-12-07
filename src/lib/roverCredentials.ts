import { cityConfig } from "@/lib/site";

/**
 * Verified public Rover line. Review count is not part of this line.
 * Update the pieces in cityConfig, then keep this sentence as the public form.
 */
export const roverCredentialsLine = cityConfig.rover.starSitter
  ? `${cityConfig.rover.rating} on Rover · Star Sitter · ${cityConfig.trustSignals.repeatClients} repeat clients`
  : `${cityConfig.rover.rating} on Rover · ${cityConfig.trustSignals.repeatClients} repeat clients`;

/** Compact chips for trust strips when a structured list is preferred. */
export function roverCredentialChips(): string[] {
  const chips = [`${cityConfig.rover.rating} on Rover`];
  if (cityConfig.rover.starSitter) chips.push("Star Sitter");
  chips.push(`${cityConfig.trustSignals.repeatClients} repeat clients`);
  return chips;
}
