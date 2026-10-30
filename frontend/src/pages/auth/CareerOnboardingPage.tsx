import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  GraduationCap, 
  School, 
  Calendar, 
  Code2, 
  Plus, 
  X, 
  Briefcase, 
  Sparkles, 
  Target, 
  BookOpen, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Loader2, 
  AlertCircle,
  Database,
  Cloud,
  Shield,
  Layers,
  Palette
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from '../../components/auth/AuthLayout';
import formStyles from './AuthForms.module.css';
import styles from './Onboarding.module.css';

interface OnboardingFormState {
  fullName: string;
  educationLevel: string;
  college: string;
  gradYear: number;
  skills: string[];
  careerInterests: string[];
  experienceLevel: string;
  targetRole: string;
  preferredLearningAreas: string[];
  careerObjective: string;
}

const CAREER_INTEREST_OPTIONS = [
  { id: 'Full-Stack Developer', label: 'Full-Stack Developer', icon: <Layers size={18} />, desc: 'End-to-end web architectures' },
  { id: 'AI/ML Engineer', label: 'AI/ML Engineer', icon: <Sparkles size={18} />, desc: 'LLMs, PyTorch & algorithms' },
  { id: 'Frontend Developer', label: 'Frontend Developer', icon: <Code2 size={18} />, desc: 'Modern React & intuitive interfaces' },
  { id: 'Backend Developer', label: 'Backend Developer', icon: <Database size={18} />, desc: 'Fast APIs, databases & microservices' },
  { id: 'Data Scientist', label: 'Data Scientist', icon: <Briefcase size={18} />, desc: 'Statistical modeling & predictive AI' },
  { id: 'Data Analyst', label: 'Data Analyst', icon: <Briefcase size={18} />, desc: 'BI insights, SQL & dashboards' },
  { id: 'Cloud Engineer', label: 'Cloud Engineer', icon: <Cloud size={18} />, desc: 'AWS, Docker & Kubernetes' },
  { id: 'Cybersecurity Analyst', label: 'Cybersecurity Analyst', icon: <Shield size={18} />, desc: 'Threat defense & security audit' },
  { id: 'UI/UX Designer', label: 'UI/UX Designer', icon: <Palette size={18} />, desc: 'Design systems & usability' }
];

const EXPERIENCE_OPTIONS = [
  { id: 'Student', label: 'Student', desc: 'Currently enrolled in university or high school' },
  { id: 'Fresher', label: 'Fresher', desc: 'Recent graduate entering the job market (0 years)' },
  { id: 'Beginner', label: 'Beginner', desc: 'Self-taught or early explorer (0 - 1 years)' },
  { id: 'Intermediate', label: 'Intermediate', desc: 'Working professional or solid builder (1 - 4 years)' },
  { id: 'Experienced Professional', label: 'Experienced Professional', desc: 'Senior or lead technologist (5+ years)' }
];

const SUGGESTED_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'React', 'Node.js', 
  'FastAPI', 'SQL', 'Docker', 'Git', 'Machine Learning', 
  'System Design', 'PostgreSQL', 'Tailwind CSS', 'AWS'
];

export const CareerOnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, saveOnboarding } = useAuth();

  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<OnboardingFormState>({
    fullName: user?.full_name || '',
    educationLevel: "Bachelor's Degree",
    college: '',
    gradYear: 2025,
    skills: ['React', 'JavaScript', 'Python'],
    careerInterests: ['Full-Stack Developer'],
    experienceLevel: 'Fresher',
    targetRole: 'Full-Stack Developer',
    preferredLearningAreas: ['System Design', 'Cloud Deployments'],
    careerObjective: ''
  });

  const [customSkillInput, setCustomSkillInput] = useState('');
  const [learningAreaInput, setLearningAreaInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate current step
  const validateCurrentStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      const trimmedName = formData.fullName.trim();
      if (!trimmedName) {
        newErrors.fullName = 'Full name is required.';
      } else if (trimmedName.length < 2) {
        newErrors.fullName = 'Name must be at least 2 characters.';
      } else if (/\d/.test(trimmedName)) {
        newErrors.fullName = 'Full name cannot contain numbers.';
      } else if (/[@#$%^&*()_+=\[\]{}|\\/<>?:;~`!]/.test(trimmedName)) {
        newErrors.fullName = 'Full name cannot contain special symbols.';
      }

      if (!formData.educationLevel.trim()) {
        newErrors.educationLevel = 'Education level is required.';
      }

      const trimmedCollege = formData.college.trim();
      if (!trimmedCollege) {
        newErrors.college = 'College or University name is required.';
      } else if (/^\d+$/.test(trimmedCollege)) {
        newErrors.college = 'College name cannot consist solely of numbers.';
      }

      if (formData.gradYear < 1980 || formData.gradYear > 2035) {
        newErrors.gradYear = 'Graduation year must be between 1980 and 2035.';
      }
    }

    if (step === 2) {
      if (formData.skills.length === 0) {
        newErrors.skills = 'Please select or add at least one core skill.';
      }
    }

    if (step === 3) {
      if (formData.careerInterests.length === 0) {
        newErrors.careerInterests = 'Please select at least one career interest.';
      }
    }

    if (step === 4) {
      if (!formData.experienceLevel) {
        newErrors.experienceLevel = 'Please select your current experience level.';
      }
    }

    if (step === 5) {
      if (!formData.targetRole.trim()) {
        newErrors.targetRole = 'Target job role is required.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setErrors({});
    if (step < 5) {
      setStep((prev) => prev + 1);
    } else {
      handleFinalSubmit();
    }
  };

  const handleBack = () => {
    setErrors({});
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  // Skill management
  const addSkill = (skill: string) => {
    const clean = skill.trim();
    if (!clean) return;
    if (formData.skills.map((s) => s.toLowerCase()).includes(clean.toLowerCase())) {
      setErrors({ skills: `"${clean}" is already in your skills list.` });
      return;
    }
    if (formData.skills.length >= 40) {
      setErrors({ skills: 'Maximum of 40 skills allowed.' });
      return;
    }
    setFormData((prev) => ({
      ...prev,
      skills: [...prev.skills, clean]
    }));
    setCustomSkillInput('');
    setErrors({});
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove)
    }));
  };

  // Career Interest Toggle
  const toggleInterest = (id: string) => {
    setFormData((prev) => {
      const exists = prev.careerInterests.includes(id);
      let updated: string[];
      if (exists) {
        updated = prev.careerInterests.filter((item) => item !== id);
      } else {
        updated = [...prev.careerInterests, id];
      }
      return {
        ...prev,
        careerInterests: updated,
        targetRole: updated[0] || prev.targetRole
      };
    });
    setErrors({});
  };

  // Learning area management
  const addLearningArea = (area: string) => {
    const clean = area.trim();
    if (!clean) return;
    if (!formData.preferredLearningAreas.includes(clean)) {
      setFormData((prev) => ({
        ...prev,
        preferredLearningAreas: [...prev.preferredLearningAreas, clean]
      }));
    }
    setLearningAreaInput('');
  };

  const removeLearningArea = (area: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredLearningAreas: prev.preferredLearningAreas.filter((a) => a !== area)
    }));
  };

  // Final submission
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setErrors({});

    try {
      await saveOnboarding({
        full_name: formData.fullName.trim(),
        education_level: formData.educationLevel,
        college: formData.college.trim(),
        grad_year: Number(formData.gradYear),
        skills: formData.skills,
        career_interests: formData.careerInterests,
        experience_level: formData.experienceLevel,
        target_role: formData.targetRole.trim(),
        preferred_learning_areas: formData.preferredLearningAreas,
        career_objective: formData.careerObjective.trim()
      });

      // Pass user summary to Welcome Page
      navigate('/welcome', {
        state: {
          profile: {
            ...formData,
            full_name: formData.fullName
          }
        },
        replace: true
      });
    } catch (err: any) {
      setErrors({ general: err.message || 'Failed to save career onboarding profile. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepLabels = ['Personal', 'Skills', 'Interests', 'Experience', 'Goals'];
  const progressPercent = (step / 5) * 100;

  return (
    <AuthLayout
      title="Build Your Career Profile"
      subtitle="Complete your 5-step onboarding to personalize your AI resume analysis and roadmaps."
      tagline="Smart Onboarding Wizard"
      wide
    >
      <div className={styles.wizardContainer}>
        {/* Step Progress Tracker */}
        <div className={styles.progressHeader}>
          <div className={styles.stepIndicators}>
            {stepLabels.map((lbl, idx) => {
              const stepNum = idx + 1;
              const isActive = step === stepNum;
              const isCompleted = step > stepNum;
              return (
                <button
                  key={lbl}
                  type="button"
                  className={`${styles.stepItem} ${isActive ? styles.stepItemActive : ''} ${isCompleted ? styles.stepItemCompleted : ''}`}
                  onClick={() => {
                    if (stepNum < step) setStep(stepNum);
                  }}
                  disabled={stepNum > step}
                >
                  <div className={styles.stepBubble}>
                    {isCompleted ? <Check size={16} /> : stepNum}
                  </div>
                  <span className={styles.stepLabel}>{lbl}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.progressBarTrack}>
            <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {errors.general && (
          <div className={`${formStyles.alertBanner} ${formStyles.alertError}`}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{errors.general}</span>
          </div>
        )}

        {/* STEP 1: Personal Information */}
        {step === 1 && (
          <div className={styles.stepContent}>
            <div>
              <h2 className={styles.stepTitle}>
                <User size={20} color="var(--lime)" /> Personal & Academic Background
              </h2>
              <p className={styles.stepDescription}>Tell us how you would like to be addressed and your educational roots.</p>
            </div>

            <div className={formStyles.inputGroup}>
              <label className={formStyles.inputLabel} htmlFor="onboard-name">
                <span>Full Name</span>
              </label>
              <div className={formStyles.inputWrapper}>
                <input
                  id="onboard-name"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Srivalli Tumukunta"
                  className={`${formStyles.inputField} ${errors.fullName ? formStyles.inputFieldError : ''}`}
                />
                <User size={16} className={formStyles.inputIcon} />
              </div>
              {errors.fullName && <span className={formStyles.errorText}>{errors.fullName}</span>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              <div className={formStyles.inputGroup}>
                <label className={formStyles.inputLabel} htmlFor="onboard-education">
                  <span>Education Level</span>
                </label>
                <div className={formStyles.inputWrapper}>
                  <select
                    id="onboard-education"
                    value={formData.educationLevel}
                    onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                    className={formStyles.inputField}
                    style={{ appearance: 'auto' }}
                  >
                    <option value="Bachelor's Degree">Bachelor's Degree (B.Tech / B.E. / B.S.)</option>
                    <option value="Master's Degree">Master's Degree (M.Tech / M.S. / MBA)</option>
                    <option value="Doctorate / Ph.D.">Doctorate / Ph.D.</option>
                    <option value="Associate Degree / Diploma">Associate Degree / Diploma</option>
                    <option value="High School">High School Senior</option>
                    <option value="Bootcamp / Self-Taught">Bootcamp / Self-Taught</option>
                  </select>
                  <GraduationCap size={16} className={formStyles.inputIcon} />
                </div>
              </div>

              <div className={formStyles.inputGroup}>
                <label className={formStyles.inputLabel} htmlFor="onboard-gradyear">
                  <span>Graduation Year</span>
                </label>
                <div className={formStyles.inputWrapper}>
                  <input
                    id="onboard-gradyear"
                    type="number"
                    min={1980}
                    max={2035}
                    value={formData.gradYear}
                    onChange={(e) => setFormData({ ...formData, gradYear: parseInt(e.target.value) || 2025 })}
                    className={`${formStyles.inputField} ${errors.gradYear ? formStyles.inputFieldError : ''}`}
                  />
                  <Calendar size={16} className={formStyles.inputIcon} />
                </div>
                {errors.gradYear && <span className={formStyles.errorText}>{errors.gradYear}</span>}
              </div>
            </div>

            <div className={formStyles.inputGroup}>
              <label className={formStyles.inputLabel} htmlFor="onboard-college">
                <span>College / University / Institution</span>
              </label>
              <div className={formStyles.inputWrapper}>
                <input
                  id="onboard-college"
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="e.g. Stanford University / IIT Bombay / Self-Taught"
                  className={`${formStyles.inputField} ${errors.college ? formStyles.inputFieldError : ''}`}
                />
                <School size={16} className={formStyles.inputIcon} />
              </div>
              {errors.college && <span className={formStyles.errorText}>{errors.college}</span>}
            </div>
          </div>
        )}

        {/* STEP 2: Skills */}
        {step === 2 && (
          <div className={styles.stepContent}>
            <div>
              <h2 className={styles.stepTitle}>
                <Code2 size={20} color="var(--lime)" /> Technical & Core Skills
              </h2>
              <p className={styles.stepDescription}>Select your key strengths. You can also type custom technologies.</p>
            </div>

            {/* Selected Skills Chips */}
            <div className={formStyles.inputGroup}>
              <label className={formStyles.inputLabel}>
                <span>Selected Skills ({formData.skills.length})</span>
                <span className={formStyles.hintText}>Click 'x' to remove</span>
              </label>
              <div className={styles.skillsTagsWrapper}>
                {formData.skills.map((skill) => (
                  <div key={skill} className={styles.skillChip}>
                    <span>{skill}</span>
                    <button
                      type="button"
                      className={styles.skillRemoveBtn}
                      onClick={() => removeSkill(skill)}
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              {errors.skills && <span className={formStyles.errorText}>{errors.skills}</span>}
            </div>

            {/* Add Custom Skill */}
            <div className={formStyles.inputGroup}>
              <label className={formStyles.inputLabel} htmlFor="custom-skill-input">
                <span>Add Custom Skill</span>
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <div className={formStyles.inputWrapper} style={{ flex: 1 }}>
                  <input
                    id="custom-skill-input"
                    type="text"
                    value={customSkillInput}
                    onChange={(e) => setCustomSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addSkill(customSkillInput);
                      }
                    }}
                    placeholder="Type skill & press Enter (e.g. GraphQL, Next.js, Kubernetes)"
                    className={formStyles.inputField}
                  />
                  <Plus size={16} className={formStyles.inputIcon} />
                </div>
                <button
                  type="button"
                  className={formStyles.submitBtn}
                  style={{ width: 'auto', padding: '0 20px' }}
                  onClick={() => addSkill(customSkillInput)}
                >
                  Add
                </button>
              </div>
            </div>

            {/* Quick suggested chips */}
            <div className={formStyles.inputGroup}>
              <span className={formStyles.inputLabel}>Recommended Core Skills</span>
              <div className={styles.suggestedChips}>
                {SUGGESTED_SKILLS.map((item) => {
                  const isAdded = formData.skills.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      className={styles.suggestedChipBtn}
                      style={{
                        borderColor: isAdded ? 'var(--lime)' : undefined,
                        color: isAdded ? 'var(--lime)' : undefined
                      }}
                      onClick={() => (isAdded ? removeSkill(item) : addSkill(item))}
                    >
                      {isAdded ? `✓ ${item}` : `+ ${item}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Career Interests */}
        {step === 3 && (
          <div className={styles.stepContent}>
            <div>
              <h2 className={styles.stepTitle}>
                <Target size={20} color="var(--lime)" /> Career Tracks & Interests
              </h2>
              <p className={styles.stepDescription}>Select one or more engineering disciplines that align with your aspirations.</p>
            </div>

            {errors.careerInterests && (
              <span className={formStyles.errorText}>{errors.careerInterests}</span>
            )}

            <div className={styles.interestsGrid}>
              {CAREER_INTEREST_OPTIONS.map((item) => {
                const isSelected = formData.careerInterests.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`${styles.interestCard} ${isSelected ? styles.interestCardActive : ''}`}
                    onClick={() => toggleInterest(item.id)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div className={styles.interestIconWrapper}>
                        {item.icon}
                      </div>
                      {isSelected && (
                        <div style={{ color: 'var(--lime)', display: 'flex', alignItems: 'center' }}>
                          <Check size={16} />
                        </div>
                      )}
                    </div>
                    <span className={styles.interestName}>{item.label}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{item.desc}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Experience Level */}
        {step === 4 && (
          <div className={styles.stepContent}>
            <div>
              <h2 className={styles.stepTitle}>
                <Briefcase size={20} color="var(--lime)" /> Current Experience Level
              </h2>
              <p className={styles.stepDescription}>This helps CareerPath AI calibrate interview questions and resume benchmarks.</p>
            </div>

            {errors.experienceLevel && (
              <span className={formStyles.errorText}>{errors.experienceLevel}</span>
            )}

            <div className={styles.levelList}>
              {EXPERIENCE_OPTIONS.map((level) => {
                const isSelected = formData.experienceLevel === level.id;
                return (
                  <div
                    key={level.id}
                    className={`${styles.levelCard} ${isSelected ? styles.levelCardActive : ''}`}
                    onClick={() => setFormData({ ...formData, experienceLevel: level.id })}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                        {level.label}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {level.desc}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        border: '2px solid',
                        borderColor: isSelected ? 'var(--lime)' : 'var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: isSelected ? 'var(--lime)' : 'transparent',
                        color: '#121915'
                      }}
                    >
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: Career Goals */}
        {step === 5 && (
          <div className={styles.stepContent}>
            <div>
              <h2 className={styles.stepTitle}>
                <Target size={20} color="var(--lime)" /> Target Role & Career Objectives
              </h2>
              <p className={styles.stepDescription}>Define your prime objective to customize your learning milestones.</p>
            </div>

            <div className={formStyles.inputGroup}>
              <label className={formStyles.inputLabel} htmlFor="onboard-target-role">
                <span>Target Job Role *</span>
              </label>
              <div className={formStyles.inputWrapper}>
                <input
                  id="onboard-target-role"
                  type="text"
                  value={formData.targetRole}
                  onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                  placeholder="e.g. Senior Full-Stack Engineer, AI Specialist"
                  className={`${formStyles.inputField} ${errors.targetRole ? formStyles.inputFieldError : ''}`}
                />
                <Target size={16} className={formStyles.inputIcon} />
              </div>
              {errors.targetRole && <span className={formStyles.errorText}>{errors.targetRole}</span>}
            </div>

            <div className={formStyles.inputGroup}>
              <label className={formStyles.inputLabel}>
                <span>Preferred Learning Areas</span>
                <span className={formStyles.hintText}>Topics you wish to master</span>
              </label>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <div className={formStyles.inputWrapper} style={{ flex: 1 }}>
                  <input
                    type="text"
                    value={learningAreaInput}
                    onChange={(e) => setLearningAreaInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addLearningArea(learningAreaInput);
                      }
                    }}
                    placeholder="e.g. Microservices, LLM Fine-Tuning"
                    className={formStyles.inputField}
                  />
                  <BookOpen size={16} className={formStyles.inputIcon} />
                </div>
                <button
                  type="button"
                  className={formStyles.submitBtn}
                  style={{ width: 'auto', padding: '0 16px' }}
                  onClick={() => addLearningArea(learningAreaInput)}
                >
                  Add
                </button>
              </div>

              {formData.preferredLearningAreas.length > 0 && (
                <div className={styles.skillsTagsWrapper} style={{ minHeight: 'auto' }}>
                  {formData.preferredLearningAreas.map((area) => (
                    <div key={area} className={styles.skillChip}>
                      <span>{area}</span>
                      <button
                        type="button"
                        className={styles.skillRemoveBtn}
                        onClick={() => removeLearningArea(area)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className={formStyles.inputGroup}>
              <label className={formStyles.inputLabel} htmlFor="onboard-objective">
                <span>Personal Career Objective (Optional)</span>
                <span className={formStyles.hintText}>{formData.careerObjective.length}/600</span>
              </label>
              <textarea
                id="onboard-objective"
                rows={3}
                maxLength={600}
                value={formData.careerObjective}
                onChange={(e) => setFormData({ ...formData, careerObjective: e.target.value })}
                placeholder="Share your short or long-term vision (e.g. Seeking to lead cloud architecture and design AI systems)."
                className={formStyles.inputField}
                style={{ paddingLeft: '14px', resize: 'vertical' }}
              />
            </div>
          </div>
        )}

        {/* Wizard Footer Navigation */}
        <div className={styles.navRow}>
          {step > 1 ? (
            <button
              type="button"
              className={styles.backBtn}
              onClick={handleBack}
              disabled={isSubmitting}
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            className={styles.continueBtn}
            onClick={handleNext}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className={styles.spinner} />
                <span>Finalizing Profile...</span>
              </>
            ) : step === 5 ? (
              <>
                <span>Complete Onboarding</span>
                <Sparkles size={16} />
              </>
            ) : (
              <>
                <span>Continue</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default CareerOnboardingPage;

