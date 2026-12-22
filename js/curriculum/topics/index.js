// Ordered registry of v1 Topics (5 Topics, 23 Subtopics, 2 Difficulty Bands)

import { TOPIC_01_STL_BASICS } from "./01_stl_basics.js";
import { TOPIC_02_SORTING } from "./02_sorting.js";
import { TOPIC_03_ARRAYS } from "./03_arrays.js";
import { TOPIC_04_TWO_POINTERS } from "./04_two_pointers.js";
import { TOPIC_05_STRINGS } from "./05_strings.js";

export const TOPICS = [
  TOPIC_01_STL_BASICS,
  TOPIC_02_SORTING,
  TOPIC_03_ARRAYS,
  TOPIC_04_TWO_POINTERS,
  TOPIC_05_STRINGS
];

export const BAND_LABELS = {
  1: "Foundations",
  2: "Patterns & Strings"
};

export const BANDS = {
  1: TOPICS.filter((t) => t.band === 1).map((t) => t.id),
  2: TOPICS.filter((t) => t.band === 2).map((t) => t.id)
};

export const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const SUBTOPIC_MAP = {};
for (const topic of TOPICS) {
  for (const sub of topic.subtopics) {
    SUBTOPIC_MAP[sub.id] = { ...sub, topicId: topic.id, topicTitle: topic.title, band: topic.band };
  }
}

export function getTopicById(topicId) {
  return TOPIC_MAP[topicId] || null;
}

export function getSubtopicById(subtopicId) {
  return SUBTOPIC_MAP[subtopicId] || null;
}

export function getTopicsByBand(band) {
  return TOPICS.filter((t) => t.band === band);
}

export function getAllSubtopics() {
  return TOPICS.flatMap((t) => t.subtopics.map((s) => ({ ...s, topicId: t.id, topicTitle: t.title, band: t.band })));
}
