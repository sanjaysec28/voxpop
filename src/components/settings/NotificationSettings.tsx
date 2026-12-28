import type { NotificationPreferencesData } from '../../types/settings';
import { SettingsCard } from './SettingsCard';
import { SettingsRow } from './SettingsRow';
import { SettingsSection } from './SettingsSection';
import { SettingsToggle } from './SettingsToggle';

export interface NotificationSettingsProps {
  notifications: NotificationPreferencesData;
  onChange: (next: NotificationPreferencesData) => void;
}

export function NotificationSettings({
  notifications,
  onChange,
}: NotificationSettingsProps) {
  return (
    <SettingsCard
      title="Notification Preferences"
      description="Choose which poll events, account alerts, and platform updates notify you and how they are delivered."
    >
      <div className="space-y-6">
        <SettingsSection title="Poll Activity">
          <SettingsRow
            htmlFor="notif-new-votes"
            title="New votes received"
            description="Notify when participants vote on your active polls."
            control={
              <SettingsToggle
                id="notif-new-votes"
                label="New votes received"
                checked={notifications.pollActivity.newVotesReceived}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    pollActivity: {
                      ...notifications.pollActivity,
                      newVotesReceived: val,
                    },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-100-votes"
            title="Poll reaches 100 votes"
            description="Celebrate participation milestones when a poll crosses 100 responses."
            control={
              <SettingsToggle
                id="notif-100-votes"
                label="Poll reaches 100 votes"
                checked={notifications.pollActivity.pollReaches100Votes}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    pollActivity: {
                      ...notifications.pollActivity,
                      pollReaches100Votes: val,
                    },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-deadline"
            title="Poll reaches its voting deadline"
            description="Get alerted right before and when a live poll closes."
            control={
              <SettingsToggle
                id="notif-deadline"
                label="Poll reaches its voting deadline"
                checked={notifications.pollActivity.pollReachesDeadline}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    pollActivity: {
                      ...notifications.pollActivity,
                      pollReachesDeadline: val,
                    },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-results-avail"
            title="Poll results available"
            description="Receive a summary digest once final poll analytics are compiled."
            control={
              <SettingsToggle
                id="notif-results-avail"
                label="Poll results available"
                checked={notifications.pollActivity.pollResultsAvailable}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    pollActivity: {
                      ...notifications.pollActivity,
                      pollResultsAvailable: val,
                    },
                  })
                }
              />
            }
          />
        </SettingsSection>

        <SettingsSection title="Account Activity">
          <SettingsRow
            htmlFor="notif-new-login"
            title="New login detected"
            description="Alert when your VOXPOP account is accessed from a new device or browser."
            control={
              <SettingsToggle
                id="notif-new-login"
                label="New login detected"
                checked={notifications.accountActivity.newLoginDetected}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    accountActivity: {
                      ...notifications.accountActivity,
                      newLoginDetected: val,
                    },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-security-alerts"
            title="Security alerts"
            description="Critical alerts regarding password updates or unusual session behavior."
            control={
              <SettingsToggle
                id="notif-security-alerts"
                label="Security alerts"
                checked={notifications.accountActivity.securityAlerts}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    accountActivity: {
                      ...notifications.accountActivity,
                      securityAlerts: val,
                    },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-account-changes"
            title="Account changes"
            description="Confirmations when email, profile role, or settings are updated."
            control={
              <SettingsToggle
                id="notif-account-changes"
                label="Account changes"
                checked={notifications.accountActivity.accountChanges}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    accountActivity: {
                      ...notifications.accountActivity,
                      accountChanges: val,
                    },
                  })
                }
              />
            }
          />
        </SettingsSection>

        <SettingsSection title="Product Updates">
          <SettingsRow
            htmlFor="notif-new-features"
            title="New VOXPOP features"
            description="Occasional updates when new polling formats or live charts launch."
            control={
              <SettingsToggle
                id="notif-new-features"
                label="New VOXPOP features"
                checked={notifications.productUpdates.newFeatures}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    productUpdates: {
                      ...notifications.productUpdates,
                      newFeatures: val,
                    },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-announcements"
            title="Platform announcements"
            description="Important service notices, maintenance windows, and policy updates."
            control={
              <SettingsToggle
                id="notif-announcements"
                label="Platform announcements"
                checked={notifications.productUpdates.platformAnnouncements}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    productUpdates: {
                      ...notifications.productUpdates,
                      platformAnnouncements: val,
                    },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-product-updates"
            title="Product updates"
            description="Curated tips for improving voter turnout and poll completion rates."
            control={
              <SettingsToggle
                id="notif-product-updates"
                label="Product updates"
                checked={notifications.productUpdates.productUpdates}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    productUpdates: {
                      ...notifications.productUpdates,
                      productUpdates: val,
                    },
                  })
                }
              />
            }
          />
        </SettingsSection>

        <SettingsSection title="Notification Delivery Preferences">
          <SettingsRow
            htmlFor="notif-in-app"
            title="In-app notifications"
            description="Show live alerts in the VOXPOP topbar notification bell."
            control={
              <SettingsToggle
                id="notif-in-app"
                label="In-app notifications"
                checked={notifications.delivery.inApp}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    delivery: { ...notifications.delivery, inApp: val },
                  })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="notif-email-delivery"
            title="Email notifications"
            description="Deliver selected alerts to your verified creator email address."
            control={
              <SettingsToggle
                id="notif-email-delivery"
                label="Email notifications"
                checked={notifications.delivery.email}
                onChange={(val) =>
                  onChange({
                    ...notifications,
                    delivery: { ...notifications.delivery, email: val },
                  })
                }
              />
            }
          />
        </SettingsSection>
      </div>
    </SettingsCard>
  );
}
