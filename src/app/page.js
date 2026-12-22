import StackHome from "@/components/StackHome";
import { getAllStackCounts } from "@/data/prep";

export default async function HomePage() {
  const stackCounts = await getAllStackCounts();
  return <StackHome stackCounts={stackCounts} />;
}
