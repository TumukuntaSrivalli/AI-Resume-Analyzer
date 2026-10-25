import { useState, useEffect } from 'react';
import { 
  Award, ExternalLink, Plus, Trash2, CheckCircle2, 
  FolderGit2, Globe, FileCode, CheckSquare, Sparkles 
} from 'lucide-react';
import Navbar from '../components/Navbar';

interface EvidenceItem {
  id: string;
  title: string;
  category: 'Code Repository' | 'Live Deployment' | 'Certification' | 'Technical Writing';
  url: string;
  tags: string[];
  description: string;
  verifiedStatus: string;
}

const DEFAULT_EVIDENCE: EvidenceItem[] = [
  {
    id: '1',
    title: 'Full-Stack Task & Workflow Hub',
    category: 'Code Repository',
    url: 'https://github.com/example/workflow-hub',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    description: 'Multi-tenant project management platform with JWT authentication, optimistic UI updates, and containerized deployment.',
    verifiedStatus: 'User-provided repository'
  },
  {
    id: '2',
    title: 'Workflow Hub Production Demo',
    category: 'Live Deployment',
    url: 'https://workflow-hub-demo.example.com',
    tags: ['Next.js', 'AWS ECS', 'CloudFront', 'PostgreSQL'],
    description: 'Public production deployment handling 500+ active mock tasks with sub-100ms API response latency.',
    verifiedStatus: 'Live demo link'
  },
  {
    id: '3',
    title: 'AWS Certified Cloud Practitioner',
    category: 'Certification',
    url: 'https://aws.amazon.com/certification/',
    tags: ['AWS', 'Cloud Architecture', 'IAM', 'VPC', 'S3'],
    description: 'Demonstrated foundational knowledge of AWS cloud compute, storage, databases, and shared security model.',
    verifiedStatus: 'Self-reported credential'
  }
];

export const PortfolioPage = () => {
  const [items, setItems] = useState<EvidenceItem[]>(() => {
    const saved = localStorage.getItem('kaushal_portfolio_items');
    return saved ? JSON.parse(saved) : DEFAULT_EVIDENCE;
  });

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<EvidenceItem['category']>('Code Repository');
  const [url, setUrl] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    localStorage.setItem('kaushal_portfolio_items', JSON.stringify(items));
  }, [items]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    const newItem: EvidenceItem = {
      id: Date.now().toString(),
      title: title.trim(),
      category: category,
      url: url.trim(),
      tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
      description: description.trim(),
      verifiedStatus: 'User-provided link'
    };

    setItems([newItem, ...items]);
    setTitle('');
    setUrl('');
    setTagsInput('');
    setDescription('');
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter((i) => i.category === activeCategory);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Header Breadcrumb & Sanskrit Title */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'var(--primary-glow)', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, marginBottom: '16px' }}>
            <Award size={14} />
            <span>Pramāṇa • प्रमाण — Verified Evidence & Artifacts</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '0 0 12px 0' }}>
            Portfolio Evidence & Proof of Work
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '780px', lineHeight: 1.6, margin: 0 }}>
            In software hiring, working software and code repositories provide decisive proof. Connect your GitHub repositories, live demo deployments, and certifications here.
          </p>
        </div>

        {/* Top Control Bar: Categories & Add Button */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '32px'
        }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['All', 'Code Repository', 'Live Deployment', 'Certification', 'Technical Writing'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '100px',
                  border: '1px solid var(--border-color)',
                  background: activeCategory === cat ? 'var(--primary)' : 'var(--card-bg)',
                  color: activeCategory === cat ? '#FFFFFF' : 'var(--text-main)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            className="btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
            style={{
              padding: '10px 20px',
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {showAddForm ? 'Cancel' : <><Plus size={16} /> Add Proof Item</>}
          </button>
        </div>

        {/* Add Evidence Modal / Inline Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddItem}
            style={{
              background: 'var(--card-bg)',
              border: '2px solid var(--primary)',
              borderRadius: '16px',
              padding: '28px',
              marginBottom: '36px',
              boxShadow: '0 12px 32px rgba(139, 92, 246, 0.15)'
            }}
          >
            <h3 style={{ margin: '0 0 20px 0', fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} style={{ color: 'var(--primary)' }} /> Add Verifiable Evidence
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                  ARTIFACT TITLE *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Distributed In-Memory Cache"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-alt)',
                    color: 'var(--text-main)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                  CATEGORY
                </label>
                <select
                  value={category}
                  onChange={(e: any) => setCategory(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-alt)',
                    color: 'var(--text-main)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="Code Repository">Code Repository (GitHub / GitLab)</option>
                  <option value="Live Deployment">Live Deployment / Demo</option>
                  <option value="Certification">Certification / Credential</option>
                  <option value="Technical Writing">Technical Writing / Case Study</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                  PUBLIC URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://github.com/username/project"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-alt)',
                    color: 'var(--text-main)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                  TECH STACK (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="Python, FastAPI, Docker, Redis"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-alt)',
                    color: 'var(--text-main)',
                    fontSize: '0.9rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                PROJECT DESCRIPTION & IMPACT (STAR formula recommended)
              </label>
              <textarea
                rows={3}
                placeholder="Explain the problem solved, architectural choices, and measurable results..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-alt)',
                  color: 'var(--text-main)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: 'transparent',
                  color: 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary" style={{ padding: '10px 24px' }}>
                Save Evidence Item
              </button>
            </div>
          </form>
        )}

        {/* Evidence Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: 'var(--card-shadow)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {item.category === 'Code Repository' && <FolderGit2 size={18} style={{ color: 'var(--primary)' }} />}
                    {item.category === 'Live Deployment' && <Globe size={18} style={{ color: 'var(--secondary)' }} />}
                    {item.category === 'Certification' && <Award size={18} style={{ color: '#10B981' }} />}
                    {item.category === 'Technical Writing' && <FileCode size={18} style={{ color: '#F59E0B' }} />}
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                      {item.category}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Delete ${item.title}`}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      color: 'var(--text-muted)'
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', fontWeight: 700 }}>
                  {item.title}
                </h3>

                <p style={{ margin: '0 0 16px 0', fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
                  {item.tags.map((t, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: 'var(--bg-alt)',
                        color: 'var(--text-main)',
                        fontSize: '0.75rem',
                        fontWeight: 600
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer: Verification status & direct link */}
              <div style={{
                paddingTop: '16px',
                borderTop: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={12} style={{ color: 'var(--secondary)' }} />
                  {item.verifiedStatus}
                </span>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--primary)',
                    textDecoration: 'none',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  Inspect Evidence <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Capstone Proof Standards Checklist */}
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '28px',
          boxShadow: 'var(--card-shadow)'
        }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckSquare size={20} style={{ color: 'var(--primary)' }} />
            The 5-Point Capstone Evidence Standard
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '0 0 20px 0', lineHeight: 1.5 }}>
            To distinguish yourself from thousands of candidate resumes with cookie-cutter tutorial clones, your primary project must fulfill these 5 standards:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px', color: 'var(--primary)' }}>1. Public Repository</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>Multi-commit history showing incremental development rather than a single monolithic dump.</div>
            </div>
            <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px', color: 'var(--primary)' }}>2. Architecture & Benchmarks</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>Clear system diagram explaining design decisions, database schemas, and latency benchmarks.</div>
            </div>
            <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px', color: 'var(--primary)' }}>3. Live Interactive Demo</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>Hosted publicly on Vercel, Render, AWS, or similar with pre-loaded mock data for instant testing.</div>
            </div>
            <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px', color: 'var(--primary)' }}>4. Automated Testing</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>Unit and integration test suites passing in CI (GitHub Actions) with 75%+ coverage.</div>
            </div>
            <div style={{ background: 'var(--bg-alt)', padding: '16px', borderRadius: '10px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px', color: 'var(--primary)' }}>5. Containerization</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>Multi-stage Dockerfile and docker-compose.yml for one-command local replication.</div>
            </div>
          </div>
        </div>

        {/* Honesty Notice */}
        <div style={{
          marginTop: '48px',
          padding: '18px 24px',
          borderRadius: '12px',
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          lineHeight: 1.6
        }}>
          <strong>Honesty Notice • निष्ठा:</strong> All portfolio links and credentials displayed are user-submitted artifacts. Kaushal Marg does not conduct third-party identity verification; reviewers are encouraged to independently verify repository commit logs and live domains.
        </div>
      </main>
    </div>
  );
};

export default PortfolioPage;
