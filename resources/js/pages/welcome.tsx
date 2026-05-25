import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Selamat Datang">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col bg-[#FDFDFC] dark:bg-[#0a0a0a]">
                <header className="flex items-center justify-between px-6 py-4 lg:px-10">
                    <div className="flex items-center gap-2">
                        <AppLogoIcon className="size-6 fill-current text-black dark:text-white" />
                        <span className="text-sm font-semibold text-[#1b1b18] dark:text-[#EDEDEC]">Notulensi App</span>
                    </div>
                    <nav className="flex items-center gap-4">
                        {auth.user ? (
                            <Button asChild size="sm">
                                <Link href={route('dashboard')}>Dashboard</Link>
                            </Button>
                        ) : (
                            <Button asChild size="sm">
                                <Link href={route('login')}>Masuk</Link>
                            </Button>
                        )}
                    </nav>
                </header>

                <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                    <div className="flex flex-col items-center gap-6 max-w-lg">
                        <AppLogoIcon className="size-20 fill-current text-black dark:text-white lg:size-28" />

                        <div className="space-y-2">
                            <h1 className="text-4xl font-bold tracking-tight text-[#1b1b18] dark:text-[#EDEDEC] lg:text-5xl">
                                Notulensi App
                            </h1>
                            <p className="text-lg text-[#706f6c] dark:text-[#A1A09A]">
                                Sistem Informasi Notulensi Rapat
                            </p>
                        </div>

                        <p className="text-sm leading-relaxed text-[#706f6c] dark:text-[#A1A09A] max-w-md">
                            Kelola notulensi, pantau tindak lanjut, dan rekam temuan rapat dengan mudah dan terstruktur.
                        </p>

                        <div className="mt-4">
                            {auth.user ? (
                                <Button asChild size="lg">
                                    <Link href={route('dashboard')}>Buka Dashboard</Link>
                                </Button>
                            ) : (
                                <Button asChild size="lg">
                                    <Link href={route('login')}>Mulai</Link>
                                </Button>
                            )}
                        </div>
                    </div>
                </main>

                <footer className="px-6 py-4 text-center">
                    <p className="text-xs text-[#706f6c] dark:text-[#A1A09A]">support by digitech</p>
                </footer>
            </div>
        </>
    );
}
