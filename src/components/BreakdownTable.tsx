import React from 'react';
import type { BiweeklyMonthlyPayResult } from '../logic/biweeklyMonthlyPayCalculations';

interface BreakdownTableProps {
    result: BiweeklyMonthlyPayResult;
}

const formatMoney = (val: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(val);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    const inputRows = [
        { label: 'Hourly Wage', value: formatMoney(result.hourlyWage), isTotal: false },
        { label: 'Hours Per Week', value: `${result.hoursPerWeek} hours`, isTotal: false },
        { label: 'Weekly Pay', value: formatMoney(result.hourlyWage * result.hoursPerWeek), isTotal: false },
        { label: 'Pay Frequency', value: result.payFrequency === 'biweekly' ? 'Biweekly' : 'Monthly', isTotal: false },
    ];

    const biweeklyRows = [
        { label: 'Estimated Biweekly Pay', value: formatMoney(result.biweeklyPay), isTotal: false },
        { label: 'Paychecks Per Year', value: `${result.biweeklyPaychecksPerYear} paychecks`, isTotal: false },
        { label: 'Estimated Annual Total', value: formatMoney(result.biweeklyPay * result.biweeklyPaychecksPerYear), isTotal: true },
    ];

    const monthlyRows = [
        { label: 'Estimated Monthly Pay', value: formatMoney(result.monthlyPay), isTotal: false },
        { label: 'Paychecks Per Year', value: `${result.monthlyPaychecksPerYear} paychecks`, isTotal: false },
        { label: 'Estimated Annual Total', value: formatMoney(result.monthlyPay * result.monthlyPaychecksPerYear), isTotal: true },
    ];

    const renderTable = (rows: Array<{ label: string; value: string; isTotal: boolean }>, isLast = false) => (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem' }}>
            <tbody>
                {rows.map((row, idx) => (
                    <tr key={idx} style={{
                        borderBottom: (isLast && idx === rows.length - 1) ? 'none' : '1px solid var(--color-border)',
                        backgroundColor: idx % 2 === 0 ? 'transparent' : '#F8FAFC'
                    }}>
                        <td style={{ padding: 'var(--space-3) var(--space-6)', color: 'var(--color-text-secondary)' }}>
                            {row.label}
                        </td>
                        <td style={{
                            padding: 'var(--space-3) var(--space-6)',
                            textAlign: 'right',
                            fontWeight: row.isTotal ? 700 : 400,
                            color: row.isTotal ? 'var(--color-primary)' : 'inherit'
                        }}>
                            {row.value}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <div className="card" style={{ padding: '0' }}>
            {/* Input Details Section */}
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)' }}>
                <h3 style={{ fontSize: '1rem' }}>Pay Details</h3>
            </div>
            {renderTable(inputRows)}

            {/* Biweekly Pay Section */}
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', borderTop: '1px solid var(--color-border)', background: '#ECFDF5' }}>
                <h3 style={{ fontSize: '1rem', color: '#065F46' }}>Estimated Biweekly Pay</h3>
            </div>
            {renderTable(biweeklyRows)}

            {/* Monthly Pay Section */}
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', borderTop: '1px solid var(--color-border)', background: '#FEF3C7' }}>
                <h3 style={{ fontSize: '1rem', color: '#92400E' }}>Estimated Monthly Pay</h3>
            </div>
            {renderTable(monthlyRows, true)}
        </div>
    );
};
