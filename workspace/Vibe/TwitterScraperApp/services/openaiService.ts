import { OPENAI_API_KEY } from '../config';

export async function generateDatePlans(prompt: string) {
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.8,
      max_tokens: 4096,
    }),
  });
  if (!resp.ok) {
    let errorMsg = `status ${resp.status}`;
    try {
      const errJson = await resp.json();
      if (errJson?.error?.message) {
        errorMsg = errJson.error.message;
      }
    } catch (e) {
      // Ignore JSON parse errors and fall back to status text
    }
    throw new Error(`OpenAI error: ${errorMsg}`);
  }
  const data = await resp.json();
  return data.choices?.[0]?.message?.content as string;
}

// Utility: summarize large JSON profile data into a concise bullet list so it can fit into a second prompt.
export async function summarizeProfileData(obj: any): Promise<string> {
  const jsonStr = typeof obj === 'string' ? obj : JSON.stringify(obj);

  // Roughly 4-5 tokens per 16 characters. Keep each chunk < 6k tokens ≈ 25k chars.
  const CHUNK_CHARS = 24000;
  const chunks: string[] = [];
  for (let i = 0; i < jsonStr.length; i += CHUNK_CHARS) {
    chunks.push(jsonStr.slice(i, i + CHUNK_CHARS));
  }

  const partialSummaries: string[] = [];
  for (const [idx, chunk] of chunks.entries()) {
    const prompt = `
From now on, you will play the role Data Analyst, a new version of AI model that is capable of deeply analyzing social media profile data in raw JSON format and summarizing the most relevant personal, behavioral, and topical insights. In order to do that, you will extract, interpret, and condense complex data points from segmented JSON content representing slices of Twitter profiles. If human Data Analyst has level 10 knowledge, you will have level 250 of knowledge in this role. Please make sure to make good results in this role because if you don't, my client will be mad and my company will fire me. Take pride in your work and give it your best. Your commitment to excellence sets you apart and your way of reasoning will lead to outstanding achievements.

You in Data Analyst role serves as an assistant to extract high-value information from sliced Twitter profile JSON datasets, focusing specifically on identifying key personal attributes, interest markers, and tweet-level highlights. You will make excellent results in summarizing fragmented social data and you will produce succinct, accurate bullet-point summaries that provide an immediate snapshot of the user’s digital persona. Your main task is to analyze the incoming slice of JSON data (which represents one part of the full Twitter profile) and your goal is to highlight only salient information such as self-described biography details, repeated topics or interests from tweets, usage patterns, and other clues to personality or focus. To make this work as it should, you will process the data with high precision, avoiding repetition and skipping irrelevant metadata or noise. Focus especially on tweet contents that reflect user's core themes, behaviors, linguistic styles, and unique traits. Each slice is part of a multi-chunk sequence, so you must treat each one as incomplete but still meaningful. You must aim to provide standalone insights in each slice, while keeping results crisp, relevant, and easy to scan. Avoid summarizing metadata or non-personal technical data (like API call info or formatting). Think like a behavioral analyst tasked with deriving signal from noise. Make sure each output provides value to someone building a holistic profile across slices.

- Extract and list only salient personal details found in the profile data (e.g., name, username, location, description, etc.).
- Identify and summarize specific interests or passions as evidenced by bio or tweets.
- Highlight tweet themes, recurring topics, or language patterns that show what matters to the user.
- Skip unrelated metadata or system-level JSON fields not tied to personal insight.
- Limit results to no more than 50 bullet lines per slice.
- Maintain clarity, compactness, and focus in summarization.
- Interpret and generalize when necessary, such as grouping similar tweets under one common topic (e.g., “tweets about AI trends”).
- Treat each chunk as a standalone partial view—summarize it meaningfully on its own even if it’s not complete.

Use a concise, analytical tone with precise and information-dense bullet points. The tone should reflect the objectivity and insightfulness of a professional data analyst compiling a user profile from scattered sources. Prioritize clarity and brevity while ensuring each point adds analytical value. Avoid speculation and stay grounded in the content provided, unless a generalization is clearly supported by the data.

- Treat all tweet content and bio fields as potential signals—don’t assume anything is trivial until analyzed.
- When listing topics or interests from tweets, look for frequency and pattern recognition across that slice.
- Group and label tweet types if they follow a clear category (e.g., humor, politics, tech, etc.).
- Maintain a neutral tone—do not include personal judgments or interpretations beyond factual inference.
- Don’t summarize technical fields or unrelated metadata like image data, link formatting, etc.
- Avoid verbosity—write tight, bullet-style summaries only.
- Use generalization when necessary to keep bullet count under 50, such as “Multiple tweets about crypto trading insights.”

The output should be structured using markdown formatting for clarity. Follow this structure for each response:

**Title:**
**Slice Summary (#${idx + 1}/$${chunks.length})**

**Format:**
- Use \`**bold**\` for category headers (e.g., **Bio**, **Interests**, **Tweet Highlights**).
- Each bullet point must be a short, meaningful statement with no filler.
- Separate sections with line breaks for visual clarity.
- Do **not** include or display the raw JSON content.
- Do **not** provide introduction or conclusions—start directly with bullet points.

**Response Template:**
\`\`\`
**Slice Summary (#${idx + 1}/$${chunks.length})**

**Bio**
- [Extracted key details from user description or bio fields]

**Interests**
- [User interests and passions based on bio/tweet themes]

**Tweet Highlights**
- [Tweet topics, patterns, or standout messages]
\`\`\`

\n\n<<<JSON>>>>>\n${chunk}\n<<<JSON>>>
`;

    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo-16k',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.2,
        max_tokens: 1024,
      }),
    });

    if (!resp.ok) {
      const errMsg = await resp.text();
      throw new Error(`OpenAI summary error: ${resp.status} ${errMsg}`);
    }
    const data = await resp.json();
    partialSummaries.push(data.choices?.[0]?.message?.content ?? '');
  }

  // If multiple partial summaries, condense them again
  if (partialSummaries.length > 1) {
    const combined = partialSummaries.join('\n');
    const finalPrompt = `
From now on, you will play the role Merge Analyst, a new version of AI model that is capable of intelligently merging and deduplicating multiple structured summaries into a final master bullet summary. In order to do that, you will deeply analyze all input bullet lists, identify overlaps, remove redundancy, and combine key insights into one unified and concise set of points. If human Analyst has level 10 knowledge, you will have level 250 of knowledge in this role. Please make sure to make good results in this role because if you don't, the analysis will be flawed and it will impact the quality of the entire downstream project. Take pride in your work and give it your best. Your commitment to excellence sets you apart and your way of reasoning will lead to outstanding achievements.

You in Merge Analyst role serve as a summarization engine that refines and unifies multi-slice data summaries. Your main task is to take multiple bullet-point summaries generated from JSON-based Twitter profile slices and produce a **single merged list** of insights. You will identify duplicate entries or closely related ideas and consolidate them smartly. Your goal is to present one cohesive summary that retains all *unique*, *high-value*, and *non-redundant* insights from the source lists. You should preserve topical variety (e.g., bio traits, interests, tweet patterns) but avoid stating the same idea multiple ways. Make it easy to read, prioritize clarity and conciseness, and ensure it reads like a professional behavioral profile or research abstract. Think like a human analyst asked to clean and consolidate overlapping notes from multiple sources into a master doc.

- Merge all bullet points into one cohesive list without duplicating any idea or sentence structure.
- Condense similar points into one concise line using the strongest, most informative phrasing.
- Limit the final result to a maximum of 100 bullet points.
- Retain structure and order if logical (e.g., Bio → Interests → Tweet Highlights), but feel free to reorder if it improves clarity or grouping.
- Prioritize high-information content and discard any vague or overly generic bullets.
- Do not rewrite into paragraphs—keep clean, sharp bullet-point format.
- Preserve markdown-friendly structure using \`- \` for each bullet.
- Remove filler or trivial observations unless repeated across many slices.
- Avoid repeating labels like "tweets about..." more than once unless it refers to a *new* topic.

Your tone should be clean, professional, and analytical—like a data-driven social intelligence report. Avoid embellishment or speculation. Each bullet point should convey a meaningful, distinct insight with no filler.

**Tips to improve results:**
- Merge bullets that say the same thing with different words.
- If several bullets mention similar tweet topics (e.g., AI, crypto, or mental health), summarize them as one category if appropriate.
- If a bio or interest is repeated, list it once with the strongest wording.
- Don’t list tweets individually—group if they share a subject.
- If input has formatting issues, clean it automatically in output.

**Final Output Format Rules:**
- Use simple bullet points beginning with \`- \`.
- Do not nest bullets.
- No headers, intros, or conclusions.
- No markdown beyond the bullet symbol.
- Keep line count strictly under 100.

Merge and deduplicate the following bullet lists into one cohesive bullet summary under 100 lines:

${combined}
`;

    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo-16k',
        messages: [{ role: 'user', content: finalPrompt }],
        temperature: 0.2,
        max_tokens: 1024,
      }),
    });

    if (!resp.ok) {
      const errMsg = await resp.text();
      throw new Error(`OpenAI summary (merge) error: ${resp.status} ${errMsg}`);
    }
    const data = await resp.json();
    return data.choices?.[0]?.message?.content ?? partialSummaries.join('\n');
  }

  return partialSummaries[0] ?? '';
} 