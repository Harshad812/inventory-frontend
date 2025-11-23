import { type TextareaHTMLAttributes } from "react";
import { type FormikProps } from "formik";

interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name"> {
  name: string;
  label?: string;
  error?: string;
  touched?: boolean;
  helperText?: string;
  formik?: FormikProps<any>;
}

export const Textarea = ({
  label,
  error,
  touched,
  helperText,
  id,
  className = "",
  formik,
  name,
  value,
  onChange,
  onBlur,
  rows = 4,
  ...props
}: TextareaProps) => {
  const fieldValue = formik ? formik.values[name] : value;
  const fieldError = formik ? (formik.errors[name] as string) : error;
  const fieldTouched = formik ? (formik.touched[name] as boolean) : touched;
  const fieldOnChange = formik ? formik.handleChange : onChange;
  const fieldOnBlur = formik ? formik.handleBlur : onBlur;

  const showError = fieldTouched && fieldError;
  const inputId = id || name;

  return (
    <div>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        name={name}
        value={fieldValue}
        onChange={fieldOnChange}
        onBlur={fieldOnBlur}
        rows={rows}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-slate-200 focus:border-slate-500 outline-none transition-colors resize-y ${
          showError ? "border-red-500" : "border-slate-300"
        } ${className}`}
        {...props}
      />
      {showError && <p className="mt-1 text-sm text-red-600">{fieldError}</p>}
      {!showError && helperText && (
        <p className="mt-1 text-sm text-slate-500">{helperText}</p>
      )}
    </div>
  );
};
