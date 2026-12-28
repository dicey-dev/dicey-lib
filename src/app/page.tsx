import { library } from "@library/index";
import { catalog } from "@/lib/catalog";
import { ShelfView } from "@/components/shelf";

export default function Library() {
  return <ShelfView shelf={catalog(library)} />;
}
