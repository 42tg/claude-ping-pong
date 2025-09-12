import './App.css';
import { AgentStatusPanel } from './components/AgentStatusPanel.tsx';
import { ControlPanel } from './components/ControlPanel.tsx';
import { Header } from './components/Header.tsx';
import { MessageVisualization } from './components/MessageVisualization.tsx';
import { StatusBar } from './components/StatusBar.tsx';
import { usePingPongDemo } from './hooks/usePingPongDemo.ts';

const App = () => {
  // Initialize the demo functionality
  usePingPongDemo();

  return (
    <>
      <Header />
      <div className="main-layout">
        <AgentStatusPanel />
        <MessageVisualization />
      </div>
      <ControlPanel />
      <StatusBar />
    </>
  );
};

export default App;
