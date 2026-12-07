import { FEDMEET_PAPER, TCS_PAPER } from "./links";

export type Post = {
  date: string;
  read: "PAPER" | "ESSAY" | "UNPUBLISHED";
  title: string;
  excerpt: string;
  href?: string;
  internal?: boolean;
  medium?: string;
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
];
