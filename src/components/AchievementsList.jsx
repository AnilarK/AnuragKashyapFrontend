import { Award, BookOpen, Star } from 'lucide-react';
import './ListsStyles.css';

const getIconForTitle = (title) => {
  const lower = title.toLowerCase();
  if (lower.includes('award')) return <Award className="feature-icon" />;
  if (lower.includes('publish') || lower.includes('author')) return <BookOpen className="feature-icon" />;
  return <Star className="feature-icon" />;
};

const AchievementsList = ({ achievements = [] }) => {
  return (
    <div className="features-list">
      {achievements.map((item) => (
        <div key={item.id} className="feature-card">
          <div className="feature-icon-wrapper">
            {getIconForTitle(item.title)}
          </div>
          <div className="feature-content">
            <h3 className="feature-title">{item.title}</h3>
            <p className="feature-desc">{item.description}</p>
            <span className="feature-meta">{new Date(item.date).getFullYear()}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AchievementsList;
