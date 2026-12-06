// ============================================================
// src/hooks/useUrlInspector.ts
// Domain hook driving AI Link & Website Inspector state
// ============================================================

import { useState, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { apiService } from '@/services/apiService';
import type { UrlInspectionReport } from '@/types';

export function useUrlInspector() {
  const { selectedChannel, language } = useAppContext();
  const [urlInput, setUrlInput] = useState<string>('http://paypa1-secure-verify.xyz/login');
  const [claimedBrand, setClaimedBrand] = useState<string>('PayPal');
  const [report, setReport] = useState<UrlInspectionReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const inspectWithAi = useCallback(async () => {
    const cleanUrl = urlInput.trim();
    if (cleanUrl.length < 4) {
      setErrorMessage('Please enter a valid URL or domain name (at least 4 characters).');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await apiService.inspectUrl({
        url: cleanUrl,
        claimedBrand: claimedBrand.trim(),
        channel: selectedChannel,
        language,
      });
      setReport(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to inspect URL right now.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }, [urlInput, claimedBrand, selectedChannel, language]);

  return {
    urlInput,
    claimedBrand,
    setUrlInput,
    setClaimedBrand,
    report,
    isLoading,
    errorMessage,
    inspectWithAi,
  };
}
