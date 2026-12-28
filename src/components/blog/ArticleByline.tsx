import { Calendar, Clock, UserCheck } from "lucide-react";

type ArticleBylineProps = {
  date: string;
  readTime: string;
  reviewer?: string;
};

export function ArticleByline({ date, readTime, reviewer }: ArticleBylineProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[var(--color-body)]/80">
      <span className="font-medium text-[var(--color-heading)]">IndiGTM Editorial</span>
      {reviewer && (
        <span className="flex items-center gap-1.5">
          <UserCheck className="h-3.5 w-3.5" />
          Reviewed by {reviewer}
        </span>
      )}
      <span className="flex items-center gap-1.5">
        <Calendar className="h-3.5 w-3.5" />
        <time dateTime={date}>{formattedDate}</time>
      </span>
      <span className="flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" />
        {readTime}
      </span>
    </div>
  );
}
