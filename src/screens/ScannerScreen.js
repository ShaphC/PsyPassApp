import React from 'react';
import { View, StyleSheet } from 'react-native';
import CyberScreen from '../system/CyberScreen';
import CyberText from '../system/CyberText';
import GlowPanel from '../system/GlowPanel';
import CyberButton from '../system/CyberButton';
import CyberMeter from '../system/CyberMeter';
import PulseAlert from '../system/PulseAlert';
import TerminalFeed from '../system/TerminalFeed';
import RadarHUD from '../system/RadarHUD';

export default function ScannerScreen() {
  return (
    <CyberScreen>
      <CyberText variant="header">DOMINATOR ANALYSIS</CyberText>

      <GlowPanel>
        <View style={styles.panelHeader}>
          <CyberText>ID: 43752</CyberText>
          <PulseAlert size={16} />
        </View>
        <CyberText style={{ color: '#FF2E63' }}>STATUS: HIGH RISK</CyberText>
        <CyberMeter value={192} />
        <TerminalFeed
          lines={[
            'Scanning crime scene...',
            'Crime coefficient detected',
            'Updating system logs'
          ]}
          speed={50}
        />
      </GlowPanel>

      {/* Radar HUD */}
      <RadarHUD targets={[
        { offsetX: -40, offsetY: -20 },
        { offsetX: 30, offsetY: 50 }
      ]} />

      <View style={styles.buttons}>
        <CyberButton title="NON-LETHAL PARALYZER" risk="low" />
        <CyberButton title="LETHAL ELIMINATOR" risk="high" />
      </View>
    </CyberScreen>
  );
}

const styles = StyleSheet.create({
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  buttons: {
    marginTop: 20
  }
});
