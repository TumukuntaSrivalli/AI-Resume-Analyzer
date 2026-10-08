import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface SkillChartProps {
  matched: string[];
  missing: string[];
}

const SkillRadarChart: React.FC<SkillChartProps> = ({ matched, missing }) => {
  // Combine all skills and assign scores
  // Matched = 100, Missing = 20 (just to show it's required but missing)
  const data = [
    ...matched.map(skill => ({ skill, score: 100, fullMark: 100 })),
    ...missing.map(skill => ({ skill, score: 20, fullMark: 100 }))
  ].slice(0, 10); // Limit to max 10 skills for a readable chart

  return (
    <div style={{ width: '100%', height: '300px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis dataKey="skill" tick={{ fill: '#a0a0b0', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar name="Skill Match" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.5} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0a0a0f', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
            formatter={(value: number) => [value === 100 ? 'Matched' : 'Missing', 'Status']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillRadarChart;
