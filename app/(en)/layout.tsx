import RootShell from "@/app/RootShell";
import { getMetadata } from "@/data/i18n";

export const metadata = getMetadata("en");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
