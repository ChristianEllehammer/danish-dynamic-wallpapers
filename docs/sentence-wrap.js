function wrapProse(paragraphs, language) {
  if (typeof Intl.Segmenter !== "function") return;

  const segmenter = new Intl.Segmenter(language, { granularity: "sentence" });
  for (const paragraph of paragraphs) {
    const text = paragraph.firstChild;
    if (paragraph.childNodes.length !== 1 || text.nodeType !== Node.TEXT_NODE) continue;

    const sentences = Array.from(segmenter.segment(text.data), ({ segment }) => segment);
    if (sentences.length < 2) continue;

    const wrapped = sentences.map((sentence, index) => {
      // Keep two words together on each side of an internal sentence break.
      if (index > 0) sentence = sentence.replace(/^(\S+) (?=\S)/u, "$1\u00a0");
      if (index < sentences.length - 1) {
        sentence = sentence.replace(/(\S) (?=\S+\s*$)/u, "$1\u00a0");
      }
      return sentence;
    }).join("");
    if (wrapped !== text.data) text.data = wrapped;
  }
}
