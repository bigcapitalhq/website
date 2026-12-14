import type { NavItem } from "@/constants/navigation";

interface AccountActionProps {
  action: NavItem;
  className: string;
  onClick?: () => void;
}

export function AccountAction({
  action,
  className,
  onClick,
}: AccountActionProps) {
  return (
    <a href={action.href} onClick={onClick} className={className}>
      {action.label}
    </a>
  );
}
