import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import Modal from 'react-native-modal';
import Dropdown from '../dropdown';
import Input from '../input';
import {COLORS} from '../../res/colors';
import styles from './styles';

const AddImageModal = ({
  imageData,
  modalVisible,
  closeModal,
  setting,
  onClear,
  insertImage,
}) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState();
  const [error, setError] = useState(false);

  const button = (onPress, title, color) => (
    <TouchableOpacity onPress={onPress} style={styles.buttonOpacity}>
      <Text
        style={{
          ...styles.buttonText,
          color: color ?? COLORS.purple,
        }}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  const item = header => (
    <>
      <View style={styles.itemView}>
        <Text style={styles.itemText}>{header}</Text>

        {header == 'Alignment' ? (
          <Dropdown
            placeholder="Alignment"
            items={[
              {label: ''},
              {label: 'Left', value: 'left'},
              {label: 'Right', value: 'right'},
            ]}
            open={open}
            setOpen={setOpen}
            value={value}
            setValue={setValue}
            style={{
              width: '80%',
            }}
            dropdownStyle={{
              borderWidth: 1,
              borderColor: COLORS.lightGrey3,
            }}
            onSelectItem={item => setting('Align', item)}
          />
        ) : (
          <Input
            viewStyle={styles.inputView}
            inputStyle={styles.input}
            placeholder={header}
            onChangeText={txt => {
              if (header == 'URL*') setError(false);
              setting(header, txt);
            }}
            keyboardType={header != 'URL*' ? 'numeric' : 'url'}></Input>
        )}
      </View>

      {header == 'URL*' && error ? (
        <Text style={styles.errorText}>URL is required</Text>
      ) : null}
    </>
  );

  return (
    <Modal onBackdropPress={closeModal} isVisible={modalVisible}>
      <View style={styles.mainView}>
        <Text style={styles.header}>Add Image</Text>
        {item('URL*')}
        {item('Width')}
        {item('Height')}
        {item('Border')}
        {item('HSpace')}
        {item('VSpace')}
        {item('Alignment')}

        <View style={styles.buttonView}></View>

        <View style={{flexDirection: 'row'}}>
          {button(
            () => {
              closeModal();
              onClear();
              setError(false);
              setValue('');
            },
            'Cancel',
            COLORS.darkBlack,
          )}

          <View style={styles.line}></View>

          {button(() => {
            if (imageData['URL*']?.trim()?.length > 0) {
              insertImage();
              onClear();
              closeModal();
              setValue('');
            } else {
              setError(true);
            }
          }, 'Add')}
        </View>
      </View>
    </Modal>
  );
};

export default AddImageModal;
