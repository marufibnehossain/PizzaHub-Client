import { redirect } from "next/navigation";
import { requireRole } from "../../../lib/require-auth";

export default async function AdminPage() {
    await requireRole("admin");
    redirect("/dashboard");
}