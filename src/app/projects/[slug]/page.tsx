import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { CONCEPT_PROJECTS, getConceptProjectBySlug } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CONCEPT_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getConceptProjectBySlug(slug);

  if (!project) {
    return {
      title: "Concept Study Not Found",
    };
  }

  return {
    title: project.metaTitle,
    description: project.metaDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getConceptProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = CONCEPT_PROJECTS.filter(
    (p) => p.slug !== project.slug,
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F4EC] text-[#252724]">
      <Navbar />
      <main className="flex-1">
        <ProjectDetail project={project} otherProjects={otherProjects} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
