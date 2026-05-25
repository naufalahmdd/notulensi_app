import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, Meeting } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { CheckCircle, Copy, FileText, Users } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rapat',
        href: '/meetings',
    },
    {
        title: 'Detail Rapat',
        href: '/meetings/:id',
    },
];

export default function Show({ meeting }: { meeting: Meeting }) {
    const [copied, setCopied] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [processing, setProcessing] = useState(false);

    const attendanceLink = `${window.location.origin}/absen/${meeting.id}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(attendanceLink);
        setCopied(true);

        setTimeout(() => setCopied(false), 2000);
    };

    const handleComplete = () => {
        setProcessing(true);
        router.patch(route('meetings.complete', meeting.id), {}, {
            onSuccess: () => {
                setIsDialogOpen(false);
                setProcessing(false);
            },
            onError: () => {
                setProcessing(false);
            },
        });
    };

    const formattedDate = new Date(meeting.start_time).toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Detail Rapat > ${meeting.title}`} />
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="flex justify-end items-center mb-6 gap-6">
                        <Button asChild type="button" size="sm">
                            <Link href={route('meetings.minutes', meeting.id)}>
                                Buka Notulensi <FileText />
                            </Link>
                        </Button>
                        {meeting.status !== 'COMPLETED' && (
                            <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                                <AlertDialogTrigger asChild>
                                    <Button type="button" variant="default" size="sm">
                                        Selesaikan Rapat <CheckCircle />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Selesaikan Rapat</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Apakah Anda yakin ingin menyelesaikan rapat ini? Tindakan ini akan mengubah status rapat menjadi selesai.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel disabled={processing}>Batal</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleComplete} disabled={processing}>
                                            {processing ? 'Memproses...' : 'Ya, Selesaikan'}
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        )}
                    </div>
                    <Card>
                        <CardHeader>
                            <div className="flex w-full justify-between">
                                <div className="">
                                    <CardTitle className="text-2xl">{meeting.title}</CardTitle>
                                    <CardDescription className="text-md font-medium">Template: {meeting.type.replace('_', ' ')}</CardDescription>
                                </div>
                                <div>
                                    <Badge>{meeting.status.replace('_', ' ')}</Badge>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
                                <div>
                                    <p className="text-muted-foreground mb-1">Waktu Pelaksanaan</p>
                                    <p className="font-medium">{formattedDate} WIB</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Lokasi</p>
                                    <p className="font-medium">{meeting.location}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Pimpinan Rapat</p>
                                    <p className="font-medium">{meeting.leader_name}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Notulis</p>
                                    <p className="font-medium">{meeting.notary_name}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="grid grid-cols-1 md:grid-cols-[320px_auto] mt-10 gap-5">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Link Absensi</CardTitle>
                                <CardDescription className="mt-2 font-medium">Bagikan link berikut untuk mengumpulkan daftar hadir:</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center space-x-2">
                                    <Input readOnly value={attendanceLink} />
                                    <Button
                                        onClick={handleCopy}
                                        variant="outline"
                                        size="icon"
                                        className={copied ? 'transition-all' : 'transition-all'}
                                    >
                                        {copied ? (
                                            <>
                                                <CheckCircle />
                                            </>
                                        ) : (
                                            <>
                                                <Copy />
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg">Daftar Peserta</CardTitle>
                                    <Users />
                                </div>
                                {meeting.attendances && meeting.attendances.length > 0 && (
                                    <CardDescription className="mt-2 font-medium">
                                        {meeting.attendances.filter(a => a.status === 'Hadir').length} Hadir
                                        {meeting.attendances.filter(a => a.status === 'Izin').length > 0 && ` · ${meeting.attendances.filter(a => a.status === 'Izin').length} Izin`}
                                        {meeting.attendances.filter(a => a.status === 'Sakit').length > 0 && ` · ${meeting.attendances.filter(a => a.status === 'Sakit').length} Sakit`}
                                        {meeting.attendances.filter(a => a.status === 'Tugas Luar').length > 0 && ` · ${meeting.attendances.filter(a => a.status === 'Tugas Luar').length} Tugas Luar`}
                                    </CardDescription>
                                )}
                            </CardHeader>
                            <CardContent>
                                {meeting.attendances && meeting.attendances.length > 0 ? (
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Nama</TableHead>
                                                <TableHead>Jabatan</TableHead>
                                                <TableHead>Status</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {meeting.attendances.map((attendance) => (
                                                <TableRow key={attendance.id}>
                                                    <TableCell className="font-medium">{attendance.name}</TableCell>
                                                    <TableCell>{attendance.position || '-'}</TableCell>
                                                    <TableCell>
                                                        <span
                                                            className={
                                                                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ' +
                                                                (attendance.status === 'Hadir'
                                                                    ? 'border-transparent bg-green-100 text-green-800'
                                                                    : attendance.status === 'Izin'
                                                                      ? 'border-transparent bg-yellow-100 text-yellow-800'
                                                                      : attendance.status === 'Sakit'
                                                                        ? 'border-transparent bg-red-100 text-red-800'
                                                                        : 'border-transparent bg-blue-100 text-blue-800')
                                                            }
                                                        >
                                                            {attendance.status}
                                                        </span>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                ) : (
                                    <p className="text-sm text-muted-foreground">Belum ada peserta yang absen.</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
