"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "../../ui/chart";
import { ChartNoAxesColumn } from "lucide-react";
import type { DashboardChartItem } from "../../../types/dashboard";

interface DashboardBarChartProps {
    title: string;
    description: string;
    data: DashboardChartItem[];
    color?: string;
}

export default function DashboardBarChart({ title, description, data, color = "var(--chart-1)" }: DashboardBarChartProps) {
    const chartConfig: ChartConfig = {
        value: { label: "Count", color },
    };
    const hasData = data.some((item) => item.value > 0);
    return (
        <section className="min-w-0 rounded-2xl border bg-card p-4 md:p-6">
            <h2 className="font-heading text-xl font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            {hasData ? (
                <ChartContainer config={chartConfig} className="mt-5 h-64 min-h-64 w-full aspect-auto">
                    <BarChart accessibilityLayer data={data} margin={{ top: 10, right: 8, bottom: 0, left: -16 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10} interval={0} tick={{ fontSize: 11 }} />
                        <YAxis allowDecimals={false} tickLine={false} axisLine={false} tickMargin={8} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                        <Bar dataKey="value" fill="var(--color-value)" radius={[6, 6, 0, 0]} maxBarSize={60} />
                    </BarChart>
                </ChartContainer>
            ) : (
                <div className="flex h-64 flex-col items-center justify-center gap-3 text-center">
                    <ChartNoAxesColumn className="size-10 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">No activity to display yet.</p>
                </div>
            )}
        </section>
    );
}