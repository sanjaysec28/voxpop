import { Info } from 'lucide-react';
import type { SharingAudienceSettingsData } from '../../types/settings';
import { SettingsCard } from './SettingsCard';
import { SettingsRow } from './SettingsRow';
import { SettingsToggle } from './SettingsToggle';

export interface SharingSettingsProps {
  sharing: SharingAudienceSettingsData;
  onChange: (next: SharingAudienceSettingsData) => void;
}

export function SharingSettings({ sharing, onChange }: SharingSettingsProps) {
  const updateField = <K extends keyof SharingAudienceSettingsData>(
    key: K,
    value: SharingAudienceSettingsData[K],
  ) => {
    onChange({ ...sharing, [key]: value });
  };

  return (
    <SettingsCard
      title="Sharing & Audience"
      description="Control how public polls are discovered, shared, and voted on across the VOXPOP community."
    >
      <div className="space-y-5">
        <div className="divide-y divide-[#F5EAE2]">
          <SettingsRow
            htmlFor="share-public-discovery"
            title="Allow public poll discovery"
            description="List eligible public polls inside the Explore Polls directory and trending feeds."
            control={
              <SettingsToggle
                id="share-public-discovery"
                label="Allow public poll discovery"
                checked={sharing.allowPublicDiscovery}
                onChange={(val) => updateField('allowPublicDiscovery', val)}
              />
            }
          />

          <SettingsRow
            htmlFor="share-link-sharing"
            title="Allow poll link sharing"
            description="Generate instant shareable URLs so audiences can open polls from chat, email, or QR links."
            control={
              <SettingsToggle
                id="share-link-sharing"
                label="Allow poll link sharing"
                checked={sharing.allowLinkSharing}
                onChange={(val) => updateField('allowLinkSharing', val)}
              />
            }
          />

          <SettingsRow
            htmlFor="share-public-voting"
            title="Enable public voting by default"
            description="Allow visitors to cast votes directly on shared public polls without mandatory account signup."
            control={
              <SettingsToggle
                id="share-public-voting"
                label="Enable public voting by default"
                checked={sharing.enablePublicVotingByDefault}
                onChange={(val) => updateField('enablePublicVotingByDefault', val)}
              />
            }
          />

          <SettingsRow
            htmlFor="share-live-results"
            title="Display live results to voters"
            description="Reveal real-time percentage bars immediately after a participant submits their vote."
            control={
              <SettingsToggle
                id="share-live-results"
                label="Display live results to voters"
                checked={sharing.displayLiveResultsToVoters}
                onChange={(val) => updateField('displayLiveResultsToVoters', val)}
              />
            }
          />

          <SettingsRow
            htmlFor="share-anon-participation"
            title="Allow anonymous audience participation"
            description="Let guests participate without tying personal profile details to their ballot."
            control={
              <SettingsToggle
                id="share-anon-participation"
                label="Allow anonymous audience participation"
                checked={sharing.allowAnonymousParticipation}
                onChange={(val) => updateField('allowAnonymousParticipation', val)}
              />
            }
          />
        </div>

        {/* Public Voting & Duplicate-Vote Policy Notice */}
        <div className="rounded-2xl border border-[#FFD4BA] bg-[#FFF8F3] p-4 flex items-start gap-3">
          <Info className="h-5 w-5 text-[#FF5A0A] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 text-xs leading-relaxed text-[#5F5A56]">
            <p className="font-bold text-[#171717]">
              Public Voting &amp; Vote Integrity Policy
            </p>
            <p>
              Public voting does not require mandatory signup so anyone with a poll link can participate quickly. In the browser, VOXPOP records one vote per poll per browser identity for smooth UX; browser storage alone is not a security guarantee, and authoritative duplicate-vote prevention is enforced on the Go + Gin backend.
            </p>
          </div>
        </div>
      </div>
    </SettingsCard>
  );
}
