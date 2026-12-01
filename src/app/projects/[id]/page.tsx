import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectDetailView } from "@/components/project-detail-view";
import { dictionary } from "@/i18n/dictionary";

export function generateStaticParams() {
  return dictionary.zh.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = dictionary.zh.projects.find((p) => p.id === id);
  if (!project) {
    return { title: "Project Not Found — LK.PORTFOLIO" };
  }
  return {
    title: `${project.title} — LK.PORTFOLIO`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exists = dictionary.zh.projects.some((p) => p.id === id);
  if (!exists) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ProjectDetailView projectId={id} />
      </main>
      <Footer />
    </div>
  );
}
