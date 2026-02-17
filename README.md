# TypeScript Task Manager

A command-line task management application built with TypeScript that demonstrates advanced TypeScript features including type narrowing, generics, utility types, and type-safe error handling.

## Project Overview

TypeScript Task Manager is a CLI-based task management system designed to showcase professional TypeScript development patterns while providing practical task organization functionality. The project emphasizes type safety, async/await patterns, and clean architecture principles.

**Main Problem It Solves:** Provides a learning resource for developers looking to understand advanced TypeScript concepts in a real-world application context, while also serving as a functional task management tool.

**Target Audience:** TypeScript learners, developers studying advanced type systems, and anyone needing a lightweight CLI task manager.

## Features

- **CRUD Operations:** Create, read, update, and delete tasks with full type safety
- **Priority Management:** Assign priority levels (1=High, 2=Medium, 3=Low) to tasks
- **Task Status Tracking:** Monitor task completion status with toggle functionality
- **Persistent Storage:** JSON-based file storage for task persistence
- **Colored CLI Output:** Enhanced user experience with color-coded priorities using Chalk
- **UUID Generation:** Unique identifiers for each task
- **Type-Safe Error Handling:** Comprehensive error handling with discriminated unions
- **Advanced TypeScript Features:**
  - Type guards and narrowing
  - Generic functions and interfaces
  - Utility types (Partial, Pick, Omit, Record, Required, Readonly)
  - Template literal types
  - Mapped types
  - Intersection types

## Tech Stack

### Core Technologies
- **TypeScript (v5.9.3):** Primary programming language with strict mode enabled
- **Node.js:** Runtime environment for executing JavaScript/TypeScript

### Build Tools
- **TypeScript Compiler (tsc):** Transpiles TypeScript to JavaScript
- **ts-node:** Development execution without pre-compilation

### Development Tools
- **@types/node:** TypeScript type definitions for Node.js

## Libraries & Frameworks

| Library | Purpose |
|---------|---------|
| **chalk (v4.1.2)** | Terminal string styling for colored output and improved UX |
| **uuid (v13.0.0)** | Generate RFC4122 UUIDs for unique task identifiers |
| **ts-node (v10.9.2)** | Direct TypeScript execution in development mode |

## Architecture & Structure

### Project Architecture

The application follows a modular architecture with clear separation of concerns:

```
typescript-task-manager/
├── src/
│   ├── index.ts              # CLI entry point and command parser
│   ├── async-tasks.ts        # Core business logic and file operations
│   ├── narrowing.ts          # Type guards and narrowing utilities
│   ├── generics.ts           # Generic function examples
│   ├── advanced-types.ts     # Advanced TypeScript patterns
│   └── types/
│       ├── types.ts          # Core type definitions
│       └── utility-types.ts  # Utility type definitions
├── dist/                     # Compiled JavaScript output
├── tasks.json               # Task data storage (generated at runtime)
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies and scripts
```

### Key Design Patterns

- **Result Type Pattern:** Uses discriminated unions for type-safe error handling (`SuccessResult<T> | ErrorResult`)
- **Type Guards:** Runtime type validation with `isTask()` type predicate
- **Async/Await:** Consistent asynchronous file operations with Promise-based APIs
- **Utility Types:** Extensive use of TypeScript utility types for type transformations

## Setup & Installation

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn package manager
- Basic knowledge of command-line operations

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/typescript-task-manager.git
cd typescript-task-manager
```

2. Install dependencies:
```bash
npm install
```

3. Build the project:
```bash
npm run build
```

### Environment Variables

- `TASKS_FILE_PATH` (optional): Custom path for tasks JSON file
  - Default: `./tasks.json`
  - Example: `export TASKS_FILE_PATH=/path/to/custom/tasks.json`

## Usage

### Development Mode

Run commands directly with ts-node:

```bash
npm run dev add "Complete TypeScript project" 1
```

### Production Mode

Build and run compiled JavaScript:

```bash
npm run build
npm start add "Complete TypeScript project" 1
```

### Available Commands

#### Add a Task
```bash
npm run dev add <task-name> <priority>
```
- Priority: `1` (High), `2` (Medium), `3` (Low)
- Example: `npm run dev add "Review pull requests" 1`

#### List All Tasks
```bash
npm run dev list
```
- Displays all tasks with status, ID, name, and priority
- Completed tasks appear dimmed

#### Toggle Task Completion
```bash
npm run dev complete <task-id>
```
- Toggles task between complete and incomplete status
- Example: `npm run dev complete 123e4567-e89b-12d3-a456-426614174000`

#### Update Task Name
```bash
npm run dev update <task-id> <new-name>
```
- Example: `npm run dev update 123e4567-e89b-12d3-a456-426614174000 "Updated task name"`

#### Delete a Task
```bash
npm run dev delete <task-id>
```
- Permanently removes task from storage
- Example: `npm run dev delete 123e4567-e89b-12d3-a456-426614174000`

### Example Workflow

```bash
# Add high-priority tasks
npm run dev add "Fix authentication bug" 1
npm run dev add "Write documentation" 2
npm run dev add "Update README" 3

# List all tasks
npm run dev list

# Mark a task as complete
npm run dev complete <task-id>

# Update task name
npm run dev update <task-id> "Fix OAuth authentication bug"

# Delete completed tasks
npm run dev delete <task-id>
```

## TypeScript Features Demonstrated

### Type Narrowing
- Type guards with `typeof`, `instanceof`
- User-defined type predicates (`value is Task`)
- Discriminated unions for error handling

### Generics
- Generic functions (`getFirstItem<T>`, `getById<T>`)
- Generic interfaces (`Result<T>`, `ApiResponse<T>`)
- Type constraints with `extends`

### Utility Types
- `Partial<T>`: Partial task updates
- `Pick<T, K>`: Task summaries and input types
- `Omit<T, K>`: Excluding properties from types
- `Record<K, V>`: Type-safe key-value mappings
- `Required<T>`: Ensuring all properties are present
- `Readonly<T>`: Immutable task previews

### Advanced Types
- Intersection types (`&`)
- Mapped types
- Template literal types (`` `task:${TaskAction}` ``)
- Union types for status and priority

## Future Improvements

- [ ] Add task filtering by status and priority
- [ ] Implement task search functionality
- [ ] Add due dates and reminders
- [ ] Support for task categories/tags
- [ ] Export tasks to different formats (CSV, Markdown)
- [ ] Interactive CLI mode with prompts
- [ ] Task statistics and reporting
- [ ] Multi-user support with authentication
- [ ] Cloud synchronization
- [ ] Unit and integration tests with Jest

## Screenshots / Demo

Demo output is not available yet. The CLI provides color-coded task lists with the following format:

```
📋 Task List:

✓ [uuid] Task Name (Priority: HIGH)
○ [uuid] Task Name (Priority: MED)
○ [uuid] Task Name (Priority: LOW)
```

Completed tasks appear dimmed, while active tasks are displayed in full color.

## License

MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
