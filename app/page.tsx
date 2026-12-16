import PortfolioPage from "@/components/portfolio-page";
import { getPublishedProjects } from "@/lib/projects";
export const dynamic = "force-dynamic";
export default async function Page() {
  const projects = await getPublishedProjects();
  return <PortfolioPage projects={projects} />;
}
