import { metadataFor, RootHtml } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = metadataFor("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="en">{children}</RootHtml>;
}
