import React from 'react';
import { View, StyleSheet } from 'react-native';
import CyberScreen from '../system/CyberScreen';
import CyberText from '../system/CyberText';
import GlowPanel from '../system/GlowPanel';
import PulseAlert from '../system/PulseAlert';
import TerminalFeed from '../system/TerminalFeed';

export default function SettingsScreen() {
  return (
    <CyberScreen>
      <CyberText variant="header">SYSTEM SETTINGS</CyberText>

      <GlowPanel>
        <View style={styles.panelHeader}>
          <CyberText>Device Status</CyberText>
          <PulseAlert size={12} color="#00FFB2" />
        </View>
        <TerminalFeed
          lines={[
            'Notifications: ON',
            'Security Level: High',
            'Data Sync: 100%',
            'Device Status: Nominal'
          ]}
          speed={60}
        />
      </GlowPanel>

      <GlowPanel>
        <CyberText>• Notifications</CyberText>
        <CyberText>• Security</CyberText>
        <CyberText>• Data Sync</CyberText>
        <CyberText>• Device Status</CyberText>
      </GlowPanel>
    </CyberScreen>
  );
}

const styles = StyleSheet.create({
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});
