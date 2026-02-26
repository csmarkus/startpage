---
name: story-ready-check
description: Analyze user stories against agile Definition of Ready criteria to determine if they're ready for pointing or implementation. Use this skill whenever the user uploads or shares a user story, ticket, or backlog item and wants to know if it's well-written, complete, or ready for sprint planning. Also trigger when the user mentions "definition of ready", "story readiness", "is this story ready", "review my story", "analyze this ticket", "ready for pointing", "ready for grooming", "backlog refinement", or asks for feedback on story quality. Works with uploaded markdown or document files containing story definitions.
---

# Story Readiness Analyzer

Evaluate user stories against agile Definition of Ready (DoR) criteria and produce a readiness scorecard with detailed analysis notes.

## Workflow

### 1. Read the Input

The user will upload a `.md`, `.txt`, `.docx`, or similar file containing one or more user stories. Read the file from `/mnt/user-data/uploads/` using the `view` tool or appropriate extraction method.

If the file contains multiple stories, analyze each one separately and produce a combined report.

### 2. Identify Story Components

For each story, extract and identify the following components (if present):

- **Title / Identifier**
- **User story statement** (the "As a / I want / So that" or equivalent)
- **Acceptance criteria**
- **Description / context**
- **Dependencies**
- **Assumptions**
- **Technical notes**
- **Mockups / design references**
- **Priority / size estimates** (if pre-existing)

### 3. Evaluate Against Readiness Criteria

Score each story against the following criteria using a **Pass / Warn / Fail** rating:

#### Core Criteria (must pass for story to be "Ready")

| # | Criterion | What to check |
|---|-----------|--------------|
| 1 | **Clear User Story Format** | Does it follow "As a [persona], I want [goal], so that [benefit]" or an equivalent structure that clearly identifies the who, what, and why? A missing "so that" / business justification is a common gap — flag it. |
| 2 | **Acceptance Criteria Defined** | Are there explicit, testable acceptance criteria? Look for Given/When/Then, bullet-pointed conditions, or equivalent. Vague statements like "it should work well" are a Fail. |
| 3 | **Independently Deliverable** | Can this story be completed and released without waiting on other incomplete stories? If the story is only meaningful when bundled with others, flag it. |
| 4 | **Appropriately Sized** | Does the story feel like it can be completed in a single sprint? Red flags: multiple distinct features crammed together, "and also" language, laundry lists of requirements. If the story is clearly an epic in disguise, Fail. |
| 5 | **Testable** | Can a tester (or automation) verify every acceptance criterion? Watch for subjective language ("intuitive", "fast", "user-friendly") without measurable thresholds. |
| 6 | **No Ambiguous Language** | Flag weasel words and vague terms: "appropriate", "as needed", "etc.", "various", "somehow", "properly", "efficiently", "all relevant". Each instance should be called out specifically. |

#### Supporting Criteria (enhance readiness but not always required)

| # | Criterion | What to check |
|---|-----------|--------------|
| 7 | **Dependencies Identified** | Are upstream/downstream dependencies, API contracts, third-party services, or other team dependencies explicitly listed? If the story touches integrations but doesn't mention dependencies, Warn. |
| 8 | **UI/UX Defined** | If the story has a user-facing component, are there mockups, wireframes, or at least descriptive references to the expected UI behavior? |
| 9 | **Edge Cases & Error States** | Does the story or its acceptance criteria address error handling, empty states, boundary conditions, or permission scenarios? |
| 10 | **Performance / Non-Functional Requirements** | If relevant, are there load expectations, response time targets, accessibility requirements, or security considerations mentioned? |
| 11 | **Business Value Articulated** | Beyond the "so that" clause, is it clear why this story matters and how it connects to broader product goals? |

### 4. Generate the Output

Produce a **two-part output** directly in the conversation:

#### Part A — Readiness Scorecard

A concise table summarizing results:

```
## 📋 Story Readiness Scorecard: [Story Title]

| #  | Criterion                    | Rating | Summary                          |
|----|------------------------------|--------|----------------------------------|
| 1  | Clear User Story Format      | ✅ Pass | ...                              |
| 2  | Acceptance Criteria Defined  | ⚠️ Warn | ...                              |
| 3  | Independently Deliverable    | ✅ Pass | ...                              |
| ...| ...                          | ...    | ...                              |

**Overall Readiness: 🟢 Ready / 🟡 Needs Work / 🔴 Not Ready**

- Core: X/6 Pass
- Supporting: X/5 Pass
```

**Overall rating logic:**
- 🟢 **Ready** — All 6 core criteria pass (Warns OK on supporting)
- 🟡 **Needs Work** — 1-2 core criteria are Warn or Fail, or 3+ supporting are Warn/Fail
- 🔴 **Not Ready** — 3+ core criteria Fail

#### Part B — Detailed Analysis

For each criterion that scored Warn or Fail, provide:

1. **What's missing or unclear** — Be specific. Quote the problematic language from the story.
2. **Why it matters** — Brief explanation of the risk this introduces.
3. **Suggested fix** — Concrete, actionable rewrite or addition the author can use.

For passing criteria, include a brief one-line confirmation. Don't pad the analysis — if something passes cleanly, say so and move on.

#### Closing Summary

End with a prioritized list of the **top 3 actions** to take to make the story ready (if not already), ordered by impact.

### 5. Multiple Stories

If the file contains multiple stories:
- Analyze each story separately with its own scorecard
- End with a **rollup summary** table showing all stories and their overall readiness rating
- Call out any cross-story issues (duplicate scope, conflicting acceptance criteria, hidden dependencies between stories)

## Tone and Approach

- Be direct and constructive — the goal is to help the author improve the story, not to nitpick
- Quote specific language from the story when flagging issues so the author knows exactly what to fix
- Provide concrete rewrite suggestions, not just "make this clearer"
- Recognize when a story is well-written — positive feedback on strong stories helps reinforce good habits
- Avoid agile dogma for its own sake — if a story communicates intent clearly in a non-standard format, acknowledge that and focus on substantive gaps rather than format policing
