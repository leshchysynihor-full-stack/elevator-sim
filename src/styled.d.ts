import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      bg: string;
      cardBorder: string;
    };
    radius: {
      card: string;
    };
    shadow: {
      card: string;
    };
  }
}


