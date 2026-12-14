import Link from "next/link";
import { footerContent, type FooterLink } from "@/constants/footer";

export function Footer() {
  return (
    <footer className="w-full container-px py-10 text-[14px] md:px-6 lg:px-8">
      <nav aria-label={footerContent.ariaLabel}>
        <div className="grid grid-cols-4 gap-x-6 gap-y-6 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-12">
          {footerContent.groups.map((group) => (
            <div key={group.title} className="col-span-2">
              <h3 className="my-3 text-[14px] font-medium leading-5 text-[#ededed]">
                {group.title}
              </h3>

              <ul className="m-0 list-none p-0">
                {group.links.map((link) => (
                  <li key={link.label} className="py-0.5 leading-5">
                    <FooterAnchor link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <p className="mt-10 text-[12px] leading-5 text-white/35">
        {footerContent.copyright}
      </p>
    </footer>
  );
}

function FooterAnchor({ link }: { link: FooterLink }) {
  const className =
    "block w-fit rounded-sm p-0.5 -ml-0.5 text-[#a1a1a1] transition-colors duration-100 hover:text-[#ededed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  if (link.href.startsWith("http")) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} prefetch={false} className={className}>
      {link.label}
    </Link>
  );
}
