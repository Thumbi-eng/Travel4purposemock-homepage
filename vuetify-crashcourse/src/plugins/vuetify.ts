/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({

 
  // defaults: {
  //   VBtn: {
  //     color: 'primary',
  //     variant: 'flat',
  //   },
  //   VBtnSecondary: {
  //     color: 'secondary',
  //     variant: 'flat',
  //   },
  //   VBtnTertiary: {
  //     rounded: true,
  //     variant: 'plain',
  //   },
  // },
  theme: {
    defaultTheme: 'customTheme',
    themes: {
      customTheme: {
        dark: false,
        colors: {
          primary: '#E65100', // orange-darken-3
          secondary: '#FFCC80', // optional lighter contrast color
        }
      }
    }
  }
})