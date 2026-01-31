import React from 'react';
import type { BiweeklyMonthlyPayResult } from '../logic/biweeklyMonthlyPayCalculations';

interface ResultsPanelProps {
    result: BiweeklyMonthlyPayResult;
}

const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(val);
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
    const isBiweekly = result.payFrequency === 'biweekly';

    return (
        <div className="card" style={{
            background: 'linear-gradient(to bottom, #F0F9FF, #E8F4FD)',
            borderColor: '#93C5FD',
            boxShadow: '0 2px 8px -2px rgba(14, 165, 233, 0.15)'
        }}>
            <div className="text-center">
                <h2 style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                    Estimated Annual Pay
                </h2>
                <div style={{ fontSize: '2.75rem', fontWeight: 800, color: '#0C4A6E', lineHeight: 1, letterSpacing: '-0.025em' }}>
                    {formatCurrency(result.annualPay)}
                </div>
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>
                    {result.message}
                </div>
            </div>

            <hr style={{ margin: 'var(--space-6) 0', border: 'none', borderTop: '1px solid #93C5FD' }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)', textAlign: 'center' }}>
                <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>BIWEEKLY PAY</div>
                    <div style={{ fontWeight: 700, fontSize: '1.125rem', color: isBiweekly ? '#0369A1' : 'inherit' }}>
                        {formatCurrency(result.biweeklyPay)}
                    </div>
                </div>
                <div style={{ borderLeft: '1px solid #93C5FD', borderRight: '1px solid #93C5FD' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>MONTHLY PAY</div>
                    <div style={{ fontWeight: 700, fontSize: '1.125rem', color: !isBiweekly ? '#0369A1' : 'inherit' }}>
                        {formatCurrency(result.monthlyPay)}
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>PAYCHECKS/YR</div>
                    <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>
                        {isBiweekly ? result.biweeklyPaychecksPerYear : result.monthlyPaychecksPerYear}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', background: '#E0F2FE', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.875rem', color: '#0369A1' }}>
                    {result.timingDifference}
                </span>
            </div>
        </div>
    );
};
