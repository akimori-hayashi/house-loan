export type RepaymentMethod = "equal-payment" | "equal-principal";
export type InterestType = "fixed" | "variable";

export interface MortgageInput {
  loanAmount: number; // 万円
  years: number;
  annualRate: number; // %
  repaymentMethod: RepaymentMethod;
  bonusPayment: number; // 万円/回
  hasBonusPayment: boolean;
}

export interface MonthlyRecord {
  month: number;
  year: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface YearlyRecord {
  year: number;
  yearlyPayment: number;
  yearlyPrincipal: number;
  yearlyInterest: number;
  balance: number;
}

export interface MortgageResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  interestRatio: number; // %
  monthlyRecords: MonthlyRecord[];
  yearlyRecords: YearlyRecord[];
}

export function calculateMortgage(input: MortgageInput): MortgageResult {
  const { loanAmount, years, annualRate, repaymentMethod, bonusPayment, hasBonusPayment } = input;
  const principal = loanAmount * 10000; // 円換算
  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;
  const bonusAmount = hasBonusPayment ? bonusPayment * 10000 : 0;

  const monthlyRecords: MonthlyRecord[] = [];
  let balance = principal;
  let totalPayment = 0;

  if (repaymentMethod === "equal-payment") {
    // 元利均等返済
    let monthlyPayment: number;
    if (monthlyRate === 0) {
      monthlyPayment = principal / months;
    } else {
      monthlyPayment =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }

    for (let m = 1; m <= months; m++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPayment - interestPayment;
      balance -= principalPayment;
      if (balance < 0) balance = 0;

      let payment = monthlyPayment;

      // ボーナス返済（年2回: 6月・12月）
      let bonusPrincipal = 0;
      if (hasBonusPayment && bonusAmount > 0 && (m % 6 === 0)) {
        bonusPrincipal = Math.min(bonusAmount, balance);
        balance -= bonusPrincipal;
        payment += bonusPrincipal;
      }

      monthlyRecords.push({
        month: m,
        year: Math.ceil(m / 12),
        payment,
        principal: principalPayment + bonusPrincipal,
        interest: interestPayment,
        balance: Math.max(0, balance),
      });

      totalPayment += payment;
    }

    const totalInterest = totalPayment - principal;
    const yearlyRecords = buildYearlyRecords(monthlyRecords);

    return {
      monthlyPayment,
      totalPayment,
      totalInterest,
      interestRatio: (totalInterest / principal) * 100,
      monthlyRecords,
      yearlyRecords,
    };
  } else {
    // 元金均等返済
    const fixedPrincipal = principal / months;
    let firstMonthPayment = 0;

    for (let m = 1; m <= months; m++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = fixedPrincipal;
      balance -= principalPayment;
      if (balance < 0) balance = 0;

      let payment = principalPayment + interestPayment;

      let bonusPrincipal = 0;
      if (hasBonusPayment && bonusAmount > 0 && (m % 6 === 0)) {
        bonusPrincipal = Math.min(bonusAmount, balance);
        balance -= bonusPrincipal;
        payment += bonusPrincipal;
      }

      if (m === 1) firstMonthPayment = payment;

      monthlyRecords.push({
        month: m,
        year: Math.ceil(m / 12),
        payment,
        principal: principalPayment + bonusPrincipal,
        interest: interestPayment,
        balance: Math.max(0, balance),
      });

      totalPayment += payment;
    }

    const totalInterest = totalPayment - principal;
    const yearlyRecords = buildYearlyRecords(monthlyRecords);

    return {
      monthlyPayment: firstMonthPayment,
      totalPayment,
      totalInterest,
      interestRatio: (totalInterest / principal) * 100,
      monthlyRecords,
      yearlyRecords,
    };
  }
}

function buildYearlyRecords(monthly: MonthlyRecord[]): YearlyRecord[] {
  const yearMap = new Map<number, YearlyRecord>();

  for (const rec of monthly) {
    if (!yearMap.has(rec.year)) {
      yearMap.set(rec.year, {
        year: rec.year,
        yearlyPayment: 0,
        yearlyPrincipal: 0,
        yearlyInterest: 0,
        balance: 0,
      });
    }
    const yr = yearMap.get(rec.year)!;
    yr.yearlyPayment += rec.payment;
    yr.yearlyPrincipal += rec.principal;
    yr.yearlyInterest += rec.interest;
    yr.balance = rec.balance;
  }

  return Array.from(yearMap.values());
}

export function formatCurrency(amount: number): string {
  if (amount >= 100000000) {
    return `${(amount / 100000000).toFixed(2)}億円`;
  } else if (amount >= 10000) {
    return `${Math.round(amount / 10000).toLocaleString()}万円`;
  }
  return `${Math.round(amount).toLocaleString()}円`;
}

export function formatManyen(amount: number): string {
  return `${Math.round(amount / 10000).toLocaleString()}万円`;
}
