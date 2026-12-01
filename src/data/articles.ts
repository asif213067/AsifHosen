import type { Article } from "@/types/portfolio";

export const articles: Article[] = [
  {
    id: "ai-coding-workflow",
    slug: "building-a-token-efficient-ai-coding-workflow",
    title: "Building a Token-Efficient AI Coding Workflow",
    subtitle:
      "A structured way to build projects from planning to deployment, switch AI coding tools, and maintain project context without repeatedly starting from scratch.",
    category: "AI & Developer Workflow",
    publishedAt: "2026-12-01",
    readTime: "10 min read",
    excerpt:
      "Exploring a shared project knowledge system, layered context loading, and a reliable handoff workflow to make AI-assisted development more organized and reduce unnecessary token usage.",
    coverImage: "/images/blog/ai-coding-workflow-cover.png",
    coverImageAlt:
      "Illustration of multiple AI coding assistants connected to a shared project knowledge system",
    tags: [
      "AI Workflow",
      "OpenCode",
      "Antigravity",
      "Token Efficiency",
      "Software Architecture",
      "Full-Stack Development",
    ],
    content: [
      {
        image: "/images/blog/01-ai-development-challenge.png",
        imageAlt:
          "Developer working with AI coding assistants on a growing codebase",
        // Image idea: AI developer workspace with many project files
        heading: "1. The Problem with Repeated Context Loading",
        paragraphs: [
          "AI coding assistants have become useful companions for developers. They can help research ideas, plan architecture, write code, debug errors, review implementations, and assist with deployment.",
          "But as a project grows, another challenge appears: how do we keep AI informed about our project without repeatedly loading unnecessary information or losing progress when switching tools?",
          "A full-stack project can contain hundreds of files across frontend, backend, database, authentication, API integrations, testing, and deployment. Yet not every task requires the entire project context.",
          "If I'm updating a navbar, the AI probably doesn't need to investigate payment processing, database schemas, backend authentication, or deployment configuration. I want to avoid that by making project context organized, reusable, and task-specific.",
        ],
      },
      {
        image: "/images/blog/02-shared-project-memory.png",
        imageAlt:
          "Markdown project rules, roadmap, handoff and technical documentation",
        // Image idea: four interconnected documentation cards labeled Rules, Plan, Handoff, Docs
        heading: "2. A Shared Project Knowledge System",
        paragraphs: [
          "Instead of depending entirely on chat history, I plan to maintain a small set of structured files that act as the project's shared memory.",
          "AI_RULES.md defines coding conventions, project boundaries, preferred workflow, dependency rules, and how the AI should approach tasks.",
          "PROJECT_PLAN.md contains project goals, planned features, milestones, development phases, and progress status.",
          "AI_HANDOFF.md records what has been completed, what is currently in progress, important decisions, known issues, and the next task.",
          "Technical documentation contains architecture, database design, API contracts, authentication flow, integrations, and other details the AI can read only when relevant.",
          "The idea is to keep essential information available while storing detailed information separately.",
        ],
      },
      {
        image: "/images/blog/03-project-architecture.png",
        imageAlt:
          "Shared project knowledge connecting coding assistants to client, server and documentation",
        // Image idea: architecture diagram of central knowledge connected to AI tools and codebase
        heading: "3. Project Architecture: How Everything Connects",
        paragraphs: [
          "The system will have a central project knowledge layer shared by the client, server, and AI coding tools.",
          "Root documentation will provide the overall project context. The client and server will maintain their own README files for setup and module-specific information. Detailed architecture documents will be stored separately and referenced when a task requires them.",
          "The AI handoff will act as the bridge between development sessions, while the project plan tracks overall progress.",
          "The AI doesn't need to read every architecture document at the beginning. It can start with essential context and navigate into specific documentation only when necessary.",
          "The architecture is intended to be modular, maintainable, and shared across AI tools.",
        ],
      },
      {
        image: "/images/blog/04-context-loading-levels.png",
        imageAlt:
          "Three levels of AI context from project instructions to relevant source code",
        // Image idea: three-layer pyramid or stepped diagram for essential, task-specific, code
        heading: "4. Context Loading: Read What the Task Requires",
        paragraphs: [
          "My planned context-loading approach has three levels.",
          "Level 1 — Essential Context: Start with project rules and the current handoff. This gives the AI an understanding of the project, workflow, progress, and immediate next task.",
          "Level 2 — Task-Specific Documentation: Load only relevant documents. Frontend work may require client documentation, UI rules, or component architecture. Backend work may require server documentation, API details, database models, or authentication flow.",
          "Level 3 — Relevant Source Code: Inspect the actual files involved in the task, along with their dependencies and related files. Instead of scanning the whole repository, investigate the specific area being modified.",
          "The goal is not to prevent the AI from exploring. It's to avoid unnecessary exploration when the required context is already clear.",
        ],
      },
      {
        image: "/images/blog/05-switch-ai-tools.png",
        imageAlt:
          "Developer switching between OpenCode and Antigravity with shared project context",
        // Image idea: OpenCode terminal and Antigravity IDE connected to a common handoff document
        heading: "5. Switching Between AI Coding Tools",
        paragraphs: [
          "One of the main goals of this workflow is to make switching between AI coding tools easier.",
          "I might use OpenCode to implement one feature, then continue with Google Antigravity for another feature, review, or debugging task.",
          "Both tools will work within the same project folder and use shared project documentation as the common source of context.",
          "Before ending a task or switching tools, the current AI should update the handoff document with completed tasks, files created or modified, important implementation decisions, unfinished work, known bugs or blockers, and the next recommended task.",
          "When I open another AI tool, it reads the shared rules and handoff, checks the relevant source code, and continues from the current state. This reduces dependence on previous conversations and makes project continuity more manageable.",
        ],
      },
      {
        image: "/images/blog/06-development-lifecycle.png",
        imageAlt:
          "Full development lifecycle from planning and research through implementation, testing and deployment",
        // Image idea: horizontal roadmap with six development stages
        heading: "6. The Development Workflow",
        paragraphs: [
          "I want to follow a structured workflow from the beginning of the project to deployment.",
          "Phase 1 — Planning and Research: Define the project idea, requirements, user roles, core features, scope, and technical decisions before writing code.",
          "Phase 2 — Project Architecture and Setup: Prepare the folder structure, client and server setup, shared rules, project documentation, environment configuration, and development tools.",
          "Phase 3 — Incremental Development: Divide features into small, focused tasks. Implement one task at a time, inspect changes, and avoid asking AI to build the entire application in one step.",
          "Phase 4 — Testing and Review: Verify implementation, check related functionality, review code, and investigate issues. Run focused tests first, expanding verification when necessary.",
          "Phase 5 — Handoff and Continuity: Update the project plan and handoff when meaningful progress is made, especially before switching tools or ending a development session.",
          "Phase 6 — Deployment: Prepare production configurations, environment variables, hosting, database connectivity, and final live application checks.",
          "This workflow provides a clear path for a beginner to manage the project while learning what happens at each stage.",
        ],
      },
      {
        image: "/images/blog/07-token-efficiency.png",
        imageAlt:
          "Focused AI context window with only relevant project files loaded",
        // Image idea: small focused context window contrasted with a cluttered full repository
        heading: "7. Keeping Token Usage Under Control",
        paragraphs: [
          "This is one of the main reasons I'm exploring the workflow. I don't want to use fewer tokens by preventing AI from understanding the task. I want to avoid wasting context on information that isn't needed.",
          "Keep core project instructions concise. Maintain an updated handoff instead of relying on long conversation history. Avoid repeatedly loading completed project phases. Load technical documentation only when relevant. Inspect the necessary files instead of scanning everything. Break complex features into smaller tasks. Avoid repeated full-project audits for small changes. Update documentation only when meaningful project information changes.",
          "Actual token usage will depend on the AI tool, model, task complexity, and how much context it needs. I'll need to test this workflow before making any claims about measurable token savings.",
        ],
      },
      {
        image: "/images/blog/08-beginner-developer-workflow.png",
        imageAlt:
          "Beginner developer learning and organizing a full-stack project with AI assistance",
        // Image idea: beginner roadmap notebook, code editor, AI assistant and project milestones
        heading: "8. Why This Could Help Beginners",
        paragraphs: [
          "When beginners start building projects with AI, they often focus on getting the next feature completed. But managing a project is more than generating code.",
          "You also need to understand architecture, track progress, maintain consistency, debug problems, review changes, and know what to do next.",
          "A shared project knowledge system could help beginners understand where their project currently stands, avoid repeatedly explaining the same information, switch between AI coding tools with less friction, keep development tasks organized, understand decisions made earlier, and continue working without relying entirely on chat history.",
          "The AI remains an assistant. The developer still needs to understand, review, test, and take responsibility for the code.",
        ],
      },
      {
        image: "/images/blog/09-bus-booking-experiment.png",
        imageAlt:
          "Bus booking application project development workspace ready for testing and deployment",
        // Image idea: Bus Booking Platform project dashboard, laptop with development and deployment stages
        heading: "9. My Experiment with the Bus Booking Platform",
        paragraphs: [
          "I'm planning to apply this workflow to my Bus Booking Platform and use it throughout the development lifecycle.",
          "I'll start with planning and research, establish the architecture and documentation, then develop the application feature by feature.",
          "During the process, I'll experiment with switching between OpenCode and Antigravity, maintaining project context, updating handoff documentation, and observing whether the approach makes development more efficient.",
          "I'll also look for weaknesses: documentation becoming outdated, handoff files growing too large, AI tools interpreting instructions differently, or context being insufficient for complex tasks.",
          "This is not a finished system, and I haven't measured token savings yet. It's an approach I want to build, test, and improve through real experience.",
        ],
      },
      {
        // Optional: no image needed for conclusion
        heading: "10. Conclusion",
        paragraphs: [
          "AI-assisted development shouldn't depend entirely on how much information we can paste into a prompt.",
          "I believe a well-organized project, clear documentation, focused tasks, and a reliable handoff process can make working with AI coding assistants more manageable—especially when learning full-stack development.",
          "The goal is not just to let AI build my project. The goal is to build a workflow that helps me understand, manage, continue, and eventually deploy my projects with AI as a development partner.",
          "This is the workflow I'm going to explore. I'll share what works, what doesn't, and what I learn along the way.",
        ],
      },
    ],
  },
];
