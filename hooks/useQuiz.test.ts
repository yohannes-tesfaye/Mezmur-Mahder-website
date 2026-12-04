import { calculateScore, getGrade, shuffleArray, quizReducer } from "./useQuiz";

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error("FAIL: " + msg);
}

// shuffleArray
const arr = [1, 2, 3, 4, 5];
const shuffled = shuffleArray(arr);
assert(shuffled.length === arr.length, "shuffle preserves length");
assert(arr.every((v) => shuffled.includes(v)), "shuffle preserves elements");

// calculateScore
const qs = [
  { id: "a", answerIndex: 0 },
  { id: "b", answerIndex: 2 },
];
assert(calculateScore([0, 2], qs) === 2, "score all correct");
assert(calculateScore([1, 2], qs) === 1, "score partial");
assert(calculateScore([null, null], qs) === 0, "score none");

// getGrade
assert(getGrade(10, 10) === "A", "grade A");
assert(getGrade(8, 10) === "B", "grade B");
assert(getGrade(6, 10) === "C", "grade C");
assert(getGrade(5, 10) === "D", "grade D");

// reducer basic
let state = quizReducer({ questions: [], currentIndex: 0, answers: [], checked: false, selected: null, done: false }, { type: "START", questions: qs });
assert(state.questions.length === 2, "start sets questions");
state = quizReducer(state, { type: "SELECT", index: 0 });
assert(state.selected === 0, "select works");
state = quizReducer(state, { type: "CHECK" });
assert(state.checked === true, "check works");

console.log("useQuiz tests passed");
