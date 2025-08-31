import React from 'react';
import {
  TouchableOpacity,
  Image,
  Dimensions,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import {COLORS} from '../../res/colors';
import styles from './styles';

const Header = ({ 
  mainViewStyle,
  leftImage,
  leftImageStyle,
  leftIcon,
  leftIconImage,
  leftIconImageStyle,
  leftText,
  leftViewStyle,
  leftTextStyle,
  leftPress,
  centerText,
  centerViewStyle,
  centerTextStyle,
  rightImage,
  rightImageStyle,
  rightText,
  rightViewStyle,
  rightTextStyle,
  rightLoading,
  rightPress,
  filter,
  filterPress,
  filterViewStyle,
  filterImageStyle,
  notifications,
  notificationsCount,
  notificationsViewStyle,
  notificationImageStyle,
  notificationsPress,
  menu,
  menuPress,
  search,
  searchPress,
  searchStyle,
}) => {
  const {width} = Dimensions.get('window');

  return (
    <View
      style={{
        ...styles.mainView,
        ...mainViewStyle,
      }}>
      {leftIconImage ? (
        <View style={styles.leftView}>
          {menu ? (
            <TouchableOpacity style={styles.leftOpacity} onPress={menuPress}>
              <Image
                style={{...styles.image, left: width / 25, bottom: 5}}
                source={require('../../../assets/images/whiteMenu.png')}></Image>
            </TouchableOpacity>
          ) : null}

          {menu ? null : (
            <TouchableOpacity
              style={{
                ...styles.leftOpacity,
                width: menu ? width / 6 : width / 3,
                ...leftViewStyle,
              }}
              onPress={leftPress}>
              <Image
                style={{...styles.image, ...leftIconImageStyle}}
                source={leftIconImage}></Image>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <TouchableOpacity
          onPress={leftPress}
          style={{
            ...styles.leftOpacity,
            ...leftViewStyle,
          }}>
          {leftIcon ? (
            <Image
              style={styles.image}
              source={require('../../../assets/images/whiteBack.png')}></Image>
          ) : (
            <Image
              style={{...styles.image, ...leftImageStyle}}
              source={leftImage}></Image>
          )}
          <Text
            style={{
              ...styles.leftText,
              ...leftTextStyle,
            }}>
            {leftText ?? 'Back'}
          </Text>
        </TouchableOpacity>
      )}

      <View
        style={{
          ...styles.centerView,
          ...centerViewStyle,
        }}>
        <Text
          style={{
            ...styles.centerText,
            ...centerTextStyle,
          }}>
          {centerText}
        </Text>
      </View>

      {filter ? (
        <TouchableOpacity
          onPress={filterPress}
          style={{
            ...styles.filterOpacity,
            ...filterViewStyle,
          }}>
          <Image
            style={{...styles.image, ...filterImageStyle}}
            source={require('../../../assets/images/filter.png')}></Image>
        </TouchableOpacity>
      ) : null}

      {search ? (
        <TouchableOpacity
          onPress={searchPress}
          style={{
            width: width / 10,
            alignItems: 'flex-end',
            right: width / 4.8,
            ...searchStyle,
          }}>
          <Image
            style={{...styles.image}}
            source={require('../../../assets/images/search.png')}></Image>
        </TouchableOpacity>
      ) : null}

      {notifications ? (
        <TouchableOpacity
          onPress={notificationsPress}
          style={{
            ...styles.filterOpacity,
            ...notificationsViewStyle,
          }}>
          <Image
            style={{...styles.image, ...notificationImageStyle}}
            source={require('../../../assets/images/notifications.png')}></Image>

          {notificationsCount > 0 ? (
            <View style={styles.countView}>
              <Text style={styles.countText}>{notificationsCount}</Text>
            </View>
          ) : notificationsCount == 0 ? null : (
            <ActivityIndicator
              color={COLORS.orange}
              size={12}
              style={{left: 10, bottom: 5}}
            />
          )}
        </TouchableOpacity>
      ) : null}

      {!rightLoading ? (
        <TouchableOpacity
          onPress={rightPress}
          style={{
            width: filter || notifications ? width / 7 : width / 3,
            alignItems: 'center',
            ...rightViewStyle,
          }}>
          {rightImage ? (
            <Image
              style={{...styles.image, ...rightImageStyle}}
              source={rightImage}></Image>
          ) : (
            <Text
              style={{
                ...styles.rightText,
                ...rightTextStyle,
              }}>
              {rightText}
            </Text>
          )}
        </TouchableOpacity>
      ) : (
        <ActivityIndicator
          style={{
            width: width / 3.5,
            alignItems: 'flex-end',
            ...rightViewStyle,
          }}
          color={COLORS.purple}
        />
      )}
    </View>
  );
};

export default Header;
