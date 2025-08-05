export interface Agent {
  slug: string;
  name: string;
  mbti: string;
  avatarUrl: string;
  avatarHint: string;
  dialogueSummary: string;
  dialogue: { speaker: 'Bill Gates' | 'Celerity'; text: string }[];
  compatibility: number;
}

export const agents: Agent[] = [
  {
    slug: 'michael-jackson',
    name: 'Michael Jackson',
    mbti: 'ISFP',
    avatarUrl: 'https://placehold.co/250x250.png',
    avatarHint: 'pop star male',
    dialogueSummary: 'Vision meets emotion — logic-driven planner challenges the artist’s free spirit.',
    dialogue: [
      { speaker: 'Bill Gates', text: "Michael, your 'Thriller' album was a masterclass in project management. The logistics must have been staggering." },
      { speaker: 'Celerity', text: "Thank you, Bill. It wasn't about logistics for me; it was about the feeling, the magic. Did you feel it?" },
      { speaker: 'Bill Gates', text: "I analyzed the market penetration and its impact on MTV's viewership. The data was undeniable. A paradigm shift." },
      { speaker: 'Celerity', text: "But the art... the dance... it was a story from my soul. You can't quantify a soul, can you?" },
      { speaker: 'Bill Gates', text: 'An interesting variable. We should model its potential impact on future creative-economy platforms.' },
    ],
    compatibility: 68,
  },
  {
    slug: 'angelina-jolie',
    name: 'Angelina Jolie',
    mbti: 'INTJ',
    avatarUrl: 'https://placehold.co/250x250.png',
    avatarHint: 'actress portrait',
    dialogueSummary: 'Two INTJs strategize — synergy or silent rivalry?',
    dialogue: [
      { speaker: 'Bill Gates', text: 'Angelina. Your humanitarian work shows a clear strategic vision. What is your five-year plan for global impact?' },
      { speaker: 'Celerity', text: 'The plan is multi-faceted, Bill. Phase one targets systemic inefficiencies in aid distribution. Phase two scales successful models.' },
      { speaker: 'Bill Gates', text: 'Precisely. Data-driven philanthropy. Have you considered blockchain for supply chain transparency?' },
      { speaker: 'Celerity', text: "It's already in my Q3 implementation roadmap. The potential for disruption is... optimal." },
      { speaker: 'Bill Gates', text: 'Optimal. I concur.' },
    ],
    compatibility: 92,
  },
  {
    slug: 'cristiano-ronaldo',
    name: 'Cristiano Ronaldo',
    mbti: 'ESTP',
    avatarUrl: 'https://placehold.co/250x250.png',
    avatarHint: 'football player male',
    dialogueSummary: 'Structured thought vs bold action — sparks fly.',
    dialogue: [
        { speaker: 'Bill Gates', text: 'Cristiano, your career trajectory is a fascinating dataset. The optimization of physical performance...' },
        { speaker: 'Celerity', text: 'I just play, my friend. See the goal, take the shot. Why overthink it? Siuuu!' },
        { speaker: 'Bill Gates', text: 'But the preparation, the diet, the training algorithms. There must be a system in place to ensure peak performance.' },
        { speaker: 'Celerity', text: 'The system is here, in my head and in my feet. I see the moment, I seize it. You think, I do.' },
        { speaker: 'Bill Gates', text: 'A high-risk, high-reward approach. Statistically volatile, but the results... are impressive. I must admit.' },
    ],
    compatibility: 75,
  },
  {
    slug: 'brad-pitt',
    name: 'Brad Pitt',
    mbti: 'INFP',
    avatarUrl: 'https://placehold.co/250x250.png',
    avatarHint: 'actor portrait',
    dialogueSummary: 'Logic vs values — a debate on ideals and innovation.',
    dialogue: [
      { speaker: 'Bill Gates', text: 'Brad, your production company, Plan B, has backed some... unconventional films. The ROI must be hard to predict.' },
      { speaker: 'Celerity', text: "It's not about ROI, Bill. It's about the story. Does it reflect a truth? Does it make people feel something authentic?" },
      { speaker: 'Bill Gates', text: "Authenticity is a difficult metric to quantify. I prefer scalable solutions to global problems, like eradicating malaria." },
      { speaker: 'Celerity', text: "And that's incredible. But stories can change hearts, and changed hearts can change the world in ways a spreadsheet can't." },
      { speaker: 'Bill Gates', text: 'A qualitative argument. Perhaps we can A/B test this hypothesis.' },
    ],
    compatibility: 55,
  },
];

export const getAgentBySlug = (slug: string) => agents.find((agent) => agent.slug === slug);

export const billGates = {
  name: 'Bill Gates',
  mbti: 'INTJ',
  avatarUrl: 'https://placehold.co/100x100.png',
  avatarHint: 'man portrait',
};
