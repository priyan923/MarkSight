// src/lib/markdown/format.ts

export interface SelectionState {
  text: string;
  selectionStart: number;
  selectionEnd: number;
}

export interface FormattingResult {
  text: string;
  selectionStart: number;
  selectionEnd: number;
}

/**
 * Escapes special characters for regex creation.
 */
export function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Helper to inspect markdown markers wrapping or preceding text.
 */
export function findMatchAtPosition(text: string, regex: RegExp, position: number) {
  // Shared helper implementation
  // Returns match data or null
}

export function smartInsert(
  state: SelectionState,
  prefix: string,
  suffix = ""
): FormattingResult {
  const { text, selectionStart, selectionEnd } = state;
  const selectedText = text.slice(selectionStart, selectionEnd);

  // Check if formatting already exists to toggle it off
  if (text.slice(selectionStart - prefix.length, selectionStart) === prefix &&
      text.slice(selectionEnd, selectionEnd + suffix.length) === suffix) {
    return {
      text: text.slice(0, selectionStart - prefix.length) + selectedText + text.slice(selectionEnd + suffix.length),
      selectionStart: selectionStart - prefix.length,
      selectionEnd: selectionEnd - prefix.length + selectedText.length,
    };
  }

  // Otherwise, inject formatting
  const newText = text.slice(0, selectionStart) + prefix + selectedText + suffix + text.slice(selectionEnd);
  return {
    text: newText,
    selectionStart: selectionStart + prefix.length,
    selectionEnd: selectionEnd + prefix.length + selectedText.length,
  };
}

export function smartHeading(state: SelectionState, level: number): FormattingResult {
  const { text, selectionStart, selectionEnd } = state;
  // Logic to locate line boundaries, insert/replace/remove '#' marks up to the level parameter
  // ...
  return { text, selectionStart, selectionEnd };
}

export function insertLine(state: SelectionState, template: string): FormattingResult {
  // Logic for inserting lists (- [ ], 1., etc.) or blockquotes at the beginning of lines
  // ...
  return { text, selectionStart, selectionEnd };
}

export function removeFormatting(state: SelectionState): FormattingResult {
  // Strip block/inline markdown syntax inside selection boundaries
  // ...
  return { text, selectionStart, selectionEnd };
}
