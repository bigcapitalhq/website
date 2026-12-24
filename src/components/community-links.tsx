import { externalLinks } from "@/constants/links";

interface CommunityLinksProps {
  stars: number | null;
  members: number | null;
  onClick?: () => void;
}

const starCountFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
  roundingMode: "trunc",
});

const memberCountFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const exactNumberFormatter = new Intl.NumberFormat("en-US");

const linkClassName =
  "inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/10 px-3.5 text-xs font-medium leading-none text-white/50 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white active:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-9 lg:flex-none";

export function CommunityLinks({
  stars,
  members,
  onClick,
}: CommunityLinksProps) {
  const githubLabel =
    stars === null
      ? "Star the Bigcapital repository on GitHub"
      : `Star the Bigcapital repository on GitHub (${exactNumberFormatter.format(stars)} stars)`;
  const discordLabel =
    members === null
      ? "Join the Bigcapital Discord server"
      : `Join the Bigcapital Discord server (about ${exactNumberFormatter.format(members)} members)`;

  return (
    <div className="flex gap-2">
      <a
        href={externalLinks.github}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label={githubLabel}
        className={linkClassName}
      >
        <GitHubIcon />
        <span className="tabular-nums">
          {stars === null
            ? "Star"
            : starCountFormatter.format(stars).toLowerCase()}
        </span>
      </a>
      <a
        href={externalLinks.discord}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label={discordLabel}
        title={discordLabel}
        className={linkClassName}
      >
        <DiscordIcon />
        <span className="tabular-nums">
          {members === null ? "Discord" : memberCountFormatter.format(members)}
        </span>
      </a>
    </div>
  );
}

function DiscordIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="size-5 shrink-0"
    >
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.93-1.51c-.21.38-.45.89-.62 1.29a18.4 18.4 0 0 0-5.54 0c-.17-.4-.42-.91-.63-1.29a19.8 19.8 0 0 0-4.93 1.51C.56 9.01-.28 13.53.14 18a19.8 19.8 0 0 0 6.05 3.06c.49-.66.92-1.37 1.27-2.13a12.9 12.9 0 0 1-2-1c.17-.12.33-.25.49-.38a14.2 14.2 0 0 0 12.1 0l.49.38a13 13 0 0 1-2 1c.36.76.79 1.47 1.27 2.13A19.8 19.8 0 0 0 23.86 18c.5-5.18-.85-9.68-3.54-13.63ZM8.01 15.3c-1.19 0-2.16-1.09-2.16-2.43s.95-2.43 2.16-2.43 2.18 1.1 2.16 2.43c0 1.34-.95 2.43-2.16 2.43Zm7.98 0c-1.19 0-2.16-1.09-2.16-2.43s.95-2.43 2.16-2.43 2.18 1.1 2.16 2.43c0 1.34-.95 2.43-2.16 2.43Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 98 96"
      aria-hidden="true"
      focusable="false"
      className="relative -top-px h-[18px] w-[18px] shrink-0"
    >
      <g clipPath="url(#clip0_730_27126)">
        <path
          d="M41.4395 69.3848C28.8066 67.8535 19.9062 58.7617 19.9062 46.9902C19.9062 42.2051 21.6289 37.0371 24.5 33.5918C23.2559 30.4336 23.4473 23.7344 24.8828 20.959C28.7109 20.4805 33.8789 22.4902 36.9414 25.2656C40.5781 24.1172 44.4062 23.543 49.0957 23.543C53.7852 23.543 57.6133 24.1172 61.0586 25.1699C64.0254 22.4902 69.2891 20.4805 73.1172 20.959C74.457 23.543 74.6484 30.2422 73.4043 33.4961C76.4668 37.1328 78.0937 42.0137 78.0937 46.9902C78.0937 58.7617 69.1934 67.6621 56.3691 69.2891C59.623 71.3945 61.8242 75.9883 61.8242 81.252L61.8242 91.2051C61.8242 94.0762 64.2168 95.7031 67.0879 94.5547C84.4102 87.9512 98 70.6289 98 49.1914C98 22.1074 75.9883 6.69539e-07 48.9043 4.309e-07C21.8203 1.92261e-07 -1.9479e-07 22.1074 -4.3343e-07 49.1914C-6.20631e-07 70.4375 13.4941 88.0469 31.6777 94.6504C34.2617 95.6074 36.75 93.8848 36.75 91.3008L36.75 83.6445C35.4102 84.2188 33.6875 84.6016 32.1562 84.6016C25.8398 84.6016 22.1074 81.1563 19.4277 74.7441C18.375 72.1602 17.2266 70.6289 15.0254 70.3418C13.877 70.2461 13.4941 69.7676 13.4941 69.1934C13.4941 68.0449 15.4082 67.1836 17.3223 67.1836C20.0977 67.1836 22.4902 68.9063 24.9785 72.4473C26.8926 75.2227 28.9023 76.4668 31.2949 76.4668C33.6875 76.4668 35.2187 75.6055 37.4199 73.4043C39.0469 71.7773 40.291 70.3418 41.4395 69.3848Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_730_27126">
          <rect width="98" height="96" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

