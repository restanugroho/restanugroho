type Item = string | [string, number] | number
const rows: Item[][] = [
  [
    'Esc',
    0.25,
    'F1',
    'F2',
    'F3',
    'F4',
    0.25,
    'F5',
    'F6',
    'F7',
    'F8',
    0.25,
    'F9',
    'F10',
    'F11',
    'F12',
    0.25,
    'Del',
    0.25,
    'Dial',
  ],
  [
    '~',
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '0',
    '–',
    '=',
    ['Back', 2],
    0.25,
    'Home',
  ],
  [['Tab', 1.5], ...'QWERTYUIOP', '[', ']', ['\\', 1.5], 0.25, 'PgUp'],
  [['Caps', 1.75], ...'ASDFGHJKL', ';', "' ", ['Enter', 2.25], 0.25, 'PgDn'],
  [
    ['Shift', 2.25],
    ...'ZXCVBNM',
    ',',
    '.',
    '/',
    ['Shift', 1.75],
    0.25,
    '↑',
    0.25,
    'End',
  ],
  [
    ['Ctrl', 1.25],
    ['Alt', 1.25],
    ['Cmd', 1.25],
    ['resta ✳', 6.25],
    'Alt',
    'Fn',
    'Ctrl',
    0.25,
    '←',
    '↓',
    '→',
  ],
]
export const layout = rows.flatMap((row, r) => {
  let offset = 0
  return row.flatMap((item) => {
    if (typeof item === 'number') {
      offset += item
      return []
    }
    const [label, width] = typeof item === 'string' ? [item, 1] : item
    const x = offset + width / 2 - 8.125
    offset += width
    return [{ label, width, x, y: 2.63 - r - (r === 0 ? 0 : 0.26), row: r }]
  })
})
