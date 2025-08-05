
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import { billGates } from '@/lib/agents';

export default function IncomingCall() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-transparent text-center">
      <div className="relative flex flex-col items-center justify-center space-y-8 rounded-2xl bg-card p-12 shadow-2xl border border-primary/20">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-64 h-64 rounded-full bg-primary/10 animate-ping-slow"></div>
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary/5 animate-ping-slow [animation-delay:1s]"></div>
        </div>
        
        <div className="relative z-10 flex flex-col items-center space-y-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary shadow-lg">
             <Image src={billGates.avatarUrl} alt={billGates.name} width={100} height={100} data-ai-hint={billGates.avatarHint}/>
          </div>
          <h2 className="text-3xl font-bold font-headline text-primary-foreground">Incoming Call...</h2>
          <p className="text-xl text-primary">{billGates.name}</p>
          <p className="font-code text-accent">{billGates.mbti}</p>
        </div>
        
        <div className="relative z-10 pt-8 flex flex-col items-center space-y-2">
            <Link href="/choose-Celebrity" passHref>
              <Button size="lg" className="group rounded-full w-20 h-20 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30 hover:scale-110 transition-transform duration-300">
                  <Phone className="h-8 w-8 text-primary-foreground" />
              </Button>
            </Link>
            <p className="text-lg font-semibold text-primary-foreground">Pick Up</p>
        </div>
      </div>
    </main>
  );
}
