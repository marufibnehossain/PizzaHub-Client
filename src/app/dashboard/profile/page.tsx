import { requireAuth } from "../../../lib/require-auth";
import ProfileDashboard from "../../../components/dashboard/profile/ProfileDashboard";

export default async function ProfilePage() {
    const user = await requireAuth();
    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-heading text-3xl font-semibold tracking-tight">My Profile</h1>
                <p className="mt-2 text-sm text-muted-foreground">Manage your personal information and account details.</p>
            </div>
            <ProfileDashboard key={user.id} />
        </div>
    );
}