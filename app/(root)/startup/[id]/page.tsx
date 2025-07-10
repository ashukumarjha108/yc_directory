import { Suspense } from "react";
import { client } from "@/sanity/lib/client";
import {
  PLAYLIST_BY_SLUG_QUERY,
  STARTUP_BY_ID_QUERY,
} from "@/sanity/lib/queries";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

import markdownit from "markdown-it";
import { Skeleton } from "@/components/ui/skeleton";
import View from "@/components/View";
import StartupCard, { StartupTypeCard } from "@/components/StartupCard";
import "@/app/globals.css";

const md = markdownit();

export const experimental_ppr = true;

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const id = (await params).id;

  const [post, { select: editorPosts }] = await Promise.all([
    client.fetch(STARTUP_BY_ID_QUERY, { id }),
    client.fetch(PLAYLIST_BY_SLUG_QUERY, {
      slug: "editor-picks-new",
    }),
  ]);

  if (!post) return notFound();

  const parsedContent = md.render(post?.pitch || "");

  return (
    <>
      <section className="hero">
        <p className="hero-tag">{formatDate(post?._createdAt)}</p>

        <h1 className="section-title">{post.title}</h1>
        <p className="sub-heading">{post.description}</p>
      </section>

      <section className="section">
        <img
          src={post.image}
          alt="thumbnail"
          className="startup-card-image"
        />

        <div className="container">
          <div className="startup-card-footer">
            <Link href={`/user/${post.author?._id}`} className="startup-card-author">
              <Image
                src={post.author.image}
                alt="avatar"
                width={64}
                height={64}
                className="author-avatar"
              />
              <div>
                <p className="author-name">{post.author.name}</p>
                <p className="startup-card-desc">@{post.author.username}</p>
              </div>
            </Link>

            <p className="category-tag">{post.category}</p>
          </div>

          <h3 className="startup-card-title">Pitch Details</h3>

          {parsedContent ? (
            <article
              className="parsed-markdown"
              dangerouslySetInnerHTML={{ __html: parsedContent }}
            />
          ) : (
            <p className="no-result">No details provided</p>
          )}
        </div>

        <hr className="divider" />

        {editorPosts?.length > 0 && (
          <div className="container">
            <p className="section-title">Editor Picks</p>
            <ul className="card-grid">
              {editorPosts.map((post: StartupTypeCard, i: number) => (
                <StartupCard key={i} post={post} />
              ))}
            </ul>
          </div>
        )}

        <Suspense fallback={<Skeleton className="view-skeleton" />}>
          <View id={id} />
        </Suspense>
      </section>
    </>
  );
};

export default Page;
