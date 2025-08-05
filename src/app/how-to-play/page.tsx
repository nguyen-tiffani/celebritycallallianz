import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, Bot, PhoneCall, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: <PhoneCall className="h-8 w-8 text-primary" />,
    title: 'Step Into the Future',
    description: 'You’ll receive a simulated AI call — just like how next-gen call centers will work. Get ready for your first contact with Bill Gates.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'Choose Your AI Agent',
    description: 'Pick your favorite “Celebrity” personality based on MBTI. Each one brings a unique vibe and communication style.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Watch the Magic Unfold',
    description: 'Witness two AI agents chat it out — and see how well you and your chosen agent vibe. A gift awaits if you’re a good match! 🎁',
  },
];

export default function HowToPlay() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-transparent">
      <div className="w-full max-w-5xl space-y-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-center text-primary-foreground">
          How to Play
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="bg-card border-border/50 shadow-lg hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {step.icon}
                  <CardTitle className="text-2xl font-headline text-primary">{step.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center">
          <Link href="/incoming-call" passHref>
            <Button size="lg" className="group shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105">
              Let's Play
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
