'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getAgentBySlug, billGates } from '@/lib/agents';
import { ArrowRight } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ConversationPage() {
  const params = useParams();
  const slug = params.slug as string;
  const agent = getAgentBySlug(slug);

  const [dialogue, setDialogue] = useState<{ speaker: string; text: string }[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [showButton, setShowButton] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!agent) return;

    if (currentIndex < agent.dialogue.length) {
      setIsTyping(true);
      const timer = setTimeout(() => {
        setDialogue((prev) => [...prev, agent.dialogue[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
        setIsTyping(false);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
        const buttonTimer = setTimeout(() => {
            setShowButton(true);
        }, 1500);
        return () => clearTimeout(buttonTimer);
    }
  }, [currentIndex, agent]);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div');
        if (viewport) {
          viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }
    }
  }, [dialogue, isTyping]);
  
  if (!agent) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-transparent">
        <p>Agent not found.</p>
        <Link href="/choose-Celebrity" passHref>
            <Button>Go Back</Button>
        </Link>
      </main>
    );
  }

  const getAvatar = (speaker: string) => speaker === 'Bill Gates' ? billGates.avatarUrl : agent.avatarUrl;
  const getAvatarHint = (speaker: string) => speaker === 'Bill Gates' ? billGates.avatarHint : agent.avatarHint;
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-transparent">
      <Card className="w-full max-w-2xl h-[90vh] sm:h-[80vh] flex flex-col shadow-2xl border-primary/20 bg-card">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
             <Image src={billGates.avatarUrl} alt={billGates.name} width={40} height={40} className="rounded-full" data-ai-hint={billGates.avatarHint}/>
            <div className='text-left'>
              <h2 className="font-bold text-lg">{billGates.name}</h2>
              <p className="text-sm text-muted-foreground font-code">{billGates.mbti}</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-accent">&</p>
          <div className="flex items-center gap-3">
             <div className='text-right'>
              <h2 className="font-bold text-lg">{agent.name}</h2>
              <p className="text-sm text-muted-foreground font-code">{agent.mbti}</p>
            </div>
             <Image src={agent.avatarUrl} alt={agent.name} width={40} height={40} className="rounded-full" data-ai-hint={agent.avatarHint}/>
          </div>
        </div>
        
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-6 space-y-6">
            {dialogue.map((msg, index) => (
              <div key={index} className={`flex items-end gap-3 ${msg.speaker === 'Celebrity' ? 'justify-end' : 'justify-start'}`}>
                {msg.speaker === 'Bill Gates' && (
                  <Image src={getAvatar(msg.speaker)} alt={msg.speaker} width={32} height={32} className="rounded-full self-start" data-ai-hint={getAvatarHint(msg.speaker)} />
                )}
                <div className={`max-w-[80%] rounded-2xl p-3 ${
                    msg.speaker === 'Celebrity'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-secondary text-secondary-foreground rounded-bl-none'
                  }`}>
                  <p>{msg.text}</p>
                </div>
                {msg.speaker === 'Celebrity' && (
                  <Image src={getAvatar(msg.speaker)} alt={msg.speaker} width={32} height={32} className="rounded-full self-start" data-ai-hint={getAvatarHint(msg.speaker)} />
                )}
              </div>
            ))}
            {isTyping && currentIndex < agent.dialogue.length && (
               <div className={`flex items-end gap-3 ${agent.dialogue[currentIndex].speaker === 'Celebrity' ? 'justify-end' : 'justify-start'}`}>
                  {agent.dialogue[currentIndex].speaker === 'Bill Gates' && <Image src={getAvatar(agent.dialogue[currentIndex].speaker)} alt="typing" width={32} height={32} className="rounded-full" data-ai-hint={getAvatarHint(agent.dialogue[currentIndex].speaker)} />}
                  <div className="max-w-md rounded-2xl p-3 bg-secondary">
                    <div className="flex items-center space-x-1.5">
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></span>
                    </div>
                  </div>
                   {agent.dialogue[currentIndex].speaker === 'Celebrity' && <Image src={getAvatar(agent.dialogue[currentIndex].speaker)} alt="typing" width={32} height={32} className="rounded-full" data-ai-hint={getAvatarHint(agent.dialogue[currentIndex].speaker)} />}
               </div>
            )}
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-border text-center h-24 flex items-center justify-center">
            {showButton ? (
                <div className="animate-fade-in-up">
                    <Link href={`/results/${slug}`} passHref>
                        <Button size="lg" className="group shadow-lg shadow-primary/20">
                            Calculate Compatibility
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>
            ) : (
                 <p className="text-muted-foreground italic">Conversation in progress...</p>
            )}
        </div>
      </Card>
    </main>
  );
}
