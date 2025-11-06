import React, { useState, useEffect } from 'react';
import { Bell, Volume2, VolumeX, Monitor, Settings, TestTube } from 'lucide-react';
import {
  requestNotificationPermission,
  testAudioAlerts,
  playSignalAlert,
  testNotificationSystem
} from '../utils/notificationSystem';
import {
  getNotificationSettings,
  saveNotificationSettings,
  type NotificationSettings
} from '../utils/tradingEnhancements';

interface NotificationSettingsComponentProps {
  onClose: () => void;
  onSettingsChange: (settings: NotificationSettings) => void;
}

const NotificationSettingsComponent: React.FC<NotificationSettingsComponentProps> = ({
  onClose,
  onSettingsChange
}) => {
  const [settings, setSettings] = useState<NotificationSettings>(getNotificationSettings());
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    // Check current notification permission
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const handleSettingChange = (key: keyof NotificationSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    saveNotificationSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleRequestPermission = async () => {
    const permission = await requestNotificationPermission();
    setNotificationPermission(permission);
  };

  const handleTestAudio = async () => {
    setTesting(true);
    try {
      await testAudioAlerts();
    } catch (error) {
      console.error('Audio test failed:', error);
    } finally {
      setTimeout(() => setTesting(false), 3000);
    }
  };

  const handleTestBuySignal = async () => {
    setTesting(true);
    try {
      await playSignalAlert('buy', true);
    } catch (error) {
      console.error('Buy signal test failed:', error);
    } finally {
      setTimeout(() => setTesting(false), 1000);
    }
  };

  const handleTestSellSignal = async () => {
    setTesting(true);
    try {
      await playSignalAlert('sell', true);
    } catch (error) {
      console.error('Sell signal test failed:', error);
    } finally {
      setTimeout(() => setTesting(false), 1000);
    }
  };

  const handleTestFullNotification = async () => {
    setTesting(true);
    try {
      testNotificationSystem();
    } catch (error) {
      console.error('Full notification test failed:', error);
    } finally {
      setTimeout(() => setTesting(false), 2000);
    }
  };

  const getPermissionStatus = () => {
    switch (notificationPermission) {
      case 'granted':
        return { text: 'Granted', color: 'text-green-400' };
      case 'denied':
        return { text: 'Denied', color: 'text-red-400' };
      default:
        return { text: 'Not Requested', color: 'text-yellow-400' };
    }
  };

  const permissionStatus = getPermissionStatus();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg border border-gray-700 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="px-6 py-4 bg-gray-750 border-b border-gray-700 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white flex items-center">
            <Bell className="w-6 h-6 mr-2" />
            Notification Settings
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          {/* Main Settings */}
          <div className="space-y-6">
            {/* Enable Notifications */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4">General Settings</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Enable Notifications</div>
                    <div className="text-sm text-gray-400">Master switch for all notifications</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.enabled}
                      onChange={(e) => handleSettingChange('enabled', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Audio Alerts</div>
                    <div className="text-sm text-gray-400">Play sound for new signals</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.soundEnabled}
                      onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Browser Notifications</div>
                    <div className="text-sm text-gray-400">Show desktop notifications</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Status: <span className={permissionStatus.color}>{permissionStatus.text}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {notificationPermission === 'default' && (
                      <button
                        onClick={handleRequestPermission}
                        className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded transition-colors"
                      >
                        Request Permission
                      </button>
                    )}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.browserNotifications && notificationPermission === 'granted'}
                        onChange={(e) => handleSettingChange('browserNotifications', e.target.checked)}
                        disabled={notificationPermission !== 'granted'}
                        className="sr-only peer"
                      />
                      <div className={`w-11 h-6 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all ${
                        notificationPermission === 'granted' 
                          ? 'bg-gray-600 peer-focus:ring-4 peer-focus:ring-blue-800 peer-checked:bg-blue-600' 
                          : 'bg-gray-700 opacity-50'
                      }`}></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Alert Filtering */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Alert Filtering</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Signal Confidence Threshold
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={settings.confidenceThreshold}
                      onChange={(e) => handleSettingChange('confidenceThreshold', Number(e.target.value))}
                      className="flex-1 h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <span className="text-white font-mono text-sm min-w-[3rem]">
                      {settings.confidenceThreshold}%
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    Only show notifications for signals above this confidence level
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Alert Filter
                  </label>
                  <select
                    value={settings.alertFilter}
                    onChange={(e) => handleSettingChange('alertFilter', e.target.value)}
                    className="w-full bg-gray-600 border border-gray-500 text-white px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Signals</option>
                    <option value="medium+">Medium Confidence+</option>
                    <option value="high">High Confidence Only</option>
                  </select>
                  <div className="text-xs text-gray-400 mt-1">
                    Filter signals based on confidence level
                  </div>
                </div>
              </div>
            </div>

            {/* Test Section */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <TestTube className="w-5 h-5 mr-2" />
                Test Notifications
              </h3>
              
              <div className="space-y-3">
                <div className="text-sm text-gray-400 mb-3">
                  Test your notification settings before going live
                </div>
                
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <button
                    onClick={handleTestAudio}
                    disabled={testing}
                    className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
                  >
                    {testing ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <TestTube className="w-4 h-4" />
                    )}
                    <span>Test All</span>
                  </button>
                  
                  <button
                    onClick={handleTestBuySignal}
                    disabled={testing || !settings.soundEnabled}
                    className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Test BUY</span>
                  </button>
                  
                  <button
                    onClick={handleTestSellSignal}
                    disabled={testing || !settings.soundEnabled}
                    className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Test SELL</span>
                  </button>
                  
                  <button
                    onClick={handleTestFullNotification}
                    disabled={testing}
                    className="flex items-center justify-center space-x-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
                  >
                    <Bell className="w-4 h-4" />
                    <span>Test Full</span>
                  </button>
                </div>

                {notificationPermission === 'denied' && (
                  <div className="bg-red-900/50 border border-red-400 rounded p-3">
                    <div className="text-red-400 text-sm">
                      <strong>Browser Notifications Blocked</strong><br />
                      Please enable notifications in your browser settings to receive desktop alerts.
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Hotkeys Info */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                Keyboard Shortcuts
              </h3>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Refresh Data:</span>
                  <span className="text-white font-mono">Spacebar</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Mark Signal Taken:</span>
                  <span className="text-white font-mono">T</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Mark Signal Ignored:</span>
                  <span className="text-white font-mono">I</span>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Shortcuts work when not typing in input fields
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-4 border-t border-gray-700 flex justify-end">
            <button
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettingsComponent;
