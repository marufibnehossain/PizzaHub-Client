"use client";

import { Pie, PieChart } from "recharts";
import { Users } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "../../ui/chart";
import { getUserChartData } from "../../../lib/dashboard-statistics";
import type { AdminUserStatistics } from "../../../types/user-management";

interface DashboardUserChartProps {
    statistics: AdminUserStatistics;
}

const chartConfig: ChartConfig = {
    value: { label: "Users" },
    Customers: { label: "Customers", color: "var(--chart-1)" },
    Vendors: { label: "Vendors", color: "var(--chart-2)" },
    Admins: { label: "Admins", color: "var(--chart-3)" },
};

export default function DashboardUserChart({ statistics }: DashboardUserChartProps) {
    const data = getUserChartData(statistics).map((item) => ({ ...item, fill: `var(--color-${item.label})` }));
    return (
        <section className="min-w-0 rounded-2xl border bg-card p-4 md:p-6">
            <h2 className="font-heading text-xl font-semibold">User distribution</h2>
            <p className="mt-1 text-sm text-muted-foreground">Registered accounts grouped by role.</p>
            {statistics.total > 0 ? (
                <>
                    <ChartContainer config={chartConfig} className="mx-auto mt-4 h-56 w-full max-w-sm aspect-auto">
                        <PieChart accessibilityLayer>
                            <ChartTooltip content={<ChartTooltipContent nameKey="label" hideLabel />} />
                            <Pie data={data} dataKey="value" nameKey="label" innerRadius={55} outerRadius={90} paddingAngle={3} strokeWidth={0} />
                        </PieChart>
                    </ChartContainer>
                    <div className="flex flex-wrap justify-center gap-4">
                        {data.map((item) => (
                            <div key={item.label} className="flex items-center gap-2 text-sm">
                                <span className="size-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                                <span className="text-muted-foreground">{item.label}</span>
                                <span className="font-semibold">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="flex h-64 flex-col items-center justify-center gap-3">
                    <Users className="size-10 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">No registered accounts yet.</p>
                </div>
            )}
        </section>
    );
}