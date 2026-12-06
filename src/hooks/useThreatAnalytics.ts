// ============================================================
// src/hooks/useThreatAnalytics.ts
// Domain hook computing live scam risk telemetry & wave simulations
// ============================================================

import { useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import type { SignalTrendMetric } from '@/types';
import {
  getRiskCategory,
  getRiskColor,
  evaluateCoercionWave,
  clamp,
} from '@/lib/scamCompute';

function getSignalStatus(current: number, threshold: number): SignalTrendMetric['status'] {
  if (current >= threshold + 20) return 'Critical';
  if (current >= threshold) return 'Elevated';
  if (current >= threshold - 15) return 'Moderate';
  return 'Safe';
}

export function useThreatAnalytics() {
  const {
    channels,
    selectedChannel,
    selectedChannelId,
    setSelectedChannelId,
    updateChannel,
  } = useAppContext();

  const riskCategory = useMemo(() => getRiskCategory(selectedChannel.riskIndex), [selectedChannel.riskIndex]);
  const riskColor = useMemo(() => getRiskColor(selectedChannel.riskIndex), [selectedChannel.riskIndex]);

  const waveStatus = useMemo(
    () =>
      evaluateCoercionWave(
        selectedChannel.riskIndex,
        selectedChannel.reportsPerHour,
        selectedChannel.urgencyScore
      ),
    [selectedChannel.riskIndex, selectedChannel.reportsPerHour, selectedChannel.urgencyScore]
  );

  const signalBreakdown = useMemo<SignalTrendMetric[]>(() => {
    const c = selectedChannel;
    return [
      {
        type: 'Urgency Triggers',
        unit: 'score',
        current: c.urgencyScore,
        threshold: 65,
        history: c.history.urgency,
        status: getSignalStatus(c.urgencyScore, 65),
      },
      {
        type: 'Link Spoofing',
        unit: '%',
        current: c.spoofingRate,
        threshold: 60,
        history: c.history.spoofing,
        status: getSignalStatus(c.spoofingRate, 60),
      },
      {
        type: 'Financial Lures',
        unit: '%',
        current: c.financialLureRate,
        threshold: 65,
        history: c.history.financialLure,
        status: getSignalStatus(c.financialLureRate, 65),
      },
      {
        type: 'OTP / Credential Bait',
        unit: '%',
        current: c.credentialHarvestRate,
        threshold: 60,
        history: c.history.credentialHarvest,
        status: getSignalStatus(c.credentialHarvestRate, 60),
      },
      {
        type: 'Social Coercion',
        unit: '%',
        current: c.socialPressureRate,
        threshold: 65,
        history: c.history.socialPressure,
        status: getSignalStatus(c.socialPressureRate, 65),
      },
    ];
  }, [selectedChannel]);

  const simulatePhishingSpike = useCallback(() => {
    const nextRisk = clamp(selectedChannel.riskIndex + 22, 0, 100);
    const nextUrgency = clamp(selectedChannel.urgencyScore + 15, 0, 100);
    const nextSpoof = clamp(selectedChannel.spoofingRate + 14, 0, 100);
    updateChannel(selectedChannel.channelId, {
      riskIndex: nextRisk,
      category: getRiskCategory(nextRisk),
      urgencyScore: nextUrgency,
      spoofingRate: nextSpoof,
      reportsPerHour: selectedChannel.reportsPerHour + 48,
      activeWaveAlert: nextRisk >= 58,
      history: {
        ...selectedChannel.history,
        urgency: [...selectedChannel.history.urgency.slice(1), nextUrgency],
        spoofing: [...selectedChannel.history.spoofing.slice(1), nextSpoof],
      },
    });
  }, [selectedChannel, updateChannel]);

  const simulateTakedownSweep = useCallback(() => {
    const nextRisk = clamp(selectedChannel.riskIndex - 28, 8, 100);
    const nextUrgency = clamp(selectedChannel.urgencyScore - 20, 10, 100);
    const nextSpoof = clamp(selectedChannel.spoofingRate - 22, 10, 100);
    updateChannel(selectedChannel.channelId, {
      riskIndex: nextRisk,
      category: getRiskCategory(nextRisk),
      urgencyScore: nextUrgency,
      spoofingRate: nextSpoof,
      reportsPerHour: Math.max(12, selectedChannel.reportsPerHour - 55),
      activeWaveAlert: nextRisk >= 58,
      history: {
        ...selectedChannel.history,
        urgency: [...selectedChannel.history.urgency.slice(1), nextUrgency],
        spoofing: [...selectedChannel.history.spoofing.slice(1), nextSpoof],
      },
    });
  }, [selectedChannel, updateChannel]);

  return {
    channels,
    currentChannel: selectedChannel,
    selectedChannelId,
    setSelectedChannelId,
    riskCategory,
    riskColor,
    waveStatus,
    signalBreakdown,
    simulatePhishingSpike,
    simulateTakedownSweep,
  };
}
