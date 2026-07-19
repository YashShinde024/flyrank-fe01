# CLAUDE.md

## Project Rules

### 1. Forms
- All forms must use React Hook Form with Zod for validation.
- Avoid uncontrolled inputs unless there is a specific reason.

### 2. TypeScript
- Use explicit TypeScript types.
- Avoid using `any` unless absolutely necessary.

### 3. Accessibility
- Every input must have an associated `<label>`.
- Validation errors should be displayed clearly and be accessible.

### 4. Testing
- Every new feature should include tests for expected behavior and validation.
- Verify the implementation before considering the task complete.

### 5. Code Quality
- Prefer reusable components over duplicated code.
- Keep components focused on a single responsibility.

### 6. AI Workflow
- Provide project context and constraints when prompting AI.
- Ask the AI to review its own implementation.
- Verify generated code manually before committing.