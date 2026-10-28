import { useEffect, useState } from 'react';
import { Target, Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';

const SkillsPage = () => {
  const [skills, setSkills] = useState<any[]>([]);
  const [filter, setFilter] = useState('All');
  const [newSkillInput, setNewSkillInput] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await apiClient.get('/learning/progress');
      setSkills(res.data);
    } catch {
      setSkills([
        { id: 1, skill_name: 'Python', status: 'In progress', career_id: 'full-stack' },
        { id: 2, skill_name: 'SQL & Relational Schemas', status: 'Completed', career_id: 'full-stack' },
        { id: 3, skill_name: 'React.js', status: 'In progress', career_id: 'full-stack' },
        { id: 4, skill_name: 'Docker Containers', status: 'Not started', career_id: 'full-stack' },
        { id: 5, skill_name: 'AWS Cloud Primitives', status: 'Not started', career_id: 'full-stack' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (skillName: string, newStatus: string) => {
    setSkills(prev => prev.map(s => s.skill_name === skillName ? { ...s, status: newStatus } : s));
    try {
      await apiClient.put('/learning/progress', {
        skill_name: skillName,
        status: newStatus
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddSkill = async () => {
    if (!newSkillInput.trim()) return;
    const skillName = newSkillInput.trim();
    setNewSkillInput('');

    try {
      const res = await apiClient.put('/learning/progress', {
        skill_name: skillName,
        status: 'In progress'
      });
      setSkills(prev => [...prev.filter(s => s.skill_name !== skillName), res.data]);
    } catch (e) {
      console.error(e);
    }
  };

  const filteredSkills = skills.filter(s => {
    if (filter === 'All') return true;
    return s.status === filter;
  });

  const completedCount = skills.filter(s => s.status === 'Completed').length;
  const inProgressCount = skills.filter(s => s.status === 'In progress').length;
  const notStartedCount = skills.filter(s => s.status === 'Not started').length;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1, padding: '40px 5% 60px', maxWidth: '1360px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--violet)', fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <Target size={14} /> SKILL GAP MATRIX &amp; MASTERY LEDGER
            </div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px', letterSpacing: '-0.02em' }}>
              Skill Progression &amp; <span className="gradient-text">Gap Tracking</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', marginTop: '4px' }}>
              Keep an accurate, honest ledger of your verified competencies. Finishing tutorials does not auto-mark mastery.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', padding: '10px 18px', borderRadius: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--success)' }}>{completedCount}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Completed</div>
            </div>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', padding: '10px 18px', borderRadius: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--violet)' }}>{inProgressCount}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>In Progress</div>
            </div>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', padding: '10px 18px', borderRadius: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-muted)' }}>{notStartedCount}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Identified Gaps</div>
            </div>
          </div>
        </div>

        {/* Add Skill & Filter Row */}
        <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['All', 'In progress', 'Completed', 'Not started'].map(statusFilter => (
              <button
                key={statusFilter}
                className={filter === statusFilter ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                onClick={() => setFilter(statusFilter)}
              >
                {statusFilter}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', minWidth: '280px' }}>
            <input
              type="text"
              placeholder="Track a new skill..."
              value={newSkillInput}
              onChange={e => setNewSkillInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddSkill()}
              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
            />
            <button className="btn-secondary" onClick={handleAddSkill} style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
              <Plus size={16} /> Add
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading skills records...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '18px' }}>
            {filteredSkills.map(skill => (
              <div
                key={skill.skill_name}
                className="glass-panel"
                style={{
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderLeft: `4px solid ${
                    skill.status === 'Completed'
                      ? 'var(--success)'
                      : skill.status === 'In progress'
                      ? 'var(--violet)'
                      : 'var(--text-muted)'
                  }`
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {skill.skill_name}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background:
                          skill.status === 'Completed'
                            ? 'var(--success-subtle)'
                            : skill.status === 'In progress'
                            ? 'var(--violet-subtle)'
                            : 'var(--bg-subtle)',
                        color:
                          skill.status === 'Completed'
                            ? 'var(--success)'
                            : skill.status === 'In progress'
                            ? 'var(--violet)'
                            : 'var(--text-muted)'
                      }}
                    >
                      {skill.status}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
                    {skill.status === 'Completed'
                      ? 'Verified in candidate portfolio or substantiated through capstone repository.'
                      : skill.status === 'In progress'
                      ? 'Active learning milestone. Exercises and practical coding underway.'
                      : 'Flagged as an essential gap against target role requirements.'}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--glass-border)', paddingTop: '14px' }}>
                  <button
                    className="btn-secondary"
                    style={{ flex: 1, fontSize: '0.78rem', padding: '6px 10px' }}
                    onClick={() => handleStatusChange(skill.skill_name, 'Not started')}
                  >
                    Not started
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ flex: 1, fontSize: '0.78rem', padding: '6px 10px' }}
                    onClick={() => handleStatusChange(skill.skill_name, 'In progress')}
                  >
                    In progress
                  </button>
                  <button
                    className="btn-secondary"
                    style={{ flex: 1, fontSize: '0.78rem', padding: '6px 10px' }}
                    onClick={() => handleStatusChange(skill.skill_name, 'Completed')}
                  >
                    Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SkillsPage;
