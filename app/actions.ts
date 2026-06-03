
"use client";

import z from "zod";

import { api } from "@/convex/_generated/api";
import { fetchMutation } from "convex/nextjs";
import { authClient } from "@/lib/auth-client";
import { postSchema } from "./schemas/blog";

export async function createBlogAction(values: z.infer<typeof postSchema>) {
  const parsed = postSchema.safeParse(values);
  if (!parsed.success) {
    throw new Error("something is wrong with the write");
  }

  const response = await authClient.convex.token({ fetchOptions: { throw: false } });
  const token = response.data?.token;
  if (!token) {
    throw new Error("Unable to fetch auth token");
  }

  await fetchMutation(
    api.post.createPost,
    {
      body: parsed.data.contain,
      title: parsed.data.title,
    },
    { token }
  );
}

