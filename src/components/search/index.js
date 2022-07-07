import React from 'react';
import { Image, SafeAreaView, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../res/colors';
import styles from './styles';

const Search = ({
  mainViewStyle,
  textInputStyle,
  placeholderTextColor,
  searchViewStyle,
  imageStyle,
  placeholder,
  autoFocus,
  value,
  onChange,
  onClear,
  onSubmit
}) => {
  return (
    <SafeAreaView>
      <View style={{
        ...styles.mainView,
        ...mainViewStyle,
      }}>
        <TextInput
          value={value}
          placeholder={placeholder}
          style={{
            ...styles.textInput,
            ...textInputStyle,
          }}
          placeholderTextColor={placeholderTextColor ?? COLORS.lightGrey2}
          autoFocus={autoFocus ?? false}
          onChangeText={onChange}
          onSubmitEditing={onSubmit}
        />

        {value != null && value.length < 1 ? (
          <View
            style={{
              ...styles.view,
              ...searchViewStyle,
            }}>
            <Image
              style={{ ...styles.image, ...imageStyle }}
              source={require('../../../assets/images/search.png')}
            />
          </View>
        ) : (
          <TouchableOpacity
            onPress={onClear}
            style={{
              ...styles.opacity,
              ...searchViewStyle,
            }}>
            <Image
              style={{ ...styles.image, ...imageStyle }}
              source={require('../../../assets/images/clear.png')}
            />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Search;
