import { ArrowLeft, ArrowRight, RotateCcw, RotateCw } from 'lucide-react';

interface NavigationBarProps {
  onBack?: () => void;
  onForward?: () => void;
  onRefresh?: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
}

export function NavigationBar({ onBack, onForward, onRefresh, canGoBack, canGoForward }: NavigationBarProps) {
  return (
    <div style={{ display: 'flex', gap: 2, marginRight: 8 }}>
      <button className="nav-btn" onClick={onBack} disabled={!canGoBack} title="后退">
        <ArrowLeft size={16} />
      </button>
      <button className="nav-btn" onClick={onForward} disabled={!canGoForward} title="前进">
        <ArrowRight size={16} />
      </button>
      <button className="nav-btn" onClick={onRefresh} title="刷新">
        <RotateCcw size={16} />
      </button>
    </div>
  );
}
