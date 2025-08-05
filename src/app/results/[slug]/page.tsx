
'use client';

import { useParams } from 'next/navigation';
import { getAgentBySlug } from '@/lib/agents';
import { Confetti } from '@/components/Confetti';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

export default function ResultsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const agent = getAgentBySlug(slug);
  const [progress, setProgress] = useState(13);

  useEffect(() => {
    if (agent) {
      const timer = setTimeout(() => setProgress(agent.compatibility), 500);
      return () => clearTimeout(timer);
    }
  }, [agent]);

  if (!agent) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-transparent">
        <p>Result not found.</p>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-8 bg-transparent overflow-hidden">
      <Confetti />
      <Card className="w-full max-w-md text-center bg-card/80 backdrop-blur-sm z-10 shadow-2xl border-primary/30 animate-fade-in-up">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-primary">Compatibility Result</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg text-muted-foreground">{agent.dialogueSummary}</p>
          <div className="space-y-4 pt-4">
            <div className="relative h-16 mb-4 flex items-center justify-center">
              <span className="text-5xl font-bold font-headline text-foreground transition-all duration-500">{progress}%</span>
            </div>
             <Progress value={progress} className="h-4 transition-all duration-1000 ease-out bg-gradient-to-r from-primary to-cyan-400" />
            <p className="font-bold text-xl text-card-foreground">
              Bill Gates <span className="text-primary font-code">(INTJ)</span> & {agent.name} <span className="text-primary font-code">({agent.mbti})</span>
            </p>
          </div>
          <div className="pt-6 space-y-4">
            <div>
              <p className="text-xl text-card-foreground font-semibold">
                You will receive a small gift.
              </p>
              <p className="text-xl text-card-foreground font-semibold">
                Thank you for your participation. 🎁
              </p>
            </div>
            <div className="pt-4">
              <Link href="/" passHref>
                <Button size="lg" variant="outline" className="group">
                  <RefreshCw className="mr-2 h-5 w-5 transition-transform duration-500 group-hover:rotate-180" />
                  Replay
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
