import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Calendar, CheckCircle2, ListTodo, Users } from 'lucide-react';
import { Cell, Pie, PieChart } from 'recharts';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface MeetingStatus {
    status: string;
    count: number;
}

interface Stats {
    totalMeetings: number;
    completedMeetings: number;
    totalAttendees: number;
    pendingActions: number;
    meetingStatuses: MeetingStatus[];
}

const chartConfig = {
    SCHEDULED: {
        label: 'Terjadwal',
        theme: { light: 'hsl(43, 74%, 66%)', dark: 'hsl(280, 65%, 60%)' },
    },
    ONGOING: {
        label: 'Berlangsung',
        theme: { light: 'hsl(222, 84%, 60%)', dark: 'hsl(217, 91%, 60%)' },
    },
    COMPLETED: {
        label: 'Selesai',
        theme: { light: 'hsl(173, 58%, 39%)', dark: 'hsl(160, 60%, 45%)' },
    },
} satisfies ChartConfig;

export default function Dashboard({ stats }: { stats: Stats }) {
    const cards = [
        {
            title: 'Total Rapat',
            value: stats.totalMeetings,
            icon: Calendar,
            color: 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30',
        },
        {
            title: 'Selesai',
            value: stats.completedMeetings,
            icon: CheckCircle2,
            color: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
        },
        {
            title: 'Total Peserta',
            value: stats.totalAttendees,
            icon: Users,
            color: 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/30',
        },
        {
            title: 'Tindak Lanjut',
            value: stats.pendingActions,
            icon: ListTodo,
            color: 'text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/30',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {cards.map((card) => (
                        <Card key={card.title}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
                                <div className={`rounded-md p-2 ${card.color}`}>
                                    <card.icon className="size-5" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">{card.value}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Status Rapat</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
                            <PieChart>
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Pie data={stats.meetingStatuses} dataKey="count" nameKey="status" innerRadius={60}>
                                    {stats.meetingStatuses.map((entry) => (
                                        <Cell key={entry.status} fill={`var(--color-${entry.status})`} />
                                    ))}
                                </Pie>
                                <ChartLegend content={<ChartLegendContent />} />
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
