// Sinh 2 theme VS Code chuẩn PANTONE 14-4812 Aqua Splash (#85CED1). Chạy: node vscode-extension/build-theme.js
const fs = require('fs');
const path = require('path');

const P = {
  dark: {
    type: 'dark',
    name: 'Aqua Splash 2027 Deep',
    bg: '#041b21', bg2: '#072730', side: '#03151a', bar: '#021115', hover: '#0c3b46', sel: '#125461',
    border: '#175966', fg: '#e6faf8', muted: '#6fa8ad', accent: '#85ced1', accent2: '#38f2e6', onAccent: '#031b20',
    err: '#ff7b8a', warn: '#ffe08a', ok: '#6ff2d0', str: '#a8f0c6', num: '#ffe08a', kw: '#6be4ff', fn: '#85ced1', ty: '#52d6ff', cm: '#588c94', vr: '#e6faf8', pu: '#8abbc0'
  },
  light: {
    type: 'light',
    name: 'Aqua Splash 2027 Light',
    bg: '#f2fdfc', bg2: '#e2f7f6', side: '#e7f9f8', bar: '#d4f2f1', hover: '#c9eeed', sel: '#b4e6e5',
    border: '#9fd8d9', fg: '#06292f', muted: '#467c82', accent: '#0d9488', accent2: '#0891b2', onAccent: '#ffffff',
    err: '#c8344a', warn: '#a8741a', ok: '#158057', str: '#1f7a4c', num: '#a8741a', kw: '#087f9b', fn: '#0d9488', ty: '#1e68a8', cm: '#6e9ca0', vr: '#06292f', pu: '#467c82'
  }
};

const a = (hex, al) => hex + Math.round(al * 255).toString(16).padStart(2, '0');

function make(c) {
  return {
    name: c.name,
    type: c.type,
    colors: {
      'foreground': c.fg, 'focusBorder': c.accent, 'descriptionForeground': c.muted, 'errorForeground': c.err,
      'widget.shadow': a('#000000', 0.25), 'selection.background': a(c.accent, 0.35),
      'icon.foreground': c.accent,
      'editor.background': c.bg, 'editor.foreground': c.fg,
      'editor.lineHighlightBackground': a(c.accent, 0.08), 'editor.selectionBackground': a(c.accent, 0.30),
      'editor.inactiveSelectionBackground': a(c.accent, 0.16), 'editor.selectionHighlightBackground': a(c.accent, 0.18),
      'editor.wordHighlightBackground': a(c.accent, 0.18), 'editor.findMatchBackground': a(c.warn, 0.45),
      'editor.findMatchHighlightBackground': a(c.accent, 0.25),
      'editorCursor.foreground': c.accent2, 'editorLineNumber.foreground': c.muted, 'editorLineNumber.activeForeground': c.accent2,
      'editorIndentGuide.background1': a(c.accent, 0.14), 'editorIndentGuide.activeBackground1': a(c.accent, 0.45),
      'editorWhitespace.foreground': a(c.accent, 0.18), 'editorBracketMatch.background': a(c.accent, 0.25), 'editorBracketMatch.border': c.accent,
      'editorGroupHeader.tabsBackground': c.bar, 'editorGroup.border': c.border,
      'tab.activeBackground': c.bg, 'tab.inactiveBackground': c.bar, 'tab.activeForeground': c.fg, 'tab.inactiveForeground': c.muted,
      'tab.activeBorderTop': c.accent, 'tab.border': c.border, 'tab.hoverBackground': c.hover,
      'sideBar.background': c.side, 'sideBar.foreground': c.fg, 'sideBar.border': c.border, 'sideBarTitle.foreground': c.accent2,
      'sideBarSectionHeader.background': a(c.accent, 0.08), 'sideBarSectionHeader.foreground': c.accent2,
      'activityBar.background': c.bar, 'activityBar.foreground': c.accent2, 'activityBar.inactiveForeground': c.muted,
      'activityBar.border': c.border, 'activityBar.activeBorder': c.accent,
      'activityBarBadge.background': c.accent, 'activityBarBadge.foreground': c.onAccent,
      'list.hoverBackground': c.hover, 'list.activeSelectionBackground': c.sel, 'list.activeSelectionForeground': c.fg,
      'list.inactiveSelectionBackground': a(c.accent, 0.18), 'list.highlightForeground': c.accent2, 'list.focusOutline': c.accent,
      'statusBar.background': c.accent, 'statusBar.foreground': c.onAccent, 'statusBar.noFolderBackground': c.accent2,
      'statusBar.debuggingBackground': c.warn, 'statusBarItem.hoverBackground': a(c.onAccent, 0.15),
      'titleBar.activeBackground': c.bar, 'titleBar.activeForeground': c.fg, 'titleBar.inactiveBackground': c.bar, 'titleBar.border': c.border,
      'menu.background': c.bg2, 'menu.foreground': c.fg, 'menu.selectionBackground': c.sel, 'menu.selectionForeground': c.fg,
      'button.background': c.accent, 'button.foreground': c.onAccent, 'button.hoverBackground': c.accent2,
      'button.secondaryBackground': c.hover, 'button.secondaryForeground': c.fg, 'button.secondaryHoverBackground': c.sel,
      'input.background': c.bg2, 'input.border': c.border, 'input.foreground': c.fg, 'input.placeholderForeground': c.muted,
      'inputOption.activeBorder': c.accent, 'inputOption.activeBackground': a(c.accent, 0.25),
      'dropdown.background': c.bg2, 'dropdown.border': c.border, 'dropdown.foreground': c.fg,
      'badge.background': c.accent, 'badge.foreground': c.onAccent,
      'checkbox.background': c.bg2, 'checkbox.border': c.accent,
      'progressBar.background': c.accent, 'scrollbarSlider.background': a(c.accent, 0.22),
      'scrollbarSlider.hoverBackground': a(c.accent, 0.38), 'scrollbarSlider.activeBackground': a(c.accent, 0.55),
      'panel.background': c.side, 'panel.border': c.border, 'panelTitle.activeForeground': c.accent2,
      'panelTitle.activeBorder': c.accent, 'panelTitle.inactiveForeground': c.muted,
      'terminal.background': c.side, 'terminal.foreground': c.fg, 'terminalCursor.foreground': c.accent2,
      'terminal.ansiCyan': c.accent, 'terminal.ansiBrightCyan': c.accent2, 'terminal.ansiGreen': c.ok,
      'terminal.ansiRed': c.err, 'terminal.ansiYellow': c.warn, 'terminal.ansiBlue': c.ty,
      'peekViewEditor.background': c.bg2, 'peekViewResult.background': c.side, 'peekViewTitle.background': c.bar,
      'gitDecoration.modifiedResourceForeground': c.warn, 'gitDecoration.untrackedResourceForeground': c.ok,
      'gitDecoration.deletedResourceForeground': c.err,
      'notifications.background': c.bg2, 'notifications.border': c.border,
      'textLink.foreground': c.accent2, 'textLink.activeForeground': c.accent,
      'editorWidget.background': c.bg2, 'editorWidget.border': c.border, 'editorSuggestWidget.selectedBackground': c.sel,
      'quickInput.background': c.bg2, 'quickInputList.focusBackground': c.sel
    },
    tokenColors: [
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.cm, fontStyle: 'italic' } },
      { scope: ['string', 'string.quoted'], settings: { foreground: c.str } },
      { scope: ['constant.numeric', 'constant.language', 'constant.character'], settings: { foreground: c.num } },
      { scope: ['keyword', 'storage', 'storage.type', 'keyword.control'], settings: { foreground: c.kw } },
      { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: c.fn } },
      { scope: ['entity.name.type', 'entity.name.class', 'support.class', 'support.type'], settings: { foreground: c.ty } },
      { scope: ['variable', 'variable.other'], settings: { foreground: c.vr } },
      { scope: ['punctuation', 'meta.brace'], settings: { foreground: c.pu } },
      { scope: ['entity.name.tag', 'markup.heading'], settings: { foreground: c.accent } },
      { scope: ['entity.other.attribute-name'], settings: { foreground: c.accent2 } },
      { scope: ['invalid'], settings: { foreground: c.err } }
    ]
  };
}

const outDir = path.join(__dirname, 'themes');
fs.mkdirSync(outDir, { recursive: true });
for (const k of ['dark', 'light']) {
  const fp = path.join(outDir, `aqua-splash-${k}-color-theme.json`);
  fs.writeFileSync(fp, JSON.stringify(make(P[k]), null, 2));
  console.log('Generated:', fp);
}
