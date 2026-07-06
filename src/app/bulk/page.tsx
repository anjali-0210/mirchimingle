import { pageMeta } from "@/lib/seo";
import { BulkClient } from "@/components/BulkClient";
export const metadata = pageMeta("Bulk & Corporate Orders", "Bulk food orders for corporate, party, wedding & school events with live pricing.", "/bulk");
export default function BulkPage() { return <BulkClient />; }
