import type { ComponentType } from "react";

type SocialLinkProps = {
  label: string;
  href: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  primary?: boolean;
};

export function SocialLink({
  label,
  href,
  icon: Icon,
  primary = false,
}: SocialLinkProps) {
  const external = href.startsWith("http");

  return (
    <a
      className={primary ? "button-primary" : "button-secondary"}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <Icon size={15} />
      {label}
    </a>
  );
}
