import { useEffect, useState } from 'react';
import { DateField, MoneyField, SelectField } from './components/fields';
import { Flag, FolderIcon, FunnelIcon, PersonIcon, TrophyIcon } from './components/icons';
import { MonthlyChart } from './components/MonthlyChart';
import { RateSlider } from './components/RateSlider';
import { ResultCard } from './components/ResultCard';
import { evaluate, STARTING_INPUTS, type Field, type Inputs } from './domain/calculator';
import { formatPeople, formatRate, formatShare } from './i18n/format';
import {
  CURRENCY_SYMBOLS,
  LANGUAGES,
  MESSAGES,
  type Currency,
  type Language,
} from './i18n/messages';

const NO_VALUE = '–';
const LANGUAGE_CODES: Language[] = ['en', 'bg', 'de'];
const CURRENCY_CODES: Currency[] = ['USD', 'EUR'];
const CARDS = [
  { kind: 'prospects', icon: <FolderIcon /> },
  { kind: 'leads', icon: <PersonIcon /> },
  { kind: 'customers', icon: <TrophyIcon /> },
] as const;

export function App() {
  const [inputs, setInputs] = useState<Inputs>(STARTING_INPUTS);
  const [language, setLanguage] = useState<Language>('en');
  const [currency, setCurrency] = useState<Currency>('USD');

  const text = MESSAGES[language];
  const evaluation = evaluate(inputs);
  const results = evaluation.ok ? evaluation.results : null;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function update<F extends Field>(field: F, value: Inputs[F]) {
    setInputs((current) => ({ ...current, [field]: value }));
  }

  function errorFor(field: Field): string | undefined {
    const code = evaluation.ok ? undefined : evaluation.errors[field];
    return code && text.errors[code];
  }

  return (
    <div className="app">
      <div className="side">
        <h1 className="logo" aria-label="LeadPredictor">
          <FunnelIcon />
          <span aria-hidden="true">
            <strong>Lead</strong>Predictor
          </span>
        </h1>

        <form className="panel sidebar" onSubmit={(event) => event.preventDefault()}>
          <SelectField
            label={text.language}
            value={language}
            icon={<Flag language={language} />}
            options={LANGUAGE_CODES.map((code) => ({ value: code, text: LANGUAGES[code] }))}
            onChange={setLanguage}
          />
          <SelectField
            label={text.currency}
            value={currency}
            options={CURRENCY_CODES.map((code) => ({
              value: code,
              text: `${CURRENCY_SYMBOLS[code]} ${text.currencies[code]}`,
            }))}
            onChange={setCurrency}
          />
          {(['campaignStart', 'campaignEnd'] as const).map((field) => (
            <DateField
              key={field}
              label={text[field]}
              value={inputs[field]}
              error={errorFor(field)}
              onChange={(value) => update(field, value)}
            />
          ))}
          {(['totalRevenue', 'averageOrderValue'] as const).map((field) => (
            <MoneyField
              key={field}
              label={text[field]}
              value={inputs[field]}
              symbol={CURRENCY_SYMBOLS[currency]}
              error={errorFor(field)}
              onChange={(value) => update(field, value)}
            />
          ))}
        </form>
      </div>

      <main className="main">
        <div className="panel results">
          <MonthlyChart months={results?.months ?? []} language={language} />
          <div className="cards">
            {CARDS.map(({ kind, icon }) => (
              <ResultCard
                key={kind}
                kind={kind}
                title={text[kind]}
                icon={icon}
                count={results ? formatPeople(results.totals[kind], language) : NO_VALUE}
                share={results ? formatShare(results.percentages[kind], language) : NO_VALUE}
                fill={results ? results.percentages[kind] : 0}
              />
            ))}
          </div>
        </div>

        <div className="panel rates">
          {(['leadResponseRate', 'prospectResponseRate'] as const).map((field) => (
            <RateSlider
              key={field}
              label={text[field]}
              value={inputs[field]}
              valueText={formatRate(inputs[field], language)}
              onChange={(value) => update(field, value)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
