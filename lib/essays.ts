import type { ComponentType } from "react";
import Autowired from "@/content/essays/autowired.mdx";
import PaymentIdempotency from "@/content/essays/payment-idempotency.mdx";
import TwitterBot from "@/content/essays/serverless-twitter-bot.mdx";

export type Essay = {
  slug: string;
  title: string;
  date: string;
  dateISO: string;
  summary: string;
  medium: string;
  Body: ComponentType;
};

export const ESSAYS: Essay[] = [
  {
    slug: "my-ide-yelled-at-my-autowired",
    title: "My IDE Yelled at My @Autowired — It Was Right",
    date: "Sep 15, 2026",
    dateISO: "2026-09-15",
    summary:
      "Eight yellow squiggles, zero broken tests, and the afternoon I stopped writing field injection.",
    medium:
      "https://medium.com/@mohitkumar4922251/my-ide-yelled-at-my-autowired-it-was-right-43241dd13976",
    Body: Autowired,
  },
  {
    slug: "serverless-twitter-bot",
    title: "I Built an AI Twitter Bot That Runs Itself for Less Than a Penny a Month",
    date: "Aug 6, 2026",
    dateISO: "2026-08-06",
    summary:
      "A practical build story about AWS CDK, OpenAI, Twitter's API, and the bugs hiding in the last mile of automation.",
    medium:
      "https://medium.com/@mohitkumar4922251/i-built-an-ai-twitter-bot-that-runs-itself-for-less-than-a-penny-a-month-cc2a6ac378cd",
    Body: TwitterBot,
  },
  {
    slug: "payment-idempotency",
    title: "Exactly-Once, Damn It: Building a Payment Idempotency Layer",
    date: "Jul 10, 2026",
    dateISO: "2026-07-10",
    summary:
      "From a naive proxy to distributed locks, Redis caches, and SHA-256 tamper detection — in six problems.",
    medium:
      "https://medium.com/@mohitkumar4922251/exactly-once-damn-it-building-a-payment-idempotency-layer-1d21af5a718a",
    Body: PaymentIdempotency,
  },
];
