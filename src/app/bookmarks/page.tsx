import { library } from "@library/index";
import { catalog } from "@/lib/catalog";
import { Activity } from "@/components/activity";
export const metadata = { title: "Bookmarks" };
export default function Page() {
  return <Activity shelf={catalog(library)} bookmarks />;
}
