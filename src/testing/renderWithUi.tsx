import React from 'react';

import { render, type RenderResult } from '@testing-library/react';

import { UiProvider, type UiTheme, type UiValue } from '@dloizides/ui-feedback';

export const TEST_THEME: UiTheme = {
  colors: {
    background: '#ffffff',
    surface: '#eeeeee',
    surfaceElevated: '#ffffff',
    text: '#111111',
    textSecondary: '#666666',
    border: '#cccccc',
  },
  palette: { primary: { '500': '#005f73' }, secondary: { '500': '#94d2bd' }, accent: { '500': '#ee9b00' } },
  semantic: {
    error: { '500': '#ae2012' },
    success: { '500': '#0a9396' },
    warning: { '500': '#ca6702' },
    info: { '500': '#0077b6' },
  },
};

const t: UiValue['t'] = (key) => key;

/** Renders `ui` inside the test theme. */
export const renderWithUi = (ui: React.ReactElement): RenderResult => render(<UiProvider theme={TEST_THEME} t={t}>{ui}</UiProvider>);
