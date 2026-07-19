# AI Workflow Comparison

## Feature Implemented

For this exercise, I implemented a simple **Settings Form** containing the following fields:
- Name
- Email
- Theme (Light/Dark)
- Save button with validation

The feature was implemented twice using two different AI prompting approaches.

---

## Round 1 – Vague Prompt

For the first implementation, I intentionally used a minimal prompt:

> "Build a settings page in React with validation."

The AI generated a basic implementation that worked but lacked several important aspects. Validation was minimal, accessibility considerations were missing, and there was no structured error handling or testing. The generated code required manual review and multiple fixes before it was suitable for use.

Although this approach was quick to start, I spent more time reviewing the generated code and correcting issues afterwards.

---

## Round 2 – Structured Prompt

For the second implementation, I used a detailed prompt containing project context, technical requirements, constraints, expected behavior, accessibility requirements, and a verification step asking the AI to review its own implementation and generate tests.

This produced significantly better results. The generated code was more organized, included stronger validation, improved accessibility, cleaner TypeScript usage, and handled common edge cases more effectively. The verification step also encouraged the AI to identify potential issues before completion.

While writing the prompt took slightly longer, the overall development process was faster because less manual correction was required.

---

## Comparison

The structured workflow produced higher-quality code with fewer mistakes. The implementation was easier to review, more maintainable, and followed project conventions more closely. The vague prompt resulted in a functional implementation but required considerably more manual effort to reach the same quality level.

The most noticeable improvements in Round 2 were:
- Better validation
- Improved accessibility
- Cleaner project structure
- More consistent TypeScript usage
- Better handling of invalid input
- Reduced review effort

---

## AI Mistake I Caught

One issue I identified during review was that the initial AI-generated implementation did not provide complete form validation and relied on basic checks instead of proper validation logic. I corrected this during the review process and verified that the form behaved as expected.

---

## Lessons Learned

This exercise demonstrated that effective AI-assisted development depends heavily on prompt quality. Providing project context, explicit constraints, expected behavior, and a verification loop results in significantly better code than using vague prompts. Although creating a detailed prompt requires more upfront effort, it reduces debugging time, improves code quality, and makes the overall development process more efficient.