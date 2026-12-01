import { useState, type FormEvent } from 'react';
import { ImageUploadField } from './ImageUploadField';
import { isSiteUrl } from '../../data/cmsData';

export type Field =
  | { key: string; label?: string; kind?: 'text' | 'paragraph' | 'lines' | 'number' | 'boolean' | 'url' | 'email' | 'image'; required?: boolean }
  | { key: string; label?: string; kind: 'select'; options: string[] }
  | { key: string; label?: string; kind: 'items'; fields: Field[] };

type Values = Record<string, unknown>;

const inputClass = 'w-full rounded-lg border border-ivory-400 bg-white px-3 py-2 text-sm text-forest-950';

export const fieldLabel = (field: Field) => field.label ?? field.key
  .replace(/([a-z])([A-Z])/g, '$1 $2')
  .replace(/^./, letter => letter.toUpperCase());

function emptyValue(field: Field) {
  switch (field.kind) {
    case 'lines':
    case 'items': return [];
    case 'number': return 0;
    case 'boolean': return false;
    case 'select': return field.options[0];
    default: return '';
  }
}

export function emptyRecord(fields: Field[]): Values {
  return Object.fromEntries(fields.map(field => [field.key, emptyValue(field)]));
}

export function Fields({ fields, values, onChange }: { fields: Field[]; values: Values; onChange: (next: Values) => void }) {
  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2">
      {fields.map(field => {
        const value = values[field.key] ?? emptyValue(field);
        const update = (next: unknown) => onChange({ ...values, [field.key]: next });
        const label = fieldLabel(field);

        if (field.kind === 'image') {
          return <ImageUploadField key={field.key} label={label} value={String(value)} onChange={update} />;
        }

        if (field.kind === 'items') {
          const items = value as Values[];
          return (
            <fieldset key={field.key} className="min-w-0 space-y-3 rounded-xl border border-ivory-400 p-3 sm:p-4 sm:col-span-2">
              <legend className="px-1 font-semibold text-forest-900">{label}</legend>
              {items.map((item, index) => (
                <div key={index} className="space-y-2 rounded-lg border border-ivory-400 p-3">
                  <Fields fields={field.fields} values={item} onChange={next => update(items.map((entry, i) => i === index ? next : entry))} />
                  <button type="button" className="text-sm font-semibold text-red-800 underline" onClick={event => {
                    if (!event.currentTarget.closest('fieldset')?.querySelector('[data-image-uploading]')) {
                      update(items.filter((_, i) => i !== index));
                    }
                  }}>Remove item {index + 1}</button>
                </div>
              ))}
              <button type="button" className="text-sm font-semibold text-forest-800 underline" onClick={() => update([...items, emptyRecord(field.fields)])}>Add item</button>
            </fieldset>
          );
        }

        if (field.kind === 'boolean') {
          return (
            <label key={field.key} className="flex items-center gap-2 self-end py-2 text-sm font-semibold">
              <input type="checkbox" checked={Boolean(value)} onChange={event => update(event.target.checked)} />
              {label}
            </label>
          );
        }

        const isMultiline = field.kind === 'paragraph' || field.kind === 'lines';
        return (
          <label key={field.key} className={`space-y-1 text-sm font-semibold ${isMultiline ? 'sm:col-span-2' : ''}`}>
            <span>{label}{field.kind === 'lines' && <span className="ml-2 text-xs font-normal text-charcoal-600">One per line</span>}</span>
            {field.kind === 'select' ? (
              <select className={inputClass} value={String(value)} onChange={event => update(event.target.value)}>
                {field.options.map(option => <option key={option}>{option}</option>)}
              </select>
            ) : isMultiline ? (
              <textarea className={inputClass} rows={4} required={field.required}
                value={Array.isArray(value) ? value.join('\n') : String(value)}
                onChange={event => update(field.kind === 'lines' ? event.target.value.split('\n') : event.target.value)} />
            ) : (
              <input className={inputClass} type={field.kind === 'number' || field.kind === 'email' ? field.kind : 'text'}
                value={String(value)} required={field.required ?? field.kind === 'number'}
                onChange={event => update(field.kind === 'number' && event.target.value !== '' ? event.target.valueAsNumber : event.target.value)} />
            )}
          </label>
        );
      })}
    </div>
  );
}

export function cleanValues(fields: Field[], values: Values): Values {
  const result = { ...values };
  for (const field of fields) {
    const value = result[field.key];
    if (field.kind === 'lines') {
      result[field.key] = (value as string[] | undefined)?.map(line => line.trim()).filter(Boolean) ?? [];
    } else if (field.kind === 'items') {
      result[field.key] = (value as Values[] | undefined)?.map(item => cleanValues(field.fields, item)) ?? [];
    } else if (typeof value === 'string') {
      const trimmed = value.trim();
      if ('required' in field && field.required && !trimmed) throw new Error(`${fieldLabel(field)} is required.`);
      if (field.kind === 'email' && trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        throw new Error(`Enter a valid email address for ${fieldLabel(field).toLowerCase()}.`);
      }
      if (field.kind === 'url' && !isSiteUrl(trimmed)) {
        throw new Error(`Enter a valid web address or site path for ${fieldLabel(field).toLowerCase()}.`);
      }
      result[field.key] = trimmed;
    }
  }
  return result;
}

export const primaryButton = 'rounded-lg bg-forest-800 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-900 disabled:opacity-50';
export const secondaryButton = 'rounded-lg border border-ivory-400 px-4 py-2 text-sm font-semibold text-forest-900 hover:bg-ivory-200 disabled:opacity-40';

export function ContentEditor({ fields, initial, onSave, onCancel }: {
  fields: Field[];
  initial: object;
  onSave: (values: Values) => void;
  onCancel?: () => void;
}) {
  const [values, setValues] = useState({ ...emptyRecord(fields), ...initial });
  const [error, setError] = useState('');
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      if (event.currentTarget.querySelector('[data-image-uploading]')) throw new Error('Wait for the image upload to finish before saving.');
      const cleaned = cleanValues(fields, values);
      onSave(cleaned);
      setValues(cleaned);
      setError('');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not save changes.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-ivory-400 bg-ivory-100 p-4 sm:p-6">
      <Fields fields={fields} values={values} onChange={setValues} />
      {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
      <div className="flex gap-2">
        <button className={primaryButton}>Save changes</button>
        {onCancel && <button type="button" className={secondaryButton} onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
