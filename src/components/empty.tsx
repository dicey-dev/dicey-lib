import { BookOpen, SearchX } from "lucide-react";
export function Empty({
  title,
  copy,
  children,
  search = false,
}: {
  title: string;
  copy: string;
  children: React.ReactNode;
  search?: boolean;
}) {
  const Icon = search ? SearchX : BookOpen;
  return (
    <section className="empty">
      <Icon size={44} strokeWidth={1.4} className="accent mb-6" />
      <h2>{title}</h2>
      <p>{copy}</p>
      {children}
    </section>
  );
}
