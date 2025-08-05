import Link from 'next/link';
import Image from 'next/image';
import { agents } from '@/lib/agents';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ChooseCelerity() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="w-full max-w-5xl space-y-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-center text-primary-foreground">
          Choose your AI agent to answer the call
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent) => (
            <Link key={agent.slug} href={`/conversation/${agent.slug}`} passHref>
              <Card className="group bg-card border-border/50 shadow-lg text-center overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary">
                <CardHeader className="p-0">
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={agent.avatarUrl}
                      alt={agent.name}
                      width={250}
                      height={250}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={agent.avatarHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-2xl font-headline text-primary-foreground">{agent.name}</CardTitle>
                  <p className="font-code text-accent mt-1 text-lg">{agent.mbti}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
