import { notFound, permanentRedirect } from "next/navigation";
import { getProjectBySlug } from "../../content/portfolio";

interface ProjectPageProps { params: Promise<{ slug: string }> }

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  permanentRedirect(`/#work-${project.slug}`);
}
