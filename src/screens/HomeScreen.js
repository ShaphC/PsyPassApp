import React from 'react';
import { View, StyleSheet } from 'react-native';
import CyberScreen from '../system/CyberScreen';
import CyberText from '../system/CyberText';
import GlowPanel from '../system/GlowPanel';
import CyberButton from '../system/CyberButton';
import PulseAlert from '../system/PulseAlert';
import TerminalFeed from '../system/TerminalFeed';

export default function HomeScreen({ navigation }) {
  return (
    <CyberScreen>
      <CyberText variant="header">WELCOME, INSPECTOR</CyberText>

      <GlowPanel>
        <View style={styles.panelHeader}>
          <CyberText>Dominance Level: 189</CyberText>
          <PulseAlert size={16} />
        </View>
        <TerminalFeed
          lines={[
            'Scanning team status...',
            'All systems nominal',
            'Alert: 2 new cases',
            'Dominance report stable'
          ]}
        />
      </GlowPanel>

      <View style={styles.buttons}>
        <CyberButton
          title="CRIME SCANNER"
          onPress={() => navigation.navigate('Scanner')}
          risk="medium"
        />
        <CyberButton
          title="SETTINGS"
          onPress={() => navigation.navigate('Settings')}
          risk="low"
        />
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
