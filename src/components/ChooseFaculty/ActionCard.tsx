import React from 'react';

interface ActionCardProps {
  icon: string;
  title: string;
  description: string;
}

const ActionCard: React.FC<ActionCardProps> = ({ icon, title, description }) => {
  return (
    <div className="action-card">
      <div className="action-card__header">
        <div className="icon-wrapper">
            <span className="icon-emoji">{icon}</span>
        </div>
        <h2 className="action-card__title">{title}</h2>
      </div>
      <p className="action-card__description">
        {description}
      </p>
    </div>
  );
};

export default ActionCard;