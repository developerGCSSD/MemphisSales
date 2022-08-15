import { HTMLContentModel, HTMLElementModel } from 'react-native-render-html';
import { actions } from 'react-native-pell-rich-editor';
import table from '@native-html/table-plugin';
import WebView from 'react-native-webview';
import { Dimensions } from 'react-native';
import { COLORS } from './colors';

const { width, height } = Dimensions.get('window');

export const textColors = [
  { color: 'aliceblue', settingColor: '#f0f8ff' },
  { color: 'antiquewhite', settingColor: '#faebd7' },
  { color: 'aqua', settingColor: '#00ffff' },
  { color: 'aquamarine', settingColor: '#7fffd4' },
  { color: 'azure', settingColor: '#f0ffff' },
  { color: 'beige', settingColor: '#f5f5dc' },
  { color: 'bisque', settingColor: '#ffe4c4' },
  { color: 'black', settingColor: '#000000' },
  { color: 'blanchedalmond', settingColor: '#ffebcd' },
  { color: 'blue', settingColor: '#0000ff' },
  { color: 'blueviolet', settingColor: '#8a2be2' },
  { color: 'brown', settingColor: '#a52a2a' },
  { color: 'burlywood', settingColor: '#deb887' },
  { color: 'cadetblue', settingColor: '#5f9ea0' },
  { color: 'chartreuse', settingColor: '#7fff00' },
  { color: 'chocolate', settingColor: '#d2691e' },
  { color: 'coral', settingColor: '#ff7f50' },
  { color: 'cornflowerblue', settingColor: '#6495ed' },
  { color: 'cornsilk', settingColor: '#fff8dc' },
  { color: 'crimson', settingColor: '#dc143c' },
  { color: 'cyan', settingColor: '#00ffff' },
  { color: 'darkblue', settingColor: '#00008b' },
  { color: 'darkcyan', settingColor: '#008b8b' },
  { color: 'darkgoldenrod', settingColor: '#b8860b' },
  { color: 'darkgray', settingColor: '#a9a9a9' },
  { color: 'darkgreen', settingColor: '#006400' },
  { color: 'darkkhaki', settingColor: '#bdb76b' },
  { color: 'darkmagenta', settingColor: '#8b008b' },
  { color: 'darkolivegreen', settingColor: '#556b2f' },
  { color: 'darkorange', settingColor: '#ff8c00' },
  { color: 'darkorchid', settingColor: '#9932cc' },
  { color: 'darkred', settingColor: '#8b0000' },
  { color: 'darksalmon', settingColor: '#e9967a' },
  { color: 'darkseagreen', settingColor: '#8fbc8f' },
  { color: 'darkslateblue', settingColor: '#483d8b' },
  { color: 'darkslategray', settingColor: '#2f4f4f' },
  { color: 'darkturquoise', settingColor: '#00ced1' },
  { color: 'darkviolet', settingColor: '#9400d3' },
  { color: 'deeppink', settingColor: '#ff1493' },
  { color: 'deepskyblue', settingColor: '#00bfff' },
  { color: 'dimgray', settingColor: '#696969' },
  { color: 'dodgerblue', settingColor: '#1e90ff' },
  { color: 'firebrick', settingColor: '#b22222' },
  { color: 'floralwhite', settingColor: '#fffaf0' },
  { color: 'forestgreen', settingColor: '#228b22' },
  { color: 'fuchsia', settingColor: '#ff00ff' },
  { color: 'gainsboro', settingColor: '#dcdcdc' },
  { color: 'ghostwhite', settingColor: '#f8f8ff' },
  { color: 'gold', settingColor: '#ffd700' },
  { color: 'goldenrod', settingColor: '#daa520' },
  { color: 'gray', settingColor: '#808080' },
  { color: 'green', settingColor: '#008000' },
  { color: 'greenyellow', settingColor: '#adff2f' },
  { color: 'honeydew', settingColor: '#f0fff0' },
  { color: 'hotpink', settingColor: '#ff69b4' },
  { color: 'indianred', settingColor: '#cd5c5c' },
  { color: 'indigo', settingColor: '#4b0082' },
  { color: 'ivory', settingColor: '#fffff0' },
  { color: 'khaki', settingColor: '#f0e68c' },
  { color: 'lavender', settingColor: '#e6e6fa' },
  { color: 'lavenderblush', settingColor: '#fff0f5' },
  { color: 'lawngreen', settingColor: '#7cfc00' },
  { color: 'lemonchiffon', settingColor: '#fffacd' },
  { color: 'lightblue', settingColor: '#add8e6' },
  { color: 'lightcoral', settingColor: '#f08080' },
  { color: 'lightcyan', settingColor: '#e0ffff' },
  { color: 'lightgoldenrodyellow', settingColor: '#fafad2' },
  { color: 'lightgrey', settingColor: '#d3d3d3' },
  { color: 'lightgreen', settingColor: '#90ee90' },
  { color: 'lightpink', settingColor: '#ffb6c1' },
  { color: 'lightsalmon', settingColor: '#ffa07a' },
  { color: 'lightseagreen', settingColor: '#20b2aa' },
  { color: 'lightskyblue', settingColor: '#87cefa' },
  { color: 'lightslategray', settingColor: '#778899' },
  { color: 'lightsteelblue', settingColor: '#b0c4de' },
  { color: 'lightyellow', settingColor: '#ffffe0' },
  { color: 'lime', settingColor: '#00ff00' },
  { color: 'limegreen', settingColor: '#32cd32' },
  { color: 'linen', settingColor: '#faf0e6' },
  { color: 'magenta', settingColor: '#ff00ff' },
  { color: 'maroon', settingColor: '#800000' },
  { color: 'mediumaquamarine', settingColor: '#66cdaa' },
  { color: 'mediumblue', settingColor: '#0000cd' },
  { color: 'mediumorchid', settingColor: '#ba55d3' },
  { color: 'mediumpurple', settingColor: '#9370d8' },
  { color: 'mediumseagreen', settingColor: '#3cb371' },
  { color: 'mediumslateblue', settingColor: '#7b68ee' },
  { color: 'mediumspringgreen', settingColor: '#00fa9a' },
  { color: 'mediumturquoise', settingColor: '#48d1cc' },
  { color: 'mediumvioletred', settingColor: '#c71585' },
  { color: 'midnightblue', settingColor: '#191970' },
  { color: 'mintcream', settingColor: '#f5fffa' },
  { color: 'mistyrose', settingColor: '#ffe4e1' },
  { color: 'moccasin', settingColor: '#ffe4b5' },
  { color: 'navajowhite', settingColor: '#ffdead' },
  { color: 'navy', settingColor: '#000080' },
  { color: 'oldlace', settingColor: '#fdf5e6' },
  { color: 'olive', settingColor: '#808000' },
  { color: 'olivedrab', settingColor: '#6b8e23' },
  { color: 'orange', settingColor: '#ffa500' },
  { color: 'orangered', settingColor: '#ff4500' },
  { color: 'orchid', settingColor: '#da70d6' },
  { color: 'palegoldenrod', settingColor: '#eee8aa' },
  { color: 'palegreen', settingColor: '#98fb98' },
  { color: 'paleturquoise', settingColor: '#afeeee' },
  { color: 'palevioletred', settingColor: '#d87093' },
  { color: 'papayawhip', settingColor: '#ffefd5' },
  { color: 'peachpuff', settingColor: '#ffdab9' },
  { color: 'peru', settingColor: '#cd853f' },
  { color: 'pink', settingColor: '#ffc0cb' },
  { color: 'plum', settingColor: '#dda0dd' },
  { color: 'powderblue', settingColor: '#b0e0e6' },
  { color: 'purple', settingColor: '#800080' },
  { color: 'rebeccapurple', settingColor: '#663399' },
  { color: 'red', settingColor: '#ff0000' },
  { color: 'rosybrown', settingColor: '#bc8f8f' },
  { color: 'royalblue', settingColor: '#4169e1' },
  { color: 'saddlebrown', settingColor: '#8b4513' },
  { color: 'salmon', settingColor: '#fa8072' },
  { color: 'sandybrown', settingColor: '#f4a460' },
  { color: 'seagreen', settingColor: '#2e8b57' },
  { color: 'seashell', settingColor: '#fff5ee' },
  { color: 'sienna', settingColor: '#a0522d' },
  { color: 'silver', settingColor: '#c0c0c0' },
  { color: 'skyblue', settingColor: '#87ceeb' },
  { color: 'slateblue', settingColor: '#6a5acd' },
  { color: 'slategray', settingColor: '#708090' },
  { color: 'snow', settingColor: '#fffafa' },
  { color: 'springgreen', settingColor: '#00ff7f' },
  { color: 'steelblue', settingColor: '#4682b4' },
  { color: 'tan', settingColor: '#d2b48c' },
  { color: 'teal', settingColor: '#008080' },
  { color: 'thistle', settingColor: '#d8bfd8' },
  { color: 'tomato', settingColor: '#ff6347' },
  { color: 'turquoise', settingColor: '#40e0d0' },
  { color: 'violet', settingColor: '#ee82ee' },
  { color: 'wheat', settingColor: '#f5deb3' },
  { color: 'white', settingColor: '#ffffff' },
  { color: 'whitesmoke', settingColor: '#f5f5f5' },
  { color: 'yellow', settingColor: '#ffff00' },
  { color: 'yellowgreen', settingColor: '#9acd32' },
];

export const fontSizes = [
  { size: 10, settingSize: 1 },
  { size: 13, settingSize: 2 },
  { size: 16, settingSize: 3 },
  { size: 18, settingSize: 4 },
  { size: 24, settingSize: 5 },
  { size: 32, settingSize: 6 },
  { size: 48, settingSize: 7 },
];

export const overdueColors = [
  { name: 'lastMinuteLeads', color: '#df4759' },
  { name: 'shortRunLeads', color: COLORS.orange },
  { name: 'longRunLeads', color: COLORS.green },
];

export const statusColor = [
  { id: [6, 14], color: COLORS.lightBlue },
  { id: [2, 3, 4], color: COLORS.orange },
  { id: [5, 7, 8, 9, 13], color: '#df4759' },
  { id: [1], color: COLORS.green },
  { id: [10, 11, 12], color: '#d3d3d3' },
];

export const overdue_status_key = [
  { return: 'lastMinuteLeads', display: 'Last Minute Leads' },
  { return: 'shortRunLeads', display: 'Short Run Leads' },
  { return: 'longRunLeads', display: 'Long Run Leads' },
];

export const topTabData = [
  { text: 'All Messages', type: 'all' },
  { text: 'Client Replies', type: 'client_replies' },
  { text: 'Sent', type: 'sales_replies' },
  { text: 'Bookmarks', type: 'bookmark' },
];

export const communicationTypeData = [
  { type: 'Email', image: require('../../assets/images/mail.png') },
  { type: 'WhatsApp', image: require('../../assets/images/whatsapp.png') },
  { type: 'Other', image: require('../../assets/images/other.png') },
];

const renderers = {
  table,
};

export const htmlConfig = {
  renderers,
  WebView,
  renderersProps: {
    table: {
      animationType: 'animated',
      tableStyleSpecs: {
        outerBorderWidthPx: 1,
        rowsBorderWidthPx: 1,
        columnsBorderWidthPx: 1,
        fitContainerWidth: false,
      },
    },
  },
  defaultWebViewProps: { containerStyle: { width: width * 0.9 } },
};

export const fontElementModel = HTMLElementModel.fromCustomModel({
  tagName: 'font',
  contentModel: HTMLContentModel.mixed,
  getUADerivedStyleFromAttributes({ face, color, size }) {
    let style = {};
    if (face) {
      style.fontFamily = face;
    }
    if (color) {
      style.color = color;
    }
    if (size) {
      style.fontSize = `${fontSizes.filter(item => item.settingSize == size)[0].size
        }px`;
    }

    return style;
  },
});

export const RichToolbarActions = [
  actions.setBold,
  actions.setItalic,
  actions.setUnderline,
  actions.setStrikethrough,
  actions.alignLeft,
  actions.alignCenter,
  actions.alignRight,
  actions.alignFull,
  actions.insertBulletsList,
  actions.insertOrderedList,
  actions.insertLink,
  'payment',
  'foreColor',
  'backColor',
  'fontSize',
  actions.indent,
  actions.outdent,
  actions.blockquote,
  actions.undo,
  actions.redo,
  actions.removeFormat,
  actions.line,
  actions.setSubscript,
  actions.setSuperscript,
];