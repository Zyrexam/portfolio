import { FEDMEET_PAPER, TCS_PAPER } from "./links";

export type Post = {
  date: string;
  read: "PAPER" | "ESSAY" | "UNPUBLISHED";
  title: string;
  excerpt: string;
  href?: string;
};

export const POSTS: Post[] = [
  {
    date: "ACM ICDCN '26",
    read: "PAPER",
    title:
      "FedMeet: Personalized Federated Multi-Sensor Fusion for Privacy-Preserving Human Activity Recognition",
    excerpt:
      "Peer-reviewed at the ACM International Conference on Distributed Computing and Networks: personalized federated fusion at 85% accuracy, with privacy intact.",
    href: FEDMEET_PAPER,
  },
  {
    date: "Elsevier TCS",
    read: "PAPER",
    title:
      "Enhancing the resilience of activity-adjusted stake consensus for blockchain-based IoT environments",
    excerpt:
      "Published in Theoretical Computer Science: hardening activity-adjusted stake consensus for constrained IoT environments.",
    href: TCS_PAPER,
  },
  {
    date: "B.Tech research",
    read: "UNPUBLISHED",
    title: "Blockchain LLM",
    excerpt:
      "An unpublished B.Tech research project. Details will be added when the work is officially released.",
  },
  {
    date: "Sep 2026",
    read: "ESSAY",
    title: "My IDE Yelled at My @Autowired. It Was Right.",
    excerpt:
      "Eight yellow squiggles, zero broken tests, and the afternoon I stopped writing field injection, and why constructor injection makes dependencies visible.",
    href: "https://medium.com/@mohitkumar4922251/my-ide-yelled-at-my-autowired-it-was-right-43241dd13976",
  },
  {
    date: "Aug 2026",
    read: "ESSAY",
    title: "I Built an AI Twitter Bot That Runs Itself for Less Than a Penny a Month",
    excerpt:
      "A serverless loop that writes, schedules, and posts on its own for under a cent a month, and the boring infrastructure behind it.",
    href: "https://medium.com/@mohitkumar4922251/i-built-an-ai-twitter-bot-that-runs-itself-for-less-than-a-penny-a-month-cc2a6ac378cd",
  },
  {
    date: "Jul 2026",
    read: "ESSAY",
    title: "Exactly-Once, Damn It: Building a Payment Idempotency Layer",
    excerpt:
      "Distributed locks, Redis SET NX, and the failure modes that make duplicate charges possible, plus how to close them.",
    href: "https://medium.com/@mohitkumar4922251/exactly-once-damn-it-building-a-payment-idempotency-layer-1d21af5a718a",
  },
];
