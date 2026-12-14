import { TextField } from '@mui/material';

export default function FormField({ name, label, value, error, onChange, input, required, ...props }) {
  const id = `order-${name}`;
  return (
    <div>
      <label htmlFor={id} className="form-label">{label}{required && ' *'}</label>
      <TextField
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        error={Boolean(error)}
        helperText={error}
        required={required}
        fullWidth
        slotProps={{ htmlInput: input }}
        {...props}
      />
    </div>
  );
}
