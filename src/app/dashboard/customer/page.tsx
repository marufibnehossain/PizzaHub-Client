import { redirect } from "next/navigation";
import { requireRole } from "../../../lib/require-auth";

export default async function CustomerPage() {
    await requireRole("customer");
    redirect("/dashboard");
}