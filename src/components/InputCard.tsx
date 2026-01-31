import React from 'react';
import type { BiweeklyMonthlyPayInput } from '../logic/biweeklyMonthlyPayCalculations';

interface InputCardProps {
    values: BiweeklyMonthlyPayInput;
    onChange: (field: keyof BiweeklyMonthlyPayInput, value: number | boolean | string) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {/* Hourly Wage */}
                <div>
                    <label htmlFor="hourlyWage">Hourly Wage ($)</label>
                    <input
                        type="number"
                        id="hourlyWage"
                        value={values.hourlyWage}
                        onChange={(e) => onChange('hourlyWage', parseFloat(e.target.value) || 0)}
                        min="0"
                        step="0.50"
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        Your hourly wage or salary rate
                    </span>
                </div>

                {/* Hours Per Week */}
                <div>
                    <label htmlFor="hoursPerWeek">Hours Worked Per Week</label>
                    <input
                        type="number"
                        id="hoursPerWeek"
                        value={values.hoursPerWeek}
                        onChange={(e) => onChange('hoursPerWeek', parseFloat(e.target.value) || 0)}
                        min="0"
                        max="168"
                        step="1"
                    />
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        Average hours you work each week
                    </span>
                </div>

                {/* Pay Frequency */}
                <div>
                    <label htmlFor="payFrequency">Pay Frequency</label>
                    <select
                        id="payFrequency"
                        value={values.payFrequency}
                        onChange={(e) => onChange('payFrequency', e.target.value)}
                        style={{
                            width: '100%',
                            padding: 'var(--space-3)',
                            fontSize: '1rem',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            background: '#fff'
                        }}
                    >
                        <option value="biweekly">Biweekly (every 2 weeks)</option>
                        <option value="monthly">Monthly (once per month)</option>
                    </select>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                        How often you receive paychecks
                    </span>
                </div>
            </div>
        </div>
    );
};
