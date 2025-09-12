# Feature Orchestrator Command

**Command:** `/feature-orchestrator`

**Description:** Complete end-to-end feature development orchestration with automated planning, implementation, and validation cycles including background task cleanup.

## Usage

```
/feature-orchestrator <feature-description> [--mode=<mode>] [--cleanup-interval=<seconds>]
```

**Parameters:**
- `feature-description`: Detailed description of the feature to implement
- `mode`: Optional mode (`full|planning-only|implementation-only|validation-only`) - defaults to `full`
- `cleanup-interval`: Background task cleanup interval in seconds - defaults to `300` (5 minutes)

**Examples:**
```bash
/feature-orchestrator "Create a real-time chat interface with message bubbles and typing indicators"
/feature-orchestrator "Implement dark mode toggle with system preference detection" --mode=full
/feature-orchestrator "Add user authentication with OAuth providers" --cleanup-interval=180
```

## Feedback Chaining System

The orchestrator implements a sophisticated feedback chaining system where each phase receives comprehensive context from previous phases:

### 🔄 Inter-Phase Communication Flow

```
Phase 1 (Planning)
├── Input: Feature description + Current codebase analysis
├── Output: Planning specifications + Design documents
└── Feeds into: Phase 2 Implementation

Phase 2 (Implementation)  
├── Input: Planning results + Implementation context
├── Output: Built components + Technical details
└── Feeds into: Phase 3 Validation

Phase 3 (Validation)
├── Input: Planning specs + Implementation results + Live app
├── Output: Validation report + Gap analysis
└── Feeds into: Final report generation
```

### 📋 Context Analysis for Each Phase

**Phase 1 Context (Planning):**
- Current codebase structure and file organization
- Existing component patterns and design system
- Technology stack and dependency analysis
- Architecture patterns and state management approach

**Phase 2 Context (Implementation):**
- ALL planning documents and specifications from Phase 1
- Planning results summary and key decisions
- Current implementation status and existing components
- Project structure and dependency requirements
- Specific implementation roadmap to follow

**Phase 3 Context (Validation):**
- Original planning specifications for comparison
- Implementation results and components built
- Live application status and server information
- Build status and performance metrics
- Gap analysis requirements between planned vs. implemented

### 🎯 Feedback Integration Points

**Planning → Implementation:**
```typescript
// Implementation agent receives:
{
  planningDocuments: [
    'comprehensive-layout-plan.md',
    'visual-wireframes-reference.md', 
    'implementation-roadmap.md',
    'technical-architecture.md'
  ],
  planningResults: {
    designDecisions: "Key UI/UX choices made",
    technicalApproach: "Architecture and patterns defined",
    implementationSteps: "Step-by-step development guide",
    requirementsDetails: "Detailed feature specifications"
  }
}
```

**Implementation → Validation:**
```typescript
// Validation agent receives:
{
  originalPlanningSpecs: "Complete planning phase results",
  implementationResults: {
    componentsCreated: ["Component1.tsx", "Component2.tsx"],
    technicalDetails: "How features were implemented", 
    designChoices: "Styling and UX implementation decisions",
    integrationApproach: "How new features fit with existing code"
  },
  comparisonRequirements: "Point-by-point validation needs"
}
```

### 🔗 Prompt Engineering for Feedback Chain

Each agent receives a comprehensive prompt that includes:

1. **Complete Context from Previous Phases**
2. **Specific Instructions for Using Previous Results**
3. **Clear Requirements for Output Format**
4. **Integration Guidelines for Seamless Handoff**

Example Implementation Phase Prompt Structure:
```
PLANNING PHASE RESULTS:
[Complete summary of planning decisions]

PLANNING DOCUMENTS TO READ:
[List of all documents to analyze]

IMPLEMENTATION REQUIREMENTS:
1. Read ALL planning documents thoroughly
2. Follow specifications exactly as documented
3. Use implementation roadmap step-by-step
...

FEEDBACK INTEGRATION:
- Use planning feedback to guide structure
- Follow design specifications precisely
- Implement exactly as described in docs
...
```

## Orchestration Flow

### Phase 1: Planning & Design (ui-ux-validator)
1. **Requirements Analysis**
   - Analyze feature requirements and user needs
   - Research existing patterns and best practices
   - Define success criteria and acceptance tests

2. **UI/UX Design Planning**
   - Create comprehensive layout specifications
   - Design visual wireframes and mockups
   - Define responsive breakpoints and interactions
   - Establish accessibility requirements
   - Generate implementation roadmap

3. **Technical Architecture**
   - Define component structure and data flow
   - Specify state management approach
   - Plan API integrations and data schemas
   - Identify performance considerations

**Deliverables:**
- `comprehensive-layout-plan.md` - Master design document
- `visual-wireframes-reference.md` - Visual interface mockups  
- `implementation-roadmap.md` - Developer implementation guide
- `technical-architecture.md` - System design specifications

### Phase 2: Implementation (react-ui-implementer)
1. **Project Setup**
   - Analyze existing codebase structure
   - Install required dependencies
   - Configure build tools and linting
   - Set up development environment

2. **Component Development**
   - Create TypeScript interfaces and types
   - Build React components following design specs
   - Implement state management and business logic
   - Add styling with responsive design
   - Integrate with existing systems

3. **Feature Integration**
   - Connect components to data sources
   - Implement real-time functionality
   - Add error handling and loading states
   - Optimize performance and accessibility
   - Write comprehensive documentation

**Deliverables:**
- Fully implemented React TypeScript components
- State management with proper typing
- Responsive CSS with modern design patterns
- Integration tests and documentation
- Development server running the feature

### Phase 3: Validation & Quality Assurance (ui-ux-validator)
1. **Visual Validation**
   - Start development server and navigate application
   - Capture screenshots across multiple device sizes
   - Compare implementation against original design specs
   - Validate color schemes, typography, and spacing

2. **Functional Testing**
   - Test all interactive elements and user flows
   - Verify responsive behavior on different screen sizes
   - Check accessibility compliance (ARIA, keyboard nav)
   - Monitor console for errors and performance issues
   - Validate network requests and data handling

3. **Quality Assessment**
   - Generate comprehensive validation report
   - Identify gaps between spec and implementation
   - Provide improvement recommendations
   - Assign priority levels to found issues
   - Create action items for follow-up work

**Deliverables:**
- Detailed validation report with screenshots
- Issue tracking with severity classifications
- Performance metrics and recommendations
- Accessibility audit results
- Production readiness assessment

## Background Task Management

The orchestrator automatically manages background processes:

### Cleanup Operations
- **Process Monitoring**: Tracks all background bash processes
- **Duplicate Detection**: Identifies and removes duplicate dev servers
- **Resource Management**: Monitors memory and CPU usage
- **Cleanup Intervals**: Automatically cleans up every 5 minutes (configurable)
- **Graceful Shutdown**: Ensures proper process termination

### Cleanup Schedule
```
Every 5 minutes (or specified interval):
├── Check running bash processes
├── Identify stale/duplicate processes
├── Kill unnecessary background tasks
├── Verify required services are running
└── Log cleanup activities
```

## Implementation Script

When this command is executed, it performs the following orchestration:

```typescript
async function orchestrateFeatureDevelopment(
  featureDescription: string,
  mode: 'full' | 'planning-only' | 'implementation-only' | 'validation-only' = 'full',
  cleanupInterval: number = 300
) {
  // Initialize todo tracking
  await initializeTodoList(featureDescription);
  
  // Start background cleanup scheduler
  const cleanupScheduler = startBackgroundCleanup(cleanupInterval);
  
  // Phase results for chaining feedback
  let planningResult = null;
  let implementationResult = null;
  let validationResult = null;
  
  try {
    if (mode === 'full' || mode === 'planning-only') {
      // Phase 1: UI/UX Planning & Design
      planningResult = await executePlanningPhase(featureDescription);
      await performCleanup();
    }
    
    if (mode === 'full' || mode === 'implementation-only') {
      // Phase 2: React Implementation (with planning feedback)
      implementationResult = await executeImplementationPhase(planningResult);
      await performCleanup();
    }
    
    if (mode === 'full' || mode === 'validation-only') {
      // Phase 3: Validation & QA (with planning + implementation feedback)
      validationResult = await executeValidationPhase(planningResult, implementationResult);
      await performCleanup();
    }
    
    // Final cleanup and summary with all phase results
    await generateFinalReport(planningResult, implementationResult, validationResult);
    
  } finally {
    // Always cleanup on completion
    clearInterval(cleanupScheduler);
    await performFinalCleanup();
  }
}

async function executePlanningPhase(featureDescription: string) {
  updateTodo('planning', 'in_progress');
  
  // Phase 1: Planning gets the original feature description and current codebase context
  const currentCodebase = await analyzeCurrentCodebase();
  
  const planningResult = await callAgent('ui-ux-validator', {
    prompt: `Create a comprehensive feature plan for: "${featureDescription}"

CURRENT CODEBASE CONTEXT:
${currentCodebase.summary}

Key files and structure:
${currentCodebase.structure}

Existing components and patterns:
${currentCodebase.patterns}

Current tech stack:
${currentCodebase.techStack}

PLANNING REQUIREMENTS:
1. Analyze the feature requirements in context of the existing codebase
2. Design UI/UX that fits with current design patterns and theme
3. Create comprehensive layout specifications that integrate well
4. Design visual wireframes that match existing component library
5. Generate implementation roadmap considering existing architecture
6. Define technical architecture that leverages current systems

DELIVERABLES NEEDED:
- comprehensive-layout-plan.md (detailed design specifications)
- visual-wireframes-reference.md (visual mockups and layouts) 
- implementation-roadmap.md (step-by-step development guide)
- technical-architecture.md (component structure and data flow)

Focus on creating specifications that the react-ui-implementer can use to build components that integrate seamlessly with the existing codebase.`,
    
    task: 'comprehensive-feature-planning',
    description: featureDescription
  });
  
  updateTodo('planning', 'completed');
  return planningResult;
}

async function executeImplementationPhase(planningResult) {
  updateTodo('implementation', 'in_progress');
  
  // Phase 2: Implementation gets planning results and current implementation status
  const currentImplementation = await analyzeCurrentImplementation();
  
  const implementationResult = await callAgent('react-ui-implementer', {
    prompt: `Implement React TypeScript components based on the planning specifications.

PLANNING PHASE RESULTS:
${planningResult ? planningResult.summary : 'No planning phase results available'}

PLANNING DOCUMENTS TO READ:
${planningResult ? planningResult.documentsCreated.join('\n') : ''}
- Read ALL planning documents thoroughly before starting implementation
- Follow the design specifications exactly as documented
- Use the implementation roadmap as your step-by-step guide

CURRENT IMPLEMENTATION STATUS:
${currentImplementation.summary}

Existing components:
${currentImplementation.components}

Current file structure:
${currentImplementation.structure}

Dependencies and setup:
${currentImplementation.dependencies}

IMPLEMENTATION REQUIREMENTS:
1. Read and understand ALL planning documents created in Phase 1
2. Follow the comprehensive layout plan specifications exactly
3. Implement components that match the visual wireframes precisely  
4. Use the technical architecture defined in planning
5. Follow the implementation roadmap step-by-step
6. Integrate seamlessly with existing codebase patterns
7. Maintain TypeScript strict mode compliance
8. Ensure responsive design across all breakpoints
9. Implement accessibility features as specified
10. Add proper error handling and loading states

FEEDBACK INTEGRATION:
- Use planning feedback to guide component structure
- Follow design specifications for styling and layout
- Implement features exactly as described in planning documents
- Maintain consistency with existing component patterns

Focus on creating production-ready components that exactly match the planning specifications while integrating seamlessly with the current codebase.`,
    
    task: 'implement-react-components-with-planning-feedback'
  });
  
  updateTodo('implementation', 'completed');
  return implementationResult;
}

async function executeValidationPhase(planningResult, implementationResult) {
  updateTodo('validation', 'in_progress');
  
  // Phase 3: Validation gets both planning specs and implementation details
  const currentValidationContext = await analyzeValidationContext();
  
  const validationResult = await callAgent('ui-ux-validator', {
    prompt: `Validate the React implementation against the original planning specifications.

ORIGINAL PLANNING SPECIFICATIONS:
${planningResult ? planningResult.summary : 'No planning results available'}

Planning documents to compare against:
${planningResult ? planningResult.documentsCreated.join('\n') : ''}

IMPLEMENTATION RESULTS:
${implementationResult ? implementationResult.summary : 'No implementation results available'}

Components implemented:
${implementationResult ? implementationResult.componentsCreated.join('\n') : ''}

Implementation details:
${implementationResult ? implementationResult.technicalDetails : ''}

CURRENT APPLICATION STATUS:
${currentValidationContext.serverStatus}
${currentValidationContext.buildStatus}
${currentValidationContext.applicationStructure}

VALIDATION REQUIREMENTS:
1. Read ALL original planning documents to understand specifications
2. Analyze the implemented components and compare to planning specs
3. Start the development server and test the live application
4. Capture screenshots across desktop, tablet, and mobile viewports
5. Test all functionality defined in the planning specifications
6. Validate visual design matches the wireframes and layout plan
7. Check responsive behavior at all defined breakpoints
8. Verify accessibility compliance as specified in planning
9. Monitor console for errors, warnings, and performance issues
10. Test user interactions and state management

FEEDBACK INTEGRATION:
- Compare implementation against planning specifications point-by-point
- Identify gaps between planned features and actual implementation
- Validate that implementation decisions align with original design intent
- Assess whether technical architecture was followed correctly
- Check if all requirements from planning phase were addressed

VALIDATION DELIVERABLES:
- Comprehensive validation report with screenshots
- Gap analysis between planning specs and implementation
- Issue tracking with severity levels and recommendations
- Performance metrics and accessibility audit results
- Production readiness assessment

Focus on thorough validation that ensures the implementation meets all planning specifications and provides actionable feedback for any needed improvements.`,
    
    task: 'validate-implementation-against-planning-specs'
  });
  
  updateTodo('validation', 'completed');
  return validationResult;
}

// Context Analysis Functions for Feedback Chaining
async function analyzeCurrentCodebase() {
  const structure = await getCodebaseStructure();
  const patterns = await identifyComponentPatterns();
  const techStack = await analyzeTechStack();
  
  return {
    summary: `Current codebase analysis for context-aware planning`,
    structure: structure,
    patterns: patterns,
    techStack: techStack
  };
}

async function analyzeCurrentImplementation() {
  const components = await listExistingComponents();
  const structure = await getProjectStructure();
  const dependencies = await getDependencyInfo();
  
  return {
    summary: `Current implementation status for informed development`,
    components: components,
    structure: structure,
    dependencies: dependencies
  };
}

async function analyzeValidationContext() {
  const serverStatus = await checkDevServerStatus();
  const buildStatus = await checkBuildStatus();
  const appStructure = await getApplicationStructure();
  
  return {
    serverStatus: serverStatus,
    buildStatus: buildStatus,
    applicationStructure: appStructure
  };
}

async function performCleanup() {
  // Get all running bash processes
  const processes = await getBashProcesses();
  
  // Identify duplicates and stale processes
  const toCleanup = identifyProcessesToCleanup(processes);
  
  // Kill unnecessary processes
  for (const processId of toCleanup) {
    await killBashProcess(processId);
  }
  
  // Ensure required services are running
  await ensureRequiredServicesRunning();
}

function startBackgroundCleanup(intervalSeconds: number) {
  return setInterval(async () => {
    await performCleanup();
    console.log(`Background cleanup completed at ${new Date().toISOString()}`);
  }, intervalSeconds * 1000);
}
```

## Error Handling & Recovery

The orchestrator includes comprehensive error handling:

### Retry Logic
- **Agent Failures**: Automatic retry with exponential backoff
- **Network Issues**: Retry network requests up to 3 times
- **Build Failures**: Attempt to resolve common build issues automatically

### Fallback Strategies
- **Agent Unavailable**: Fall back to simpler implementation approaches
- **Resource Constraints**: Reduce parallel processing and cleanup more aggressively
- **Dependency Issues**: Attempt automatic dependency resolution

### Recovery Mechanisms
- **State Persistence**: Save progress at each phase completion
- **Resume Capability**: Resume from last successful checkpoint
- **Cleanup on Failure**: Ensure no orphaned processes remain

## Success Metrics

The orchestrator tracks and reports on:

### Planning Phase Success
- ✅ Comprehensive design specifications generated
- ✅ Implementation roadmap with clear milestones
- ✅ Technical architecture documented
- ✅ Acceptance criteria defined

### Implementation Phase Success  
- ✅ All components successfully implemented
- ✅ Build passes without errors
- ✅ Development server starts successfully
- ✅ TypeScript compilation successful
- ✅ Linting passes with no violations

### Validation Phase Success
- ✅ Visual implementation matches design specs (>85% accuracy)
- ✅ All functional requirements verified
- ✅ Accessibility compliance confirmed
- ✅ Performance benchmarks met
- ✅ Cross-device compatibility validated

### Overall Success
- ✅ End-to-end feature development completed
- ✅ Production-ready implementation delivered
- ✅ Documentation and testing complete
- ✅ No critical or high-priority issues remaining
- ✅ Background processes properly cleaned up

## Usage Notes

- **Parallel Execution**: Agents run in parallel where possible for optimal performance
- **Resource Monitoring**: Automatically monitors system resources and adjusts accordingly
- **Progress Tracking**: Real-time progress updates with todo list management
- **Comprehensive Logging**: Detailed logs of all orchestration activities
- **Cleanup Automation**: Prevents resource leaks and process accumulation

## Feedback Chaining Benefits

The sophisticated feedback chaining system provides several key advantages:

### 🎯 **Continuity & Context Preservation**
- No information loss between phases
- Agents build upon previous decisions rather than starting fresh
- Consistent design language and technical approach throughout

### 📈 **Iterative Improvement** 
- Each phase can refine and improve upon previous work
- Validation feedback can trigger implementation adjustments
- Continuous learning and adaptation throughout the process

### 🔄 **Coherent Integration**
- Implementation follows planning specifications exactly
- Validation compares against original intentions
- Final result aligns with initial vision and requirements

### 🚀 **Professional Quality Output**
- Prevents disconnected or inconsistent deliverables
- Ensures all phases work toward the same goal
- Produces production-ready, well-documented features

### 📊 **Comprehensive Tracking**
- Full audit trail of decisions and implementations
- Clear reasoning for all technical choices
- Traceable connection from requirements to final result

### Example Feedback Chain Success Pattern:
```
Planning Phase:
├── "Design a modal with dark theme integration"
├── Creates: detailed-modal-specs.md
└── Specifies: exact colors, animations, responsive behavior

Implementation Phase:
├── Reads: detailed-modal-specs.md 
├── Builds: Modal.tsx with exact specifications
└── Documents: component props, usage examples

Validation Phase:
├── Compares: Modal.tsx vs detailed-modal-specs.md
├── Tests: all specified behaviors and responsive breakpoints
└── Confirms: 95% specification compliance achieved
```

This feedback chaining ensures that the `/feature-orchestrator` command delivers cohesive, high-quality features that meet all original requirements while integrating seamlessly with existing codebases.

## Technical Implementation Notes

The feedback chaining is implemented through:
- **Structured result objects** passed between phases
- **Comprehensive prompt engineering** that includes all relevant context
- **Document path references** for agents to read previous outputs
- **Context analysis functions** that gather current state information
- **Result validation** to ensure information flows correctly

This command provides a complete automated workflow for professional feature development with built-in quality assurance, resource management, and intelligent feedback chaining between all phases.