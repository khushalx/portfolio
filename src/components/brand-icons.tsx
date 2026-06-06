type BrandIconProps = {
  size?: number;
  className?: string;
};

export function GithubIcon({ size = 16, className }: BrandIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.3-5.27-1.29-5.27-5.7 0-1.26.45-2.3 1.18-3.1-.12-.29-.51-1.47.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.76.12 3.05.73.8 1.17 1.84 1.17 3.1 0 4.43-2.7 5.4-5.28 5.69.42.36.78 1.06.78 2.15v3.19c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 16, className }: BrandIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M5.34 7.5A2.17 2.17 0 1 0 5.33 3.16 2.17 2.17 0 0 0 5.34 7.5ZM3.47 20.84h3.74V9.17H3.47v11.67ZM9.5 9.17v11.67h3.74v-6.5c0-1.71.32-3.37 2.44-3.37 2.1 0 2.12 1.96 2.12 3.48v6.39h3.74v-7.2c0-3.54-.76-6.26-4.9-6.26a4.3 4.3 0 0 0-3.88 2.13h-.05V9.17H9.5Z" />
    </svg>
  );
}
