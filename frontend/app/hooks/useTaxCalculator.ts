'use client';

import { useState } from 'react';

export function useTaxCalculator() {
  const [output, setOutput] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const calculate = async (input: string) => {
    if (!input.trim()) return;

    setLoading(true);
    setError('');
    setOutput('');
    setLogs([]);

    try {
      const response = await fetch('http://localhost:5010/api/receipt/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.logs) setLogs(data.logs);
        throw new Error(data.error || 'Errore durante il calcolo');
      }

      setOutput(data.output);
      setLogs(data.logs || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    output,
    logs,
    loading,
    error,
    calculate,
    setOutput,
    setLogs
  };
}
