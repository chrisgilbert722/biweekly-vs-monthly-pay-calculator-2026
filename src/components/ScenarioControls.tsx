import React from 'react';
import type { BiweeklyMonthlyPayInput } from '../logic/biweeklyMonthlyPayCalculations';

interface ScenarioControlsProps {
    values: BiweeklyMonthlyPayInput;
    onChange: (field: keyof BiweeklyMonthlyPayInput, value: number | boolean | string) => void;
}

export const ScenarioControls: React.FC<ScenarioControlsProps> = ({ values, onChange }) => {
    const wageOptions = [
        { label: '$15/hr', value: 15 },
        { label: '$20/hr', value: 20 },
        { label: '$25/hr', value: 25 },
        { label: '$35/hr', value: 35 },
    ];

    const hoursOptions = [
        { label: '20 hrs', value: 20 },
        { label: '32 hrs', value: 32 },
        { label: '40 hrs', value: 40 },
        { label: '50 hrs', value: 50 },
    ];

    return (
        <div className="card">
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Quick Adjustments</h3>

            {/* Wage Quick Select */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
                <label style={{ marginBottom: 'var(--space-2)' }}>Hourly Wage</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {wageOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange('hourlyWage', option.value)}
                            style={{
                                flex: 1,
                                padding: 'var(--space-2) var(--space-3)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                border: '1px solid',
                                borderColor: values.hourlyWage === option.value ? 'var(--color-primary)' : 'var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                background: values.hourlyWage === option.value ? 'var(--color-primary)' : 'transparent',
                                color: values.hourlyWage === option.value ? '#fff' : 'var(--color-text-primary)',
                                cursor: 'pointer'
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Hours Quick Select */}
            <div>
                <label style={{ marginBottom: 'var(--space-2)' }}>Hours Per Week</label>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {hoursOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => onChange('hoursPerWeek', option.value)}
                            style={{
                                flex: 1,
                                padding: 'var(--space-2) var(--space-3)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                border: '1px solid',
                                borderColor: values.hoursPerWeek === option.value ? 'var(--color-primary)' : 'var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                background: values.hoursPerWeek === option.value ? 'var(--color-primary)' : 'transparent',
                                color: values.hoursPerWeek === option.value ? '#fff' : 'var(--color-text-primary)',
                                cursor: 'pointer'
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
