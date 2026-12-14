import { useEffect, useRef, useState } from 'react';
import {
  Alert, Button, Checkbox, CircularProgress, FormControl, FormControlLabel,
  FormHelperText, FormLabel, Radio, RadioGroup,
} from '@mui/material';
import { submitOrder } from '../api/ordersApi.js';
import { COURIER_PRICE } from '../utils/cart.js';
import { initialFormData, normalizePhone, validateOrderForm } from '../utils/formValidation.js';
import { formatPrice } from '../utils/productUtils.js';
import FormField from './FormField.jsx';
import { readStorage, writeStorage } from '../utils/storage.js';

const DRAFT_KEY = 'kr5-react-shop-order-draft';
const LEGACY_DRAFT_KEY = 'kontur-order-draft:v1';
const contactFields = [
  { name: 'name', label: 'Имя', autoComplete: 'name', input: { maxLength: 70 } },
  { name: 'email', label: 'Электронная почта', autoComplete: 'email', type: 'email', input: { maxLength: 254 } },
  { name: 'phone', label: 'Телефон', autoComplete: 'tel', type: 'tel', placeholder: '+7 (999) 123-45-67', input: { maxLength: 24 } },
];

function readDraft() {
  const saved = readStorage(DRAFT_KEY, null) ?? readStorage(LEGACY_DRAFT_KEY, {});
  const draft = { ...initialFormData };

  for (const key of ['name', 'email', 'phone', 'address', 'comment']) {
    if (typeof saved[key] === 'string') draft[key] = saved[key];
  }
  if (saved.delivery === 'courier') draft.delivery = 'courier';
  return draft;
}

function writeDraft(draft) {
  if (writeStorage(DRAFT_KEY, draft)) {
    writeStorage(LEGACY_DRAFT_KEY, null);
  }
}

export default function OrderForm({ onSuccess, onDeliveryChange, order }) {
  const [formData, setFormData] = useState(initialFormData);
  const [isDraftLoaded, setIsDraftLoaded] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [status, setStatus] = useState('idle');
  const pendingRequest = useRef(null);
  const isSending = status === 'sending';
  const needsDelivery = order.lines.length > 0;
  const delivery = needsDelivery ? formData.delivery : null;
  const errors = validateOrderForm({ ...formData, delivery });
  const invalidFields = Object.keys(errors);
  const hasDraft = Object.keys(initialFormData).some((key) =>
    key !== 'consent' && formData[key] !== initialFormData[key],
  );

  useEffect(() => {
    setFormData(readDraft());
    setIsDraftLoaded(true);
  }, []);

  useEffect(() => {
    if (!isDraftLoaded) return;

    const { consent, ...fields } = formData;
    writeDraft(hasDraft ? fields : null);
  }, [formData, hasDraft, isDraftLoaded]);

  useEffect(() => {
    onDeliveryChange(delivery);
  }, [delivery, onDeliveryChange]);

  useEffect(() => () => pendingRequest.current?.abort(), []);

  function handleFieldChange(event) {
    const { name, type, value, checked } = event.target;
    setFormData((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    if (status === 'error') setStatus('idle');
  }

  function fieldProps(name) {
    return {
      name,
      value: formData[name],
      error: isSubmitted ? errors[name] : undefined,
      onChange: handleFieldChange,
    };
  }

  function clearDraft() {
    setFormData(initialFormData);
    setIsSubmitted(false);
    setStatus('idle');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pendingRequest.current) return;

    setIsSubmitted(true);
    if (invalidFields.length) {
      document.getElementById(`order-${invalidFields[0]}`)?.focus();
      return;
    }

    const controller = new AbortController();
    pendingRequest.current = controller;
    const shipping = delivery === 'courier' ? COURIER_PRICE : 0;
    setStatus('sending');

    const payload = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: normalizePhone(formData.phone),
      address: shipping ? formData.address.trim() : '',
      comment: formData.comment.trim(),
      delivery,
      items: order.lines.map(({ id, quantity }) => ({ id, quantity })),
      promo: order.promo,
      total: order.quote.total + shipping,
    };

    try {
      const receipt = await submitOrder(payload, { signal: controller.signal });
      if (controller.signal.aborted) return;

      writeDraft(null);
      onSuccess(receipt);
    } catch {
      if (!controller.signal.aborted) setStatus('error');
    } finally {
      if (pendingRequest.current === controller) pendingRequest.current = null;
    }
  }

  const consentError = isSubmitted ? errors.consent : undefined;
  return (
    <form className="card shadow-sm order-form" noValidate onSubmit={handleSubmit}>
      <div className="card-header bg-primary text-white">
        <h1 className="h4 mb-0">Форма заявки</h1>
      </div>
      <fieldset disabled={isSending} className="card-body order-fieldset">
        <legend className="visually-hidden">Контактные данные</legend>
        <Alert severity="info" icon={false}>Поля со звёздочкой обязательны.</Alert>
        {isSubmitted && invalidFields.length > 0 && <Alert severity="warning">Проверьте поля формы.</Alert>}
        <div className="form-grid">
          {contactFields.map(({ name, ...field }) => (
            <FormField key={name} {...fieldProps(name)} {...field} required />
          ))}
        </div>
        {needsDelivery && (
          <FormControl className="delivery-field">
            <FormLabel id="delivery-label">Получение</FormLabel>
            <RadioGroup
              row name="delivery" aria-labelledby="delivery-label" value={delivery}
              onChange={handleFieldChange}
            >
              <FormControlLabel value="pickup" control={<Radio />} label="Самовывоз" />
              <FormControlLabel value="courier" control={<Radio />} label={`Курьер · ${formatPrice(COURIER_PRICE)}`} />
            </RadioGroup>
          </FormControl>
        )}
        {delivery === 'courier' && (
          <FormField
            {...fieldProps('address')} label="Адрес доставки" autoComplete="street-address"
            input={{ maxLength: 180 }} required
          />
        )}
        <FormField
          {...fieldProps('comment')} label="Комментарий" placeholder="Необязательно, от 10 до 500 символов"
          multiline minRows={3} input={{ maxLength: 500 }}
        />
        <FormControl error={Boolean(consentError)}>
          <FormControlLabel
            label="Согласен на обработку данных для учебной заявки"
            control={
              <Checkbox
                id="order-consent" name="consent" required checked={formData.consent}
                slotProps={{ input: { 'aria-describedby': consentError ? 'consent-error' : undefined } }}
                onChange={handleFieldChange}
              />
            }
          />
          {consentError && <FormHelperText id="consent-error">{consentError}</FormHelperText>}
        </FormControl>
        {status === 'error' && (
          <Alert severity="error">Не удалось отправить заявку. Данные сохранены, попробуйте ещё раз.</Alert>
        )}
        <div className="form-actions">
          <Button
            type="submit" variant="contained" disabled={isSending}
            startIcon={isSending ? <CircularProgress size={16} color="inherit" /> : undefined}
          >
            {isSending ? 'Отправляем…' : 'Отправить заявку'}
          </Button>
          {hasDraft && (
            <Button variant="outlined" color="secondary" onClick={clearDraft} disabled={isSending}>
              Очистить черновик
            </Button>
          )}
        </div>
        <p className="form-note">Черновик хранится в этом браузере. Отправка заявки имитируется.</p>
      </fieldset>
    </form>
  );
}
