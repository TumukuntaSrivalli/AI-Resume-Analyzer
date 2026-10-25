import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, CheckCircle2, Code, HelpCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import { apiClient } from '../api';

const CareerDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [career, setCareer] = useState<any>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [skillStatuses, setSkillStatuses] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchCareer(id);
    }
  }, [id]);

  const fetchCareer = async (careerId: string) => {
    try {
      const res = await apiClient.get(`/careers/${careerId}`);
      setCareer(res.data);
      if (res.data.skill_graph && res.data.skill_graph.length > 0) {
        setSelectedNode(res.data.skill_graph[0]);
        const initialStatus: Record<string, string> = {};
        res.data.skill_graph.forEach((node: any) => {
          initialStatus[node.id] = node.status || 'Not started';
        });
        setSkillStatuses(initialStatus);
      }
    } catch {
      // Fallback
      setCareer(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleNodeStatus = async (nodeId: string, nodeLabel: string) => {
    const current = skillStatuses[nodeId] || 'Not started';
    const nextStatus = current === 'Completed' ? 'In progress' : current === 'In progress' ? 'Not started' : 'Completed';
    
    setSkillStatuses(prev => ({ ...prev, [nodeId]: nextStatus }));

    try {
      await apiClient.put('/learning/progress', {
        skill_name: nodeLabel,
        career_id: id,
        status: nextStatus
      });
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ padding: '60px 5%', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)' }}>Loading pathway details...</p>
        </main>
      </div>
    );
  }

  if (!career) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ padding: '60px 5%', textAlign: 'center' }}>
          <h2>Career Path Not Found</h2>
          <button className="btn-secondary" onClick={() => navigate('/careers')} style={{ marginTop: '16px' }}>
            Back to Careers
          </button>
        </main>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <main style={{ flex: 1, padding: '36px 5% 60px', maxWidth: '1360px', margin: '0 auto', width: '100%' }}>
        <button
          className="btn-secondary"
          onClick={() => navigate('/careers')}
          style={{ marginBottom: '24px', fontSize: '0.85rem' }}
        >
          <ArrowLeft size={16} /> Back to Career Paths
        </button>

        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--violet)', fontWeight: 800, fontSize: '0.75rem', textTransform: 'uppercase' }}>
            <Compass size={14} /> SPECIALIZATION BLUEPRINT
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
            {career.title} <span className="devanagari" style={{ fontSize: '1.4rem', color: 'var(--violet)' }}>({career.devanagari})</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '780px', marginTop: '6px', lineHeight: 1.6 }}>
            {career.description}
          </p>
        </div>

        {/* ── INTERACTIVE SVG SKILL GRAPH ── */}
        <div className="glass-panel" style={{ marginBottom: '36px', padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Interactive Competency Graph
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Click a skill node to inspect prerequisite links, learning objectives, and toggle status.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '14px', fontSize: '0.75rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)' }}>
                ● Completed
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--violet)' }}>
                ● In Progress
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
                ● Not Started
              </span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px', alignItems: 'start' }}>
            {/* SVG Visualizer */}
            <div style={{ background: 'var(--input-bg)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '20px', overflowX: 'auto' }}>
              <svg width="560" height="260" viewBox="0 0 560 260" style={{ width: '100%', minWidth: '500px' }}>
                {/* Connecting Graph Lines */}
                <line x1="100" y1="100" x2="220" y2="100" stroke="var(--glass-border)" strokeWidth="2.5" />
                <line x1="220" y1="100" x2="340" y2="100" stroke="var(--glass-border)" strokeWidth="2.5" />
                <line x1="340" y1="100" x2="460" y2="100" stroke="var(--glass-border)" strokeWidth="2.5" />
                <line x1="220" y1="100" x2="220" y2="190" stroke="var(--glass-border)" strokeWidth="2.5" />
                <line x1="340" y1="100" x2="340" y2="190" stroke="var(--glass-border)" strokeWidth="2.5" />

                {/* Nodes */}
                {(career.skill_graph || []).map((node: any) => {
                  const status = skillStatuses[node.id] || node.status || 'Not started';
                  const isSelected = selectedNode?.id === node.id;
                  const nodeColor = status === 'Completed' ? '#10B981' : status === 'In progress' ? '#8B5CF6' : '#64748B';

                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={node.x || 100}
                        cy={node.y || 100}
                        r={isSelected ? "22" : "18"}
                        fill="var(--card-bg)"
                        stroke={nodeColor}
                        strokeWidth={isSelected ? "3.5" : "2.5"}
                      />
                      <circle
                        cx={node.x || 100}
                        cy={node.y || 100}
                        r="6"
                        fill={nodeColor}
                      />
                      <text
                        x={node.x || 100}
                        y={(node.y || 100) + 32}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="inherit"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Node Detail Pane */}
            {selectedNode && (
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '20px' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--violet)', textTransform: 'uppercase' }}>
                  {selectedNode.category || 'Competency Node'}
                </div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0 10px' }}>
                  {selectedNode.label}
                </h4>

                <div style={{ marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status: </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color:
                        (skillStatuses[selectedNode.id] || 'Not started') === 'Completed'
                          ? 'var(--success)'
                          : (skillStatuses[selectedNode.id] || 'Not started') === 'In progress'
                          ? 'var(--violet)'
                          : 'var(--text-muted)'
                    }}
                  >
                    {skillStatuses[selectedNode.id] || 'Not started'}
                  </span>
                </div>

                <button
                  className="btn-secondary"
                  style={{ width: '100%', fontSize: '0.82rem', marginBottom: '12px' }}
                  onClick={() => toggleNodeStatus(selectedNode.id, selectedNode.label)}
                >
                  <CheckCircle2 size={14} /> Toggle Competency Status
                </button>

                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Finishing practice exercises does not automatically mark a skill as mastered. Review your code and attach verifiable proof.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Three Stage Roadmap */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '36px' }}>
          <div className="glass-panel">
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--cyan)', textTransform: 'uppercase' }}>
              Level 1 • Beginner
            </span>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '6px 0 10px' }}>
              Foundations
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {career.beginner_path}
            </p>
          </div>

          <div className="glass-panel">
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--violet)', textTransform: 'uppercase' }}>
              Level 2 • Intermediate
            </span>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '6px 0 10px' }}>
              Architecture &amp; Scaling
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {career.intermediate_path}
            </p>
          </div>

          <div className="glass-panel">
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--secondary)', textTransform: 'uppercase' }}>
              Level 3 • Advanced
            </span>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '6px 0 10px' }}>
              Production Engineering
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {career.advanced_path}
            </p>
          </div>
        </div>

        {/* Real Projects & Interview Topics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
          <div className="glass-panel">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Code size={18} style={{ color: 'var(--primary)' }} /> Real Capstone Projects
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {(career.projects || []).map((p: any, i: number) => (
                <div key={i} style={{ background: 'var(--input-bg)', padding: '16px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>{p.title}</h5>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, background: 'var(--primary-subtle)', color: 'var(--primary)', padding: '2px 6px', borderRadius: '4px' }}>
                      {p.difficulty}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '8px' }}>
                    {p.description}
                  </p>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <strong>Expected deliverables: </strong>{p.deliverables}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <HelpCircle size={18} style={{ color: 'var(--cyan)' }} /> Priority Interview Questions
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {(career.interview_topics || []).map((topic: string, i: number) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '12px 14px',
                    background: 'var(--input-bg)',
                    borderRadius: '10px',
                    border: '1px solid var(--glass-border)',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5
                  }}
                >
                  <span style={{ color: 'var(--violet)', fontWeight: 800, flexShrink: 0 }}>0{i + 1}.</span>
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CareerDetailPage;
