import { notFound } from "next/navigation";
import { db } from "@/db";
import Link from "next/link";
import { deleteSnippet } from "@/actions";

interface SnippetShowPageProps {
  params: Promise<{
    id: string;
  }>;
}

const SnippetShowPage = async (props: SnippetShowPageProps) => {
  const params = await props.params;

  await new Promise<void>((r) => setTimeout(r, 2000));

  const snippet = await db.snippet.findFirst({
    where: { id: parseInt(params.id) },
  });

  if (!snippet) {
    return notFound();
  }

  const deleteActionSnippet = deleteSnippet.bind(null, snippet.id);

  return (
    <div>
      <div className="flex m-4 justify-between items-center">
        <h1 className="text-xl font-bold">{snippet.title}</h1>

        <div className="flex gap-4">
          <Link
            href={`/snippets/${snippet.id}/edit`}
            className="p-2 border rounded"
          >
            Edit
          </Link>
          <form action={deleteActionSnippet}>
            {" "}
            <button className="p-2 border rounded">Delete</button>
          </form>
        </div>
      </div>

      <pre className="p-3 border rounded bg-gray-200 border-gray-200">
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
};
export default SnippetShowPage;

export const generateStaticParams = async () => {
  const snippets = await db.snippet.findMany();

  return snippets.map((snippet) => {
    return {
      id: snippet.id.toString(),
    };
  });
};
