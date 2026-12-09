type OperationStatusProps = {
  kind: 'loading' | 'error'
  message: string
}

export function OperationStatus({ kind, message }: OperationStatusProps) {
  return (
    <p role={kind === 'error' ? 'alert' : 'status'}>
      {message}
    </p>
  )
}