"use client";

import React from "react";
import ReactMarkdown from "react-markdown";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export default function MarkdownRenderer({
  content,
  className = "",
}: MarkdownRendererProps) {
  return (
    <div
      className={`prose prose-xs sm:prose-sm dark:prose-invert max-w-none text-muted-foreground leading-relaxed ${className}`}
    >
      <ReactMarkdown
        components={{
          // paragraphs
          p: (props) => (
            <p className="text-[12.5px] sm:text-[13.5px] mb-2" {...props} />
          ),
          // unordered lists
          ul: (props) => (
            <ul
              className="list-disc pl-5 my-2 space-y-1.5 text-[12.5px] sm:text-[13.5px]"
              {...props}
            />
          ),
          // list items
          li: (props) => (
            <li className="marker:text-muted-foreground/70" {...props} />
          ),
          // bold
          strong: (props) => (
            <strong className="text-foreground font-medium" {...props} />
          ),
          // small headings
          h4: (props) => (
            <h4
              className="text-foreground font-medium text-[13px] sm:text-sm mt-3 mb-1"
              {...props}
            />
          ),
          // links
          a: (props) => (
            <a
              className="underline underline-offset-2 decoration-muted-foreground/40 hover:decoration-foreground"
              {...props}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
