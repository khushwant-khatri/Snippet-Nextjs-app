import { db } from "@/db";
import { notFound } from "next/navigation";
import SnippetEditForm from "@/components/snippetEditForm";

interface SnippetEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

const SnippetEditPage = async ({ params }: SnippetEditPageProps) => {
  const { id } = await params;

  const snippet = await db.snippet.findFirst({
    where: { id: parseInt(id) },
  });

  if (!snippet) {
    return notFound();
  }

  return (
    <div>
      <SnippetEditForm snippet={snippet} />
    </div>
  );
};

export default SnippetEditPage;
