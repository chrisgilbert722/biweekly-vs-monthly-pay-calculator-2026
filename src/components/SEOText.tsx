import React from 'react';

export const SEOText: React.FC = () => {
    return (
        <div className="card" style={{ background: '#F8FAFC' }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                This calculator estimates biweekly versus monthly pay amounts based on your hourly wage
                and hours worked per week. Biweekly pay provides 26 paychecks per year (every two weeks),
                while monthly pay provides 12 paychecks per year. The key timing difference is that two
                months each year will have three biweekly paychecks instead of two. These figures are
                estimates only and actual pay varies based on overtime, deductions, holidays, and employer
                pay policies.
            </p>
        </div>
    );
};
