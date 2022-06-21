import React, {useState} from 'react';
import {View, TextInput, TouchableOpacity, Image} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Input = ({
  viewStyle,
  inputStyle,
  ref,
  placeholder,
  value,
  multiline,
  maxLength,
  secureTextEntry,
  keyboardType,
  blurOnSubmit,
  onBlur,
  onChangeText,
  onSubmitEditing,
  profile,
  date,
  onCalendarPress,
  nonEditable,
  selection,
}) => {
  const [passwordHidden, setPasswordHidden] = useState(secureTextEntry);
  const [inputIcon, setInputIcon] = useState(
    secureTextEntry ? require('../../../assets/images/hidePassword.png') : null,
  );

  return (
    <View
      onTouchStart={date ? onCalendarPress : null}
      style={{
        ...styles.mainView,
        ...viewStyle,
      }}>
      <TextInput
        style={{
          ...styles.textInput,
          ...inputStyle,
        }}
        multiline={multiline ?? false}
        maxLength={maxLength}
        ref={ref}
        placeholder={placeholder}
        placeholderTextColor={profile ? COLORS.grey1 : 'rgba(33, 33, 33, 0.31)'}
        editable={profile || date || nonEditable ? false : true}
        value={value}
        secureTextEntry={passwordHidden}
        keyboardType={keyboardType}
        blurOnSubmit={blurOnSubmit}
        onBlur={onBlur}
        onChangeText={onChangeText}
        selection={selection}
        onSubmitEditing={onSubmitEditing}></TextInput>

      {secureTextEntry ? (
        <TouchableOpacity
          disabled={nonEditable}
          onPress={() => {
            setInputIcon(
              inputIcon == require('../../../assets/images/hidePassword.png')
                ? require('../../../assets/images/showPassword.png')
                : require('../../../assets/images/hidePassword.png'),
            );
            setPasswordHidden(!passwordHidden);
          }}
          style={styles.opacity}>
          <Image style={styles.image} source={inputIcon} />
        </TouchableOpacity>
      ) : date ? (
        <TouchableOpacity onPress={onCalendarPress} style={styles.opacity}>
          {value != '' ? (
            <Image
              style={styles.image}
              source={require('../../../assets/images/calendarBg.png')}
            />
          ) : (
            <Image
              style={styles.image}
              source={require('../../../assets/images/calendar.png')}
            />
          )}
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default Input;
