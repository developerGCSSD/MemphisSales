import * as React from 'react';
import {StackActions, CommonActions} from '@react-navigation/native';

export const isReadyRef = React.createRef();

export const navigationRef = React.createRef();

export const routeNameRef = React.createRef();

export function replace(...args) {
  navigationRef.current?.dispatch(StackActions.replace(...args));
}
export function reset(...args) {
  navigationRef.current?.dispatch(CommonActions.reset(...args));
}


export function navigate(name, params) {
  console.log('isReady ref', isReadyRef.current);
  console.log('navigationRef', navigationRef.current);
  if (isReadyRef.current && navigationRef.current) {
    console.log('navigate from if');
    navigationRef.current.navigate(name, params);
  } else {
    // console.log('navigate from else');
    // navigationRef.current.navigate(name);
    // You can decide what to do if the app hasn't mounted
    // You can ignore this, or add these actions to a queue you can call later
  }
}
