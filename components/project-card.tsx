import type React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  href?: string;
  description: string;
  tags: readonly string[];
  image?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  tags,
  image,
  links,
  className,
}: Props) {
  return (
    <Card
      className={cn(
        "h-full flex flex-col overflow-hidden p-0 rounded-lg",
        className
      )}
    >
      <Link
        href={href || "#"}
        className="block cursor-pointer"
        prefetch={false}
        aria-label={`Open project: ${title}`}
      >
        <div className="relative w-full aspect-[16/9] bg-muted">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="(min-width:1024px) 400px, 100vw"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center text-xs text-muted-foreground">
              No image
            </div>
          )}
        </div>
      </Link>

      <CardHeader className="px-2 -mt-4">
        <div className="space-y-1">
          <CardTitle className="text-base">{title}</CardTitle>
          <div className="prose max-w-full text-pretty text-xs text-muted-foreground">
            {description}
          </div>
        </div>
      </CardHeader>

      <CardContent className="mt-auto flex flex-col px-2">
        {!!tags?.length && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags.map((tag) => (
              <Badge
                className="px-2 py-1 text-[10px] font-semibold rounded-sm"
                variant="secondary"
                key={tag}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      {!!links?.length && (
        <CardFooter className="px-2 pb-2">
          <div className="flex flex-row flex-wrap items-start gap-1">
            {links.map((l) => (
              <Link
                href={l.href}
                key={`${l.type}-${l.href}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title}: ${l.type}`}
              >
                <Badge className="flex gap-2 px-2 py-1 text-[10px]">
                  {l.icon}
                  {l.type}
                </Badge>
              </Link>
            ))}
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
