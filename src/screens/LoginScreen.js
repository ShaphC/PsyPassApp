import React, { useState } from 'react';
import { TextInput, StyleSheet, ImageBackground, View } from 'react-native';
import CyberScreen from '../system/CyberScreen';
import CyberText from '../system/CyberText';
import CyberButton from '../system/CyberButton';
import GlowPanel from '../system/GlowPanel';
import TerminalFeed from '../system/TerminalFeed';
import PulseAlert from '../system/PulseAlert';
import { spacing } from '../design/spacing';

export default function LoginScreen({ navigation }) {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');

  return (
    <CyberScreen>
      <ImageBackground
        source={require('../assets/login-bg.jpg')}
        style={styles.bg}
        resizeMode="cover"
      >
        <CyberText
          variant="header"
          style={{ textAlign: 'center', marginBottom: spacing.xl }}
        >
          PSYCHO-PASS
        </CyberText>

        <GlowPanel>
          <TextInput
            placeholder="ID"
            placeholderTextColor="#7DA2C3"
            style={styles.input}
            value={id}
            onChangeText={setId}
          />
          <TextInput
            placeholder="PASSWORD"
            placeholderTextColor="#7DA2C3"
            secureTextEntry
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
          <TerminalFeed
            lines={[
              'Authenticating...',
              'Checking Dominance Protocol...',
              'System nominal'
            ]}
            speed={40}
          />
        </GlowPanel>

        <CyberButton
          title="LOGIN"
          onPress={() => navigation.navigate('Home')}
          risk="low"
        />
      </ImageBackground>
    </CyberScreen>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg
  },
  input: {
    borderWidth: 1,
    borderColor: '#00FFB2',
    borderRadius: 6,
    padding: spacing.md,
    marginVertical: spacing.sm,
    color: '#CBE8FF'
  }
});
