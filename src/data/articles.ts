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

  {
    id: "writing-code-building-software",
    slug: "difference-between-writing-code-and-building-software",
    title: "The Difference Between Writing Code and Building Software",
    subtitle:
      "Why software development goes beyond making code work, and how building real projects changes the way we think as developers.",
    category: "Software Development",
    publishedAt: "2026-12-02",
    readTime: "8 min read",
    excerpt:
      "Writing code is only one part of software development. Explore the difference between implementing individual features and building complete, reliable, and maintainable software through practical examples and lessons from real-world project development.",
    coverImage: "/images/blog/writing-code-vs-building-software.png",
    coverImageAlt:
      "Software development architecture and collaboration representing the difference between writing code and building complete software",
    tags: [
      "Software Development",
      "Software Engineering",
      "Full-Stack Development",
      "Problem Solving",
      "Developer Journey",
      "Learning by Building",
    ],
    content: [
      {
        heading: "1. Introduction: My Changing Perspective",
        paragraphs: [
          "When I first started learning programming, I thought writing code was the main part of software development. If I could write a piece of code, implement a feature, and get the expected output, I considered the task complete.",
          "But as I started working on larger, real-world projects, my perspective began to change. I realized that making a feature work is only one part of developing software. There is a much bigger picture behind every application.",
          "A working application needs more than functional code. It needs planning, a proper structure, reliable data handling, security, testing, and the ability to grow over time. That's when I started understanding the difference between simply writing code and actually building software.",
        ],
      },
      {
        heading: "2. What Does Writing Code Actually Mean?",
        paragraphs: [
          "Writing code is the process of translating instructions, requirements, or ideas into a programming language. It involves using variables, functions, conditions, loops, data structures, and other programming concepts to solve specific tasks.",
          "For example, creating a login form, writing an API endpoint, implementing a search function, or displaying data from a database are all coding tasks. Each one requires technical knowledge and problem-solving skills.",
          "Writing code is an essential part of development. However, focusing only on individual features can make us overlook how those features interact with the rest of the application.",
        ],
      },
      {
        heading: "3. What Does Building Software Actually Mean?",
        paragraphs: [
          "Building software means creating a complete solution to a problem. It starts before writing the first line of code and continues long after the application starts working.",
          "A developer needs to understand the requirements, identify the problem, plan the application structure, choose appropriate technologies, design the database, and determine how different components will communicate.",
          "It also means considering security, performance, error handling, testing, user experience, maintainability, and future improvements. Every technical decision should contribute to making the complete application reliable and useful.",
          "In other words, building software means thinking about the entire system rather than focusing only on the code being written at that moment.",
        ],
      },
      {
        heading:
          "4. The Key Differences Between Writing Code and Building Software",
        paragraphs: [
          "The difference becomes clearer when we compare the responsibilities involved in both approaches.",
          "Writing code often focuses on implementation: making a function work, creating a component, or completing a specific feature. Building software focuses on the bigger picture: understanding why the feature exists, how it fits into the system, and whether it solves the intended problem.",
          "Writing code may involve completing an individual task. Building software involves coordinating multiple parts of an application, including the frontend, backend, database, authentication, and external services.",
          "Writing code asks whether something works. Building software also asks whether it is secure, maintainable, scalable, understandable, and reliable under different conditions.",
          "Both are important. Writing code is a fundamental skill, but building software requires us to combine that skill with planning, system design, decision-making, and responsibility for the complete product.",
        ],
      },
      {
        heading: "5. A Real-World Example: Building an Authentication System",
        paragraphs: [
          "Consider a common feature found in almost every web application: user authentication.",
          "From a coding perspective, we might create a login form with email and password fields, send the information to an API, and display a success message when the credentials are accepted. That completes a basic implementation.",
          "But building a reliable authentication system requires much more consideration. We need input validation, secure password handling, session management, authentication checks, role-based authorization, protected routes, and appropriate error responses.",
          "We also need to consider what happens when a user enters incorrect credentials, attempts to access a protected resource, uses an expired session, or tries to access functionality they are not authorized to use.",
          "The login form is just one visible part of the system. The complete authentication experience depends on several components working together correctly.",
          "This example helped me understand that implementing a feature and building it properly are not necessarily the same thing.",
        ],
      },
      {
        heading: "6. Thinking Beyond Implementation: Architecture and Planning",
        paragraphs: [
          "Before developing a larger application, we need to understand how its different parts should fit together. This is where software architecture and planning become important.",
          "For a full-stack application, we might need to decide how the frontend communicates with the backend, how APIs are organized, how data is stored, how authentication works, and how responsibilities are separated between different modules.",
          "A well-organized project structure makes it easier to understand the codebase, reuse components, maintain features, and introduce changes without unnecessarily affecting unrelated parts of the application.",
          "Planning does not mean predicting every future requirement or designing everything perfectly before development starts. It means making thoughtful initial decisions and keeping the application flexible enough to evolve.",
        ],
      },
      {
        heading: "7. Software Quality: Testing, Security, and Maintainability",
        paragraphs: [
          "An application can work perfectly during a simple demonstration and still have serious problems. It might fail with unexpected input, expose sensitive information, behave incorrectly under certain conditions, or become difficult to maintain as the codebase grows.",
          "Testing helps us identify problems before they affect users. Error handling ensures that unexpected situations do not create confusing or broken experiences. Security protects users and application data, while performance helps the application remain responsive.",
          "Maintainability is equally important. Code should be organized and understandable so that developers can return to it later, fix problems, and introduce new functionality without constantly rewriting existing features.",
          "These responsibilities remind us that software quality is not measured only by whether the application works once. It also depends on how consistently and safely it works over time.",
        ],
      },
      {
        heading: "8. How Building Projects Is Changing My Development Mindset",
        paragraphs: [
          "Working on real projects has gradually changed the questions I ask during development. Instead of immediately thinking about how to implement a feature, I try to understand the requirement and consider how that feature should fit into the application.",
          "I have learned that development involves making decisions, exploring different approaches, debugging unexpected problems, connecting technologies, and sometimes changing an earlier implementation when a better solution becomes clear.",
          "I am also learning to pay more attention to project structure, data flow, security, and the overall user experience rather than concentrating only on the visible functionality.",
          "I still have a lot to learn, but every project gives me an opportunity to understand software development from a broader perspective. The more I build, the more I realize that writing code is only one part of becoming a better developer.",
        ],
      },
      {
        heading: "9. Conclusion: Think Beyond the Code",
        paragraphs: [
          "Writing code and building software are closely connected, but they represent different levels of responsibility. Writing code helps us implement functionality, while building software requires us to think about the complete solution.",
          "Learning programming languages and frameworks gives us the tools to develop applications. Building real projects teaches us how to use those tools, make decisions, solve practical problems, and take responsibility for the quality of what we create.",
          "I believe becoming a better developer is not simply about learning more technologies or writing more lines of code. It is also about understanding problems, thinking systematically, and building solutions that people can actually rely on.",
          "The next time I work on a feature, I want to think beyond the question of whether my code works. I want to understand whether I am building the feature in a way that contributes to good software.",
          "Because writing code is part of building software, but building software means thinking beyond the code.",
        ],
      },
    ],
  },
];
