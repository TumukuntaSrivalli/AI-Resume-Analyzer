import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useTheme } from '../context/ThemeContext';

interface SkillChartProps {
  matched: string[];
  missing: string[];
}

const SkillRadarChart = ({ matched, missing }: SkillChartProps) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const data = [
    ...matched.map(skill => ({ skill, score: 100, fullMark: 100 })),
    ...missing.map(skill => ({ skill, score: 25, fullMark: 100 }))
  ].slice(0, 8);

  const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(203, 213, 225, 0.8)';
  const tickColor = isDark ? '#94a3b8' : '#475569';
  const tooltipBg = isDark ? '#0f121d' : '#ffffff';
  const tooltipBorder = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(203, 213, 225, 0.9)';
  const tooltipText = isDark ? '#f8fafc' : '#0f172a';

  return (
    <div style={{ width: '100%', height: '320px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke={gridColor} />
          <PolarAngleAxis dataKey="skill" tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Skill Match"
            dataKey="score"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={isDark ? 0.45 : 0.35}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: tooltipBg, 
              borderColor: tooltipBorder, 
              color: tooltipText,
              borderRadius: '10px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
              fontSize: '12px'
            }}
            formatter={(value: any) => [value === 100 ? 'Matched (100%)' : 'Missing (Gap)', 'Status']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillRadarChart;
