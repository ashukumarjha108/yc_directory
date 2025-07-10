import { cn, formatDate } from "@/lib/utils";
import { EyeIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Author, Startup } from "@/sanity/types";
import { Skeleton } from "@/components/ui/skeleton";
import "@/app/globals.css"; // Ensure you have a global CSS file for styles

export type StartupTypeCard = Omit<Startup, "author"> & { author?: Author };

const StartupCard = ({ post }: { post: StartupTypeCard }) => {
  const {
    _createdAt,
    views,
    author,
    title,
    category,
    _id,
    image,
    description,
  } = post;

  return (
    <li className="startup-card">
      <div className="startup-card-header">
        <p className="startup-card-date">{formatDate(_createdAt)}</p>
        <div className="startup-card-views">
          <EyeIcon className="icon-sm text-primary" />
          <span className="startup-card-viewcount">{views}</span>
        </div>
      </div>

      <div className="startup-card-authorrow">
        <div className="startup-card-authorinfo">
          <Link href={`/user/${author?._id}`}>
            <p className="author-name">{author?.name}</p>
          </Link>
          <Link href={`/startup/${_id}`}>
            <h3 className="startup-card-title">{title}</h3>
          </Link>
        </div>
        <Link href={`/user/${author?._id}`}>
          <Image
            src={author?.image!}
            alt={author?.name!}
            width={48}
            height={48}
            className="author-avatar"
          />
        </Link>
      </div>

      <Link href={`/startup/${_id}`}>
        <p className="startup-card-desc">{description}</p>
        <img src={image} alt="placeholder" className="startup-card-image" />
      </Link>

      <div className="startup-card-footer">
        <Link href={`/?query=${category?.toLowerCase()}`}>
          <p className="category-tag">{category}</p>
        </Link>
        <Button className="startup-card-btn" asChild>
          <Link href={`/startup/${_id}`}>Details</Link>
        </Button>
      </div>
    </li>
  );
};

export const StartupCardSkeleton = () => (
  <>
    {[0, 1, 2, 3, 4].map((index: number) => (
      <li key={cn("skeleton", index)}>
        <Skeleton className="startup-card-skeleton" />
      </li>
    ))}
  </>
);

export default StartupCard;
