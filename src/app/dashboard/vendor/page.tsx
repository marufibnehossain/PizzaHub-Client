import { redirect } from "next/navigation";
import { requireRole } from "../../../lib/require-auth";

export default async function VendorPage() {
    await requireRole("vendor");
    redirect("/dashboard");
}