import { cacheLife } from "next/cache";
import { discordInviteCode } from "@/constants/links";

const inviteApiUrl = `https://discord.com/api/v10/invites/${discordInviteCode}?with_counts=true`;

export async function getDiscordMemberCount(): Promise<number | null> {
  "use cache";
  cacheLife("hours");

  try {
    const response = await fetch(inviteApiUrl, {
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) return null;

    const invite: { approximate_member_count?: unknown } = await response.json();
    const members = invite.approximate_member_count;

    return typeof members === "number" &&
      Number.isSafeInteger(members) &&
      members >= 0
      ? members
      : null;
  } catch {
    return null;
  }
}
