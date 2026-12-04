import Image from 'next/image';

interface LogoProps {
  label: string;
  size?: number;
  className?: string;
}

export default function Logo({ label, size = 24, className }: LogoProps) {
  return (
    <Image
      src="/zoxide-logo.svg"
      alt={label}
      width={Math.round(size * 286 / 64)}
      height={size}
      className={`h-auto max-w-full ${className ?? ''}`}
      priority
    />
  );
}

