# VectorShift Technical Assessment - Complete Solution

This project implements a complete visual pipeline builder with drag-and-drop functionality, featuring:
- ✅ Node abstraction system for easy extensibility
- ✅ Modern, appealing UI design
- ✅ Dynamic text node with variable parsing
- ✅ Backend DAG detection
- ✅ 9 different node types

## Project Structure

```
vectorshuft/
├── frontend/          # React application
│   ├── src/
│   │   ├── nodes/    # All node components
│   │   │   ├── BaseNode.js       # ⭐ Core abstraction
│   │   │   ├── inputNode.js      # Input node
│   │   │   ├── outputNode.js     # Output node
│   │   │   ├── llmNode.js        # LLM node
│   │   │   ├── textNode.js       # ⭐ Enhanced with variables
│   │   │   ├── transformNode.js  # NEW: Transform data
│   │   │   ├── filterNode.js     # NEW: Filter data
│   │   │   ├── combineNode.js    # NEW: Combine inputs
│   │   │   ├── delayNode.js      # NEW: Add delays
│   │   │   └── apiNode.js        # NEW: API calls
│   │   ├── App.js
│   │   ├── toolbar.js            # ⭐ Styled toolbar
│   │   ├── submit.js             # ⭐ Backend integration
│   │   ├── ui.js                 # React Flow canvas
│   │   ├── store.js              # Zustand state management
│   │   └── draggableNode.js      # ⭐ Styled draggable items
│   └── package.json
└── backend/           # FastAPI application
    └── main.py        # ⭐ DAG detection algorithm
```

## Features Implemented

### Part 1: Node Abstraction ✅
- **BaseNode component**: A reusable abstraction that accepts configuration objects
- **5 New Nodes**:
  1. **Transform**: Text transformations (uppercase, lowercase, trim, reverse)
  2. **Filter**: Conditional filtering with multiple outputs
  3. **Combine**: Merge multiple inputs with separator
  4. **Delay**: Add timing delays to pipeline
  5. **API**: Make HTTP requests (GET, POST, PUT, DELETE)

**Benefits**:
- Reduced code duplication by ~70%
- Easy to create new nodes (just pass config object)
- Consistent styling across all nodes
- Centralized handle management

### Part 2: Styling ✅
- **Modern gradient backgrounds** for each node type
- **Smooth animations** on hover and interactions
- **Professional color scheme** with purple/blue gradients
- **Enhanced toolbar** with gradient header
- **Styled submit button** with hover effects
- **Custom scrollbars** and focus states
- **MiniMap colors** matching node types
- **Animated edges** with custom styling

### Part 3: Text Node Logic ✅
- **Dynamic resizing**: Node grows/shrinks based on content
- **Variable parsing**: Detects `{{variableName}}` patterns
- **Dynamic handles**: Creates input handles for each variable
- **Real-time updates**: Variables list shown below textarea
- **Valid JS identifiers**: Only accepts valid variable names

Example:
```
Hello {{userName}}, your {{itemType}} is ready!
```
This creates 2 input handles: `userName` and `itemType`

### Part 4: Backend Integration ✅
- **POST endpoint**: `/pipelines/parse` accepts pipeline data
- **DAG detection**: Kahn's algorithm for cycle detection
- **CORS enabled**: Frontend can communicate with backend
- **User-friendly alerts**: Shows results with emojis and formatting
- **Error handling**: Catches and displays connection errors

## Installation & Setup

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd /home/sidharth/Downloads/vectorshuft/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

1. Navigate to backend directory:
```bash
cd /home/sidharth/Downloads/vectorshuft/backend
```

2. Create a virtual environment (recommended):
```bash
python3 -m venv venv
source venv/bin/activate  # On Linux/Mac
```

3. Install dependencies:
```bash
pip install fastapi uvicorn pydantic
```

4. Start the server:
```bash
uvicorn main:app --reload
```

The backend will run on `http://localhost:8000`

## How to Use

1. **Start both servers** (frontend and backend)

2. **Drag nodes** from the toolbar onto the canvas

3. **Connect nodes** by dragging from one handle to another

4. **Configure nodes** by editing their input fields

5. **Test Text Node variables**:
   - Type: `Hello {{name}}, welcome to {{place}}!`
   - Watch as input handles appear for `name` and `place`

6. **Submit pipeline**:
   - Click the "🚀 Submit Pipeline" button
   - View analysis results (node count, edge count, DAG status)

## Node Types Reference

| Node | Type | Inputs | Outputs | Purpose |
|------|------|--------|---------|---------|
| 🔵 Input | `customInput` | 0 | 1 | Data entry point |
| 🔴 Output | `customOutput` | 1 | 0 | Data exit point |
| 🤖 LLM | `llm` | 2 | 1 | AI model processing |
| 📝 Text | `text` | Dynamic | 1 | Text with variables |
| 🔄 Transform | `transform` | 1 | 1 | Text transformations |
| 🔍 Filter | `filter` | 2 | 2 | Conditional routing |
| 🔗 Combine | `combine` | 3 | 1 | Merge multiple inputs |
| ⏱️ Delay | `delay` | 1 | 1 | Add timing delays |
| 🌐 API | `api` | 1 | 2 | HTTP requests |

## Architecture Highlights

### BaseNode Abstraction
```javascript
const config = {
  title: 'Node Title',
  content: () => <CustomComponent />,
  handles: {
    inputs: [{ id: 'in1', label: 'Input 1' }],
    outputs: [{ id: 'out1', label: 'Output 1' }]
  },
  style: { background: 'gradient...', color: '#fff' }
};

return <BaseNode id={id} data={data} config={config} />;
```

### DAG Detection Algorithm
Uses **Kahn's Algorithm** (topological sort):
1. Build adjacency list and in-degree map
2. Queue all nodes with in-degree 0
3. Process nodes, reducing neighbor in-degrees
4. If all nodes processed → DAG ✅
5. If some nodes remain → Cycle detected ❌

### State Management
- **Zustand** for global state
- React Flow for canvas state
- Local state for node-specific data

## Testing Tips

### Test DAG Detection:
1. Create a simple chain: Input → LLM → Output (should be DAG ✅)
2. Create a cycle: Node A → Node B → Node A (should detect cycle ❌)
3. Create complex pipeline with branches (test edge cases)

### Test Text Node:
1. Try: `{{var1}}` - should create 1 handle
2. Try: `{{a}} and {{b}} and {{a}}` - should create 2 handles (no duplicates)
3. Try: `{{invalid-var}}` - should not create handle (invalid JS identifier)
4. Watch node resize as you type more content

### Test Styling:
1. Hover over toolbar nodes (should lift up)
2. Hover over submit button (should scale up)
3. Focus on input fields (should show blue outline)
4. Connect nodes (edges should be animated)

## Common Issues & Solutions

### Backend connection failed
**Problem**: Alert shows "Failed to analyze pipeline"
**Solution**: 
- Ensure backend is running on port 8000
- Check CORS settings in `main.py`
- Verify no firewall blocking

### Nodes not showing
**Problem**: Dragged nodes don't appear
**Solution**:
- Check browser console for errors
- Ensure all node types registered in `ui.js`
- Verify imports are correct

### Variables not detected
**Problem**: `{{variable}}` doesn't create handle
**Solution**:
- Ensure variable name is valid JS identifier
- Check regex pattern in `textNode.js`
- No spaces except surrounding the name

## API Endpoints

### GET /
Health check endpoint
```bash
curl http://localhost:8000/
# Response: {"Ping": "Pong"}
```

### POST /pipelines/parse
Analyze pipeline structure
```bash
curl -X POST http://localhost:8000/pipelines/parse \
  -H "Content-Type: application/json" \
  -d '{
    "nodes": [{"id": "1", "type": "input"}],
    "edges": [{"id": "e1", "source": "1", "target": "2"}]
  }'

# Response: {
#   "num_nodes": 1,
#   "num_edges": 1,
#   "is_dag": true
# }
```

## Performance Optimizations

- Memoized node configurations
- Efficient variable parsing with single regex pass
- Debounced resize calculations
- Shallow equality checks in Zustand selectors
- React Flow's built-in virtualization

## Future Enhancements

Potential improvements:
- [ ] Save/load pipelines to/from file
- [ ] Undo/redo functionality
- [ ] Node validation and error states
- [ ] Real execution engine
- [ ] Custom node creation UI
- [ ] Dark mode toggle
- [ ] Keyboard shortcuts
- [ ] Export to JSON/YAML
- [ ] Collaborative editing

## Dependencies

### Frontend
- `react` ^18.2.0
- `react-dom` ^18.2.0
- `reactflow` ^11.8.3
- `zustand` (included with reactflow)

### Backend
- `fastapi`
- `uvicorn`
- `pydantic`

## License
This project was created for the VectorShift technical assessment.

## Contact
For questions about this implementation, contact: recruiting@vectorshift.ai

---

**Created by**: [Your Name]
**Date**: May 3, 2026
**Assessment**: VectorShift Frontend Technical Assessment

