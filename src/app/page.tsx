import { db } from "@/db";
import Link from "next/link";

// For Dynamic route
// export const dynamic = "force-dynamic";

const Home = async () => {
  const snippets = await db.snippet.findMany();

  const renderedSnippets = snippets.map((snippet) => {
    return (
      <Link
        href={`snippets/${snippet.id}`}
        key={snippet.id}
        className="flex justify-between items-center border rounded p-2"
      >
        <div> {snippet.title}</div>
        <div>View</div>
      </Link>
    );
  });
  return (
    <div>
      <div className="flex m-2 justify-between items-center">
        <h1 className=" text-xl font-bold">Snippets</h1>
        <Link href="/snippets/new" className="border rounded p-2">
          New
        </Link>
      </div>
      <div className=" flex flex-col gap-2">{renderedSnippets}</div>
    </div>
  );
};

export default Home;
