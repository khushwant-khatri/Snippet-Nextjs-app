"use server";

import { db } from "@/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const editSnippet = async (id: number, code: string) => {
  await db.snippet.update({
    where: { id },
    data: { code },
  });
  revalidatePath(`/snippets/${id}`); // for caching 🔥 IMPORTANT
  redirect(`/snippets/${id}`);
};

export const deleteSnippet = async (id: number) => {
  await db.snippet.delete({
    where: { id },
  });

  revalidatePath("/"); // 🔥 IMPORTANT

  redirect("/");
};

export const createSnippet = async (
  formState: { message: string },
  formData: FormData
) => {
  // this need to be a server action
  //   "use server";

  try {
    // check the user's input and make sure they are valid
    const title = formData.get("title");
    const code = formData.get("code");

    if (typeof title !== "string" || title.length < 3) {
      return {
        message: "Title must be longer",
      };
    }
    if (typeof code !== "string" || code.length < 10) {
      return {
        message: "Code must be longer",
      };
    }

    //   create a new record in the database
    await db.snippet.create({
      data: {
        title,
        code,
      },
    });

    // throw new Error("Failed to save to database");
  } catch (err: unknown) {
    if (err instanceof Error) {
      return {
        message: err.message,
      };
    } else {
      return {
        message: "Something Went Wrong...",
      };
    }
  }
  revalidatePath("/"); // 🔥 IMPORTANT

  // redirect the user back to the root route
  redirect("/");
};
