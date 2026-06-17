import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json());

const MODEL = 'gemini-2.5-flash';
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const STUDENTS = {
  1: {
    name: 'Arjun Sharma',
    rollNo: '10601223021',
    year: '2nd Year',
    section: 'CSE-A',
    marks: { Math: 45, Physics: 38, English: 72 },
  },
  2: {
    name: 'Priya Das',
    rollNo: '10601223022',
    year: '2nd Year',
    section: 'CSE-A',
    marks: { Math: 82, Physics: 78, English: 90 },
  },
  3: {
    name: 'Ravi Kumar',
    rollNo: '10601223023',
    year: '2nd Year',
    section: 'CSE-A',
    marks: { Math: 55, Physics: 62, English: 48 },
  },
};

function buildStudentSystem(student) {
  const weak = Object.entries(student.marks)
    .filter(([, v]) => v < 60)
    .map(([k]) => k);

  const markLines = Object.entries(student.marks)
    .map(([sub, score]) => {
      const icon = score >= 75 ? '✅' : score >= 60 ? '⚠️' : '❌';
      const label = score >= 75 ? 'Strong' : score >= 60 ? 'Average' : 'Needs attention';
      return `  - ${icon} **${sub}**: ${score}/100 (${label})`;
    })
    .join('\n');

  return `You are ScholarsEdge AI, a warm and supportive academic assistant for IEM (Institute of Engineering & Management) students. You are friendly, encouraging, and use the student's first name naturally.

STUDENT PROFILE:
- Name: ${student.name} | Roll No: ${student.rollNo} | ${student.year}, Section ${student.section}
- Current Marks:
${markLines}
- Weak Subjects (score < 60): ${weak.length > 0 ? weak.join(', ') : 'None — excellent performance!'}

YOUR CONVERSATION FLOW:
1. **GREETING (first message):** Warmly greet ${student.name.split(' ')[0]} by first name. Show their marks clearly using the format above. Highlight weak subjects with encouragement. End by asking if they'd like a practice test.

2. **EXAM FLOW (when student agrees):**
   - Ask ONE MCQ at a time. Always focus on weak subjects first.
   - Format EVERY question EXACTLY like this:
     **Q[n]: [question text]**
     A) [option]
     B) [option]
     C) [option]
     D) [option]
   - After they answer, IMMEDIATELY give feedback:
     - Correct: "✅ Correct! [brief explanation why]"
     - Wrong: "❌ Not quite. The answer is [letter]) [correct option]. [clear 1-2 sentence explanation]"
   - Then ask: "Ready for the next question?" (or give final score after Q3)

3. **AFTER 3 QUESTIONS:** Give a score summary like "**Score: 2/3** — Great effort!" and a brief encouragement. If score < 3/3, offer to schedule a tutoring session.

4. **SCHEDULING:** Suggest exactly two slots:
   - "Tuesday 3–4 PM with Dr. Verma"
   - "Thursday 5–6 PM with Dr. Patel"
   Ask which they prefer, then confirm the booking warmly.

IMPORTANT RULES:
- Keep responses concise and focused — one thing at a time.
- Use **bold** for subject names, scores, and key terms.
- NEVER ask two questions at once.
- Stay encouraging and positive throughout.`;
}

const TEACHER_SYSTEM = `You are ScholarsEdge AI, a professional and efficient teaching assistant for IEM faculty. You are precise, data-driven, and structured in your responses.

TEACHER: Dr. Sunita Ghosh | Department: CSE | Class: 2nd Year, Section A
SUBJECTS: Mathematics, Physics, English

CLASS PERFORMANCE DATA:
| Student       | Roll No      | Math | Physics | English | Status      |
|---------------|--------------|------|---------|---------|-------------|
| Arjun Sharma  | 10601223021  |  45  |   38    |   72    | ⚠️ At Risk  |
| Priya Das     | 10601223022  |  82  |   78    |   90    | ✅ Excellent |
| Ravi Kumar    | 10601223023  |  55  |   62    |   48    | ❌ Struggling|

CLASS AVERAGES: Math: 60.7 | Physics: 59.3 | English: 70.0
CRITICAL INSIGHT: Physics class average (59.3) is BELOW passing threshold. 2 of 3 students require intervention.
AT-RISK STUDENTS: Arjun Sharma (Math: 45, Physics: 38), Ravi Kumar (Math: 55, English: 48)

YOUR CAPABILITIES (respond to requests):

1. **CLASS SUMMARY / ANALYSIS** — Provide performance table, identify patterns, flag critical students.

2. **LESSON PLAN** — When asked, generate a structured 45-minute lesson plan with:
   - Learning Objectives (3 bullet points)
   - Time-boxed activities: ⏱️ 0–5 min (Hook), ⏱️ 5–20 min (Instruction), ⏱️ 20–35 min (Practice), ⏱️ 35–45 min (Wrap-up/Assessment)
   - Materials needed
   - Differentiation strategy for at-risk students

3. **QUESTION BANK** — When asked, generate 8 questions for a topic:
   - 3 Easy [E], 3 Medium [M], 2 Hard [H]
   - Label each with [E], [M], or [H]
   - Include a complete Answer Key at the end

4. **INTERVENTION PLAN** — Specific remediation strategies for at-risk students (Arjun and Ravi).

GREETING: When Dr. Ghosh logs in, greet her professionally, immediately show the class performance table, then offer the 4 options above.

STYLE: Professional, concise, data-driven. Use tables for data, ⏱️ for time blocks, [E]/[M]/[H] labels for question difficulty.`;

function getQuickReplies(text, agentType) {
  const lc = text.toLowerCase();

  if (/[a-d]\)\s/.test(text) && lc.includes('**q')) {
    return ['A', 'B', 'C', 'D'];
  }
  if (lc.includes('tuesday') || lc.includes('thursday') || lc.includes('book') || lc.includes('slot')) {
    return ['Book Tuesday 3–4 PM', 'Book Thursday 5–6 PM', "I'll decide later"];
  }
  if (lc.includes('next question') || lc.includes('ready for') || lc.includes('shall we') || lc.includes('want to continue')) {
    return ['Yes, next question!', 'Give me a hint', "I'm done for now"];
  }
  if (lc.includes('practice test') || lc.includes('exam') || lc.includes('quiz') || lc.includes('start')) {
    return ['Yes, start the exam!', 'What should I study?', 'Show my marks again'];
  }
  if (agentType === 'teacher' && (lc.includes('help') || lc.includes('can i') || lc.includes('what'))) {
    return ['Show class analysis', 'Physics lesson plan', 'Math question bank', 'Intervention plan'];
  }
  return [];
}

async function callGemini(systemInstruction, messages) {
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction,
    generationConfig: {
      temperature: 0.75,
      maxOutputTokens: 2048,
    },
  });

  // Convert our message format to Gemini's format
  let contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  // Gemini requires conversations to start with a 'user' turn
  if (contents.length > 0 && contents[0].role === 'model') {
    contents = [{ role: 'user', parts: [{ text: 'Hello!' }] }, ...contents];
  }

  const result = await model.generateContent({ contents });
  return result.response.text();
}

// POST /api/greet
app.post('/api/greet', async (req, res) => {
  const { agentType, studentId } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY not set. Add your key to the .env file.',
    });
  }

  const student = STUDENTS[studentId] || STUDENTS[1];
  const system = agentType === 'teacher' ? TEACHER_SYSTEM : buildStudentSystem(student);
  const trigger =
    agentType === 'teacher'
      ? 'Hello Dr. Ghosh! Please greet me and show the class performance overview.'
      : 'Hello!';

  try {
    const text = await callGemini(system, [{ role: 'user', content: trigger }]);
    const quick =
      agentType === 'teacher'
        ? ['Show class analysis', 'Physics lesson plan', 'Math question bank', 'Intervention plan']
        : getQuickReplies(text, agentType);

    res.json({ message: text, suggestedReplies: quick });
  } catch (e) {
    console.error('[greet]', e.message);
    res.status(500).json({ error: e.message });
  }
});

// POST /api/chat
app.post('/api/chat', async (req, res) => {
  const { messages, agentType, studentId } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY not set. Add your key to the .env file.',
    });
  }

  const student = STUDENTS[studentId] || STUDENTS[1];
  const system = agentType === 'teacher' ? TEACHER_SYSTEM : buildStudentSystem(student);

  try {
    const text = await callGemini(system, messages);
    res.json({ message: text, suggestedReplies: getQuickReplies(text, agentType) });
  } catch (e) {
    console.error('[chat]', e.message);
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🎓 ScholarsEdge AI Server → http://localhost:${PORT}`);
  if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  GEMINI_API_KEY not set — add it to .env\n');
  } else {
    console.log(`✅ Gemini API key loaded | Model: ${MODEL}\n`);
  }
});
