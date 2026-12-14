import Link from "next/link";
import { CalendarDays, Mail, Crown, Store, ArrowUpRight } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "../../ui/avatar";
import UserRoleBadge from "../../shared/UserRoleBadge";
import { formatDate } from "../../../lib/format";
import type { UserProfile } from "../../../types/profile";

interface ProfileSummaryProps {
    profile: UserProfile;
}

export default function ProfileSummary({ profile }: ProfileSummaryProps) {
    const isPremium = profile.subscriptionPlan === "premium";
    const MembershipIcon = isPremium ? Crown : Store;
    return (
        <section className="self-start rounded-2xl border bg-card p-5 md:p-6">
            <div className="flex flex-col items-center text-center">
                <Avatar className="size-24">
                    <AvatarImage src={profile.image || undefined} alt={profile.name} />
                    <AvatarFallback className="bg-primary/10 font-heading text-3xl font-semibold text-primary">{profile.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <h2 className="mt-4 wrap-break-word font-heading text-2xl font-semibold">{profile.name}</h2>
                {profile.role === "vendor" && profile.businessName && <p className="mt-1 text-sm text-muted-foreground">{profile.businessName}</p>}
                <div className="mt-3"><UserRoleBadge role={profile.role} /></div>
            </div>
            <div className="mt-6 space-y-4 border-t pt-5">
                <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0"><p className="text-xs text-muted-foreground">Email address</p><p className="mt-1 wrap-break-word text-sm font-medium">{profile.email}</p></div>
                </div>
                <div className="flex items-start gap-3">
                    <CalendarDays className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div><p className="text-xs text-muted-foreground">Member since</p><p className="mt-1 text-sm font-medium">{formatDate(profile.createdAt)}</p></div>
                </div>
            </div>
            {profile.role === "vendor" && (
                <div className="mt-6 rounded-xl bg-muted p-4">
                    <div className="flex items-center gap-2">
                        <MembershipIcon className={`size-5 ${isPremium ? "text-premium" : "text-primary"}`} />
                        <p className="font-medium">{isPremium ? "Premium membership" : "Free membership"}</p>
                    </div>
                    {profile.subscriptionExpiresAt && <p className="mt-2 text-xs text-muted-foreground">Expires on {formatDate(profile.subscriptionExpiresAt)}</p>}
                    <Link href="/dashboard/vendor/subscription" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">Manage subscription <ArrowUpRight className="size-4" /></Link>
                </div>
            )}
        </section>
    );
}