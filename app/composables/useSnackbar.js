export function useSnackbar() {
  const open = useState('snackbar-open', () => false)
  const message = useState('snackbar-message', () => '')
  const color = useState('snackbar-color', () => 'primary')
  function show(msg, c = 'primary') {
    message.value = msg
    color.value = c
    open.value = true
  }
  return { show }
}
