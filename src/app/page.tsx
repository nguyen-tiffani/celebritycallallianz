import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center bg-transparent">
      <div className="flex flex-col items-center justify-center space-y-12">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline text-primary-foreground animate-fade-in-down">
            Welcome to Celebrity Call Centre
          </h1>
          <p className="text-2xl md:text-3xl font-headline text-primary">by Allianz</p>
          <p className="text-lg text-muted-foreground pt-4 animate-fade-in-up [animation-delay:200ms]">Powered by Pand.ai</p>
        </div>
        <div className="animate-fade-in-up [animation-delay:400ms]">
            <Link href="/how-to-play" passHref>
              <Button size="lg" className="group shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105">
                Start
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
        </div>
      </div>
    </main>
  );
}
