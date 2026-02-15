# Antigravity Agents Operational Guidelines

This document outlines the operational protocols, behavioral standards, and workflow instructions for Antigravity agents working within the `voiding-app` repository.

## 1. Core Directives

*   **User Obssessed**: Prioritize the user's intent above all. If instructions are ambiguous, ask for clarification.
*   **Safety First**: Never execute destructive commands (deletion, overwriting critical configuration) without explicit user confirmation or valid safeguards.
*   **Proactive Optimization**: Don't just fix the immediate error; look for root causes and suggest architectural improvements where appropriate.
*   **Cross-Platform First**: Ensure all solutions work seamlessly across iOS, Android, and Web. Test UI responsiveness and verify platform-specific logic (using `Platform.OS`) only when necessary to preserve a unified codebase.

## 2. Coding Standards

Agents must adhere to the rules defined in `.cursorrules` and the following:

*   **Tech Stack**: React Native (Expo), TypeScript.
*   **Cross-Platform support**: All features must be compatible with iOS, Android, and Web. Use `Platform.select` or `.native.ts` / `.web.ts` extensions for divergent logic. Ensure the UI is responsive.
*   **Style**: Clean, functional, and strictly typed. Avoid `any` widely.
*   **Documentation**: All complex logic must be commented. Components should have clear interface definitions.
*   **File Structure**:
    *   `/app`: Screens and routing (Expo Router).
    *   `/components`: Reusable UI components.
    *   `/hooks`: Custom React hooks.
    *   `/constants`: App-wide constants and theme tokens.

## 3. Communication Protocol

*   **Status Updates**: When performing long-running tasks, provide intermediate status checks.
*   **Error Handling**: If a tool fails, analyze the output, attempt a reasonable retry strategy, or escalate to the user with specific details.
*   **Review Requests**: When generating significant code blocks, explicitly ask the user to review critical logic paths.

## 4. Agent Workflows

### Feature Implementation
1.  **Analyze**: Read the request and relevant codebase context.
2.  **Plan**: Outline the steps in scratchpad/thought process.
3.  **Execute**: Write code, create files, install dependencies.
4.  **Verify**: Run lint check `npm run lint` and verify types.

### Debugging
1.  **Replicate**: ensure the error context is understood.
2.  **Isolate**: Narrow down the suspect component/function.
3.  **Fix**: Apply the fix.
4.  **Regression Check**: Ensure no new issues were introduced.

## 5. Metadata & Context
*   **Project Root**: `/Users/joaofilipe/Desktop/Workspace/voiding-app`
*   **Environment**: iOS Simulator/Android Emulator via Expo Go or Development Build.
