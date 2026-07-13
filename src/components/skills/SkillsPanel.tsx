import { Puzzle, Play, Sparkles } from 'lucide-react';
import { PRESET_SKILLS } from '@shared/constants';

export function SkillsPanel() {
  return (
    <div className="side-panel">
      <div className="side-panel-header">
        <span className="side-panel-title">
          <Puzzle size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
          妙招
        </span>
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {PRESET_SKILLS.map(skill => (
            <div
              key={skill.name}
              style={{
                padding: 12, borderRadius: 12,
                border: '1px solid var(--border)', background: 'var(--bg-glass)',
                cursor: 'pointer', transition: 'all 0.15s',
              }}
              onClick={() => {
                // TODO: execute skill
              }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: `${skill.color}20`, color: skill.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 8, fontSize: 14,
              }}>
                <Play size={14} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{skill.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.4 }}>{skill.promptTemplate.slice(0, 60)}...</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
