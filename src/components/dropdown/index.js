import React from 'react';
import {View, Text, Image} from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import styles from './styles';

const Dropdown = ({
  data,
  placeholder,
  selectedValue,
  viewStyle,
  onSelect,
  buttonStyle,
  style,
  rowTextForSelection,
  disabled,
}) => {
  return (
    <View
      style={{
        ...styles.mainView,
        ...viewStyle,
      }}>
      <SelectDropdown
        disabled={disabled ?? false}
        data={data}
        onSelect={onSelect}
        renderCustomizedButtonChild={() => {
          return (
            <>
              {selectedValue ? (
                <Text style={styles.selectedText}>{selectedValue}</Text>
              ) : (
                <Text style={styles.placeholderText}>{placeholder}</Text>
              )}
            </>
          );
        }}
        renderDropdownIcon={() => {
          return selectedValue ? (
            <Image
              style={styles.arrowImage}
              source={require('../../../assets/images/bottomArrow2.png')}
            />
          ) : (
            <Image source={require('../../../assets/images/bottomArrow.png')} />
          );
        }}
        rowTextForSelection={
          rowTextForSelection ? rowTextForSelection : item => item
        }
        dropdownIconPosition={'right'}
        buttonStyle={{
          ...styles.button,
          ...buttonStyle,
        }}
        rowTextStyle={styles.rowText}
        dropdownStyle={{...style}}
      />
    </View>
  );
};

export default Dropdown;
