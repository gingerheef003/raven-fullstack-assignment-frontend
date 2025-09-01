# Control Valve Sourcebook Editor

A fullstack split-pane web application for editing markdown documents with AI assistance.

## Features

- **Split-pane Layout**: Left panel displays markdown content, right panel contains AI chat interface
- **Markdown Rendering**: Renders Mathpix markdown format with proper styling
- **Text Selection**: Select text in the document to provide context for AI edits
- **AI Chat Interface**: Natural language edit requests with mock AI responses
- **Undo/Redo**: Full document history with undo/redo functionality
- **Responsive Design**: Modern UI with Tailwind CSS styling

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Markdown**: react-markdown
- **Build Tool**: Vite

## Project Structure

```
src/
├── components/          # React components
│   ├── SplitPane.tsx   # Resizable split-pane layout
│   ├── MarkdownViewer.tsx # Markdown rendering component
│   ├── ChatPanel.tsx   # AI chat interface
│   └── Toolbar.tsx     # Top toolbar with undo/redo
├── stores/             # Zustand state stores
│   ├── documentStore.ts # Document state and history
│   └── chatStore.ts    # Chat messages and AI state
├── types/              # TypeScript type definitions
│   └── index.ts        # Application types
├── utils/              # Utility functions
│   └── documentLoader.ts # Document loading utilities
└── hooks/              # Custom React hooks (future)
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd raven-fullstack-assignment-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Basic Workflow

1. **View Document**: The left panel displays the Control Valve Sourcebook content
2. **Select Text**: Click and drag to select text in the document
3. **Make Edit Request**: Type your request in the chat panel (e.g., "turn this into a checklist")
4. **Review Changes**: AI will propose edits with before/after comparison
5. **Apply Changes**: Accept or discard the proposed changes
6. **Undo/Redo**: Use the toolbar buttons or keyboard shortcuts (Ctrl+Z, Ctrl+Y)

### Example Edit Requests

- "Turn section 2 into a checklist"
- "Fix typos in the highlighted text"
- "Make this paragraph more concise"
- "Add bullet points to this section"
- "Improve the formatting of this table"

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### State Management

The application uses Zustand for state management with two main stores:

- **DocumentStore**: Manages document content, selection, and history
- **ChatStore**: Manages chat messages and AI interaction state

### Adding New Features

1. **Components**: Add new components in `src/components/`
2. **Types**: Define TypeScript interfaces in `src/types/index.ts`
3. **State**: Extend stores in `src/stores/` as needed
4. **Utilities**: Add helper functions in `src/utils/`

## API Integration (Future)

The application is designed to integrate with a backend API for real AI functionality. The current implementation uses mock responses.

### Planned API Endpoints

- `POST /api/edit` - Submit edit requests
- `GET /api/stream` - Stream AI responses
- `POST /api/validate` - Validate markdown changes

### API Types

TypeScript interfaces for API integration are defined in `src/types/index.ts`:

- `EditApiRequest` - Edit request payload
- `EditApiResponse` - AI response with proposed changes
- `ApiResponse<T>` - Generic API response wrapper

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is part of a fullstack assignment and is for educational purposes.

## Next Steps

- [ ] Implement real AI backend integration
- [ ] Add diff preview component
- [ ] Implement local persistence
- [ ] Add keyboard shortcuts
- [ ] Improve text selection accuracy
- [ ] Add error handling and validation
- [ ] Implement streaming responses
- [ ] Add unit and integration tests
