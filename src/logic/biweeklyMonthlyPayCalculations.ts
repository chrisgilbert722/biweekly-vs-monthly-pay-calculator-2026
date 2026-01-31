export interface BiweeklyMonthlyPayInput {
    hourlyWage: number;
    hoursPerWeek: number;
    payFrequency: 'biweekly' | 'monthly';
}

export interface BiweeklyMonthlyPayResult {
    biweeklyPay: number;
    monthlyPay: number;
    annualPay: number;
    biweeklyPaychecksPerYear: number;
    monthlyPaychecksPerYear: number;
    timingDifference: string;
    hourlyWage: number;
    hoursPerWeek: number;
    payFrequency: 'biweekly' | 'monthly';
    message: string;
}

export function calculateBiweeklyMonthlyPay(input: BiweeklyMonthlyPayInput): BiweeklyMonthlyPayResult {
    const { hourlyWage, hoursPerWeek, payFrequency } = input;

    if (hourlyWage <= 0 || hoursPerWeek <= 0) {
        return {
            biweeklyPay: 0,
            monthlyPay: 0,
            annualPay: 0,
            biweeklyPaychecksPerYear: 26,
            monthlyPaychecksPerYear: 12,
            timingDifference: 'Enter wage and hours to see results',
            hourlyWage,
            hoursPerWeek,
            payFrequency,
            message: 'Enter your hourly wage and hours worked'
        };
    }

    // Calculate weekly pay
    const weeklyPay = hourlyWage * hoursPerWeek;

    // Biweekly = every 2 weeks = 26 paychecks per year
    const biweeklyPay = weeklyPay * 2;
    const biweeklyPaychecksPerYear = 26;

    // Monthly = 12 paychecks per year
    // Annual pay = weekly * 52 weeks
    const annualPay = weeklyPay * 52;
    const monthlyPay = annualPay / 12;
    const monthlyPaychecksPerYear = 12;

    // Calculate timing difference
    // Biweekly: paid every 2 weeks (26 times/year)
    // Monthly: paid once per month (12 times/year)
    // Key difference: biweekly has 2 months with 3 paychecks
    const timingDifference = 'Biweekly provides 26 paychecks per year vs 12 monthly paychecks. Two months per year have 3 biweekly paychecks.';

    // Generate message based on pay frequency selection
    let message = '';
    if (payFrequency === 'biweekly') {
        message = `Estimated biweekly: ${formatCurrency(biweeklyPay)} every 2 weeks`;
    } else {
        message = `Estimated monthly: ${formatCurrency(monthlyPay)} once per month`;
    }

    return {
        biweeklyPay,
        monthlyPay,
        annualPay,
        biweeklyPaychecksPerYear,
        monthlyPaychecksPerYear,
        timingDifference,
        hourlyWage,
        hoursPerWeek,
        payFrequency,
        message
    };
}

function formatCurrency(val: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(val);
}
