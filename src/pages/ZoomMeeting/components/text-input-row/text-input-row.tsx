import React from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';

export interface TextInputRowProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  maxLength?: number;
  secureTextEntry?: boolean;
}

export function TextInputRow({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  maxLength,
}: TextInputRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.textWrapper}>
        <Text style={styles.text}>{label}</Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        clearButtonMode="while-editing"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
        maxLength={maxLength}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginLeft: 10,
    paddingVertical: 5,
    alignItems: 'center',
    flexDirection: 'row',
    borderBottomColor: '#8b8b9b',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  textWrapper: {
    flex: 1,
  },
  text: {
    color: '#8b8b9b',
  },
  input: {
    flex: 2,
    height: 40,
  },
});
