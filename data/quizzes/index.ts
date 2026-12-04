import { roadSignsTopic } from "./road-signs";
import { rulesOfRoadTopic } from "./rules-of-road";
import { vehicleBasicsTopic } from "./vehicle-basics";
import { safetyTopic } from "./safety";
import type { QuizQuestion, QuizTopic } from "./road-signs";

export type { QuizQuestion, QuizTopic };

export const practiceQuizTopics: QuizTopic[] = [
  roadSignsTopic,
  rulesOfRoadTopic,
  vehicleBasicsTopic,
  safetyTopic,
];

// Backward-compatible alias for existing quiz engine if needed
export const quizTopics = practiceQuizTopics;

export function getQuizTopicById(id: string): QuizTopic | undefined {
  return practiceQuizTopics.find((t) => t.id === id);
}
