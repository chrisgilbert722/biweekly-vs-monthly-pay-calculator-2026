import React from 'react';

export const Header: React.FC = () => {
    return (
        <header style={{ textAlign: 'center' }}>
            <h1>Biweekly vs Monthly Pay Calculator (2026)</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)' }}>
                Compare biweekly and monthly pay amounts based on your hourly wage
            </p>
        </header>
    );
};
