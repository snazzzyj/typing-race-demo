import { normalizeText } from '@/utils/text';

const rawSentences: string[] = [
  "The quick brown fox jumps over the lazy dog, and the dog barely lifts its head to acknowledge the intrusion before drifting back to sleep in the warm afternoon sun.",
  "She opened the window and let the cool morning air fill the room, carrying with it the faint smell of rain on dry earth and the distant sound of birds.",
  "Learning to type without looking at the keyboard is one of those skills that feels impossible at first but becomes second nature with enough patience and daily practice.",
  "The old library at the end of the street had been there for over a hundred years, its stone walls worn smooth by decades of wind, rain, and curious hands.",
  "He wrote the letter three times before he was satisfied with the words, folding it carefully and placing it in an envelope he had been saving for just this moment.",
  "Every morning she would walk the same path through the park, watching the seasons change the trees from green to gold to bare and back to green again.",
  "The best way to learn something new is to start before you feel ready, make mistakes without shame, and keep going even when progress feels impossibly slow.",
  "A good book has the power to transport you somewhere else entirely, making the hours disappear and leaving you slightly disoriented when you finally look up from the page.",
  "The city was quieter than usual that morning, as if everyone had agreed without speaking to stay indoors and let the streets have a few hours of peace.",
  "He had always believed that small consistent efforts compounded over time into results that no single burst of motivation could ever match on its own.",
  "The kitchen smelled of coffee and toast, and for a moment she stood in the doorway just breathing it in before the day had a chance to begin.",
  "There is something deeply satisfying about finishing a task you have been putting off, as if a small weight you had forgotten you were carrying has finally been set down.",
  "The train moved through the countryside at a steady pace, passing fields and farmhouses and the occasional cluster of trees that broke the flat horizon.",
  "She had learned early that the most interesting people were rarely the loudest ones in the room, and that patience in conversation was its own kind of intelligence.",
  "The notebook was nearly full, its pages covered in a mix of ideas, half-finished sentences, and small drawings that made sense only to the person who had made them.",
  "He checked the time, then checked it again a minute later, as if watching the clock might somehow convince the afternoon to move at a more reasonable pace.",
  "The garden had been neglected for most of the summer, but there was still something beautiful about the way the weeds and wildflowers had taken over the old beds.",
  "Writing every day, even badly, even without direction, builds a habit of thought that eventually starts to produce something worth keeping if you give it enough time.",
  "The meeting had gone on for nearly two hours before anyone said the thing that everyone in the room had been thinking since the very beginning.",
  "She kept a list of things she wanted to do someday, adding to it regularly but rarely crossing anything off, which she had decided was perfectly fine for now.",
  "The fog rolled in from the coast just before sunset, softening the edges of everything and turning the familiar streets into something quieter and harder to recognize.",
  "He had read the same paragraph four times without absorbing a single word, his mind somewhere else entirely, circling a problem he could not quite name.",
  "The café was nearly empty at that hour, just a few people with laptops and the low sound of music that was easy enough to ignore if you needed to think.",
  "She finished the last line of the report, saved the file, and sat back in her chair with the particular satisfaction of having done something she had been dreading.",
  "The river moved slowly through the valley, wide and brown and unhurried, as if it had all the time in the world to reach wherever it was going.",
  "Good habits are built not through willpower alone but through the careful design of your environment, making the right choice the easy choice whenever possible.",
  "The photograph had been taken years before any of them knew what was coming, and looking at it now felt like reading the first page of a story you already knew the ending of.",
  "He packed only what he needed, which turned out to be much less than he had expected, and felt lighter for it before he had even left the house.",
  "The stars were unusually bright that night, and they sat outside long after they had run out of things to say, which was its own kind of conversation.",
  "She had always thought of patience not as waiting but as a way of moving through time with intention, trusting that the right moment would arrive if she kept showing up.",
];

export const sentences: string[] = rawSentences.map(normalizeText);

