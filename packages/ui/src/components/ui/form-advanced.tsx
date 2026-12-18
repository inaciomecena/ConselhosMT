"use client";

import * as React from "react";
import {
  useForm,
  UseFormReturn,
  FieldValues,
  Path,
  RegisterOptions,
  DefaultValues,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "../../lib/utils";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Alert, AlertDescription } from "../ui/alert";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";

export interface FormFieldConfig<T extends FieldValues> {
  name: Path<T>;
  label: string;
  type?:
    | "text"
    | "email"
    | "password"
    | "number"
    | "tel"
    | "url"
    | "search"
    | "date"
    | "select"
    | "checkbox"
    | "textarea";
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  description?: string;
  errorMessage?: string;
  options?: Array<{ value: string; label: string }>;
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
  validation?: z.ZodTypeAny;
}

export interface FormSectionConfig<T extends FieldValues> {
  title: string;
  description?: string;
  fields: FormFieldConfig<T>[];
  columns?: 1 | 2 | 3;
}

export interface FormConfig<T extends FieldValues> {
  schema: z.ZodSchema<T>;
  sections: FormSectionConfig<T>[];
  defaultValues?: Partial<T>;
  onSubmit: (data: T) => Promise<void> | void;
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
  loading?: boolean;
  className?: string;
}

export function useFormConfig<T extends FieldValues>({
  schema,
  defaultValues,
}: {
  schema: z.ZodSchema<T>;
  defaultValues: Partial<T> | undefined;
}): UseFormReturn<T> {
  const formOptions: Parameters<typeof useForm<T>>[0] = {
    resolver: zodResolver(schema as z.ZodSchema<T, z.ZodTypeDef, T>),
    mode: "onBlur",
  };

  if (defaultValues !== undefined) {
    formOptions.defaultValues = defaultValues as DefaultValues<T>;
  }

  return useForm<T>(formOptions) as unknown as UseFormReturn<T>;
}

export interface FormFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  config: FormFieldConfig<T>;
  className?: string;
}

export function FormField<T extends FieldValues>({ form, config, className }: FormFieldProps<T>) {
  const {
    name,
    label,
    type = "text",
    placeholder,
    required,
    disabled,
    readOnly,
    description,
    errorMessage,
    options,
    rows = 3,
    min,
    max,
    step,
  } = config;
  void step;
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = form;

  const error = errors[name];
  const hasError = !!error;

  const inputProps = register(name, {
    required: required ? true : undefined,
    min,
    max,
    disabled,
    readOnly,
  } as RegisterOptions<T, Path<T>>);

  if (type === "select" && options) {
    return (
      <div className={cn("space-y-1.5", className)}>
        <Label htmlFor={name as string}>
          {label}
          {required && (
            <span className="text-destructive ml-1" aria-hidden="true">
              *
            </span>
          )}
        </Label>
        <Select
          {...inputProps}
          value={watch(name) as string}
          onValueChange={(value) => setValue(name, value as T[Path<T>], { shouldValidate: true })}
          disabled={disabled}
        >
          <SelectTrigger
            id={name as string}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${name}-error` : undefined}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasError && (
          <p id={`${name}-error`} className="text-sm text-destructive" role="alert">
            {errorMessage ?? (error as { message?: string })?.message ?? "Campo obrigatório"}
          </p>
        )}
        {description && !hasError && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
    );
  }

  if (type === "textarea") {
    return (
      <div className={cn("space-y-1.5", className)}>
        <Label htmlFor={name as string}>
          {label}
          {required && (
            <span className="text-destructive ml-1" aria-hidden="true">
              *
            </span>
          )}
        </Label>
        <Textarea
          {...inputProps}
          id={name as string}
          rows={rows}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : description ? `${name}-hint` : undefined}
          className={cn(hasError && "border-destructive")}
        />
        {hasError && (
          <p id={`${name}-error`} className="text-sm text-destructive" role="alert">
            {errorMessage ?? (error as { message?: string })?.message ?? "Campo obrigatório"}
          </p>
        )}
        {description && !hasError && (
          <p id={`${name}-hint`} className="text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    );
  }

  if (type === "checkbox") {
    return (
      <div className={cn("space-y-1.5", className)}>
        <div className="flex items-center gap-2">
          <Checkbox
            {...inputProps}
            id={name as string}
            checked={watch(name) as boolean}
            onCheckedChange={(checked) =>
              setValue(name, checked as T[Path<T>], { shouldValidate: true })
            }
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${name}-error` : description ? `${name}-hint` : undefined}
          />
          <Label htmlFor={name as string} className="mb-0 cursor-pointer">
            {label}
            {required && (
              <span className="text-destructive ml-1" aria-hidden="true">
                *
              </span>
            )}
          </Label>
        </div>
        {hasError && (
          <p id={`${name}-error`} className="text-sm text-destructive ml-6" role="alert">
            {errorMessage ?? (error as { message?: string })?.message ?? "Campo obrigatório"}
          </p>
        )}
        {description && !hasError && (
          <p id={`${name}-hint`} className="text-sm text-muted-foreground ml-6">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={name as string}>
        {label}
        {required && (
          <span className="text-destructive ml-1" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      <Input
        {...inputProps}
        id={name as string}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${name}-error` : description ? `${name}-hint` : undefined}
        className={cn(hasError && "border-destructive")}
      />
      {hasError && (
        <p id={`${name}-error`} className="text-sm text-destructive" role="alert">
          {errorMessage ?? (error as { message?: string })?.message ?? "Campo obrigatório"}
        </p>
      )}
      {description && !hasError && (
        <p id={`${name}-hint`} className="text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

export interface FormSectionProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  config: FormSectionConfig<T>;
  className?: string;
}

export function FormSection<T extends FieldValues>({
  form,
  config,
  className,
}: FormSectionProps<T>) {
  const { title, description, fields, columns = 1 } = config;

  return (
    <Card className={cn("space-y-4", className)}>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "space-y-4",
            columns === 2 && "md:grid md:grid-cols-2 md:gap-4 md:space-y-0",
            columns === 3 && "md:grid md:grid-cols-3 md:gap-4 md:space-y-0",
          )}
        >
          {fields.map((field, index) => (
            <FormField key={`${field.name}-${index}`} form={form} config={field} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export interface FormActionsProps {
  submitLabel?: string;
  cancelLabel?: string;
  onCancel?: () => void;
  loading?: boolean;
  submitting?: boolean;
  dirtyFields?: Record<string, boolean>;
  className?: string;
}

export function FormActions({
  submitLabel = "Salvar",
  cancelLabel = "Cancelar",
  onCancel,
  loading = false,
  submitting = false,
  dirtyFields = {},
  className,
}: FormActionsProps) {
  const isDirty = Object.keys(dirtyFields).length > 0;

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-center justify-end gap-3 pt-4 border-t border-border",
        className,
      )}
    >
      {onCancel && (
        <Button type="button" variant="outline" onClick={onCancel} disabled={submitting || loading}>
          {cancelLabel}
        </Button>
      )}
      <Button type="submit" disabled={loading || submitting || (!isDirty && !loading)}>
        {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {submitLabel}
      </Button>
    </div>
  );
}

export interface FormLayoutProps<T extends FieldValues> {
  config: FormConfig<T>;
  className?: string;
}

export function FormLayout<T extends FieldValues>({ config, className }: FormLayoutProps<T>) {
  const { schema, sections, defaultValues, onSubmit, submitLabel, cancelLabel, onCancel, loading } =
    config;

  const form = useFormConfig({ schema, defaultValues });
  const {
    handleSubmit,
    formState: { isSubmitting, dirtyFields },
  } = form;

  return (
    <form
      onSubmit={handleSubmit(async (data: T) => {
        try {
          await onSubmit(data);
        } catch (error) {
          console.error("Form submission error:", error);
        }
      })}
      className={cn("space-y-6", className)}
      noValidate
    >
      {sections.map((section, _index) => (
        <FormSection key={section.title} form={form} config={section} />
      ))}

      <FormActions
        {...(submitLabel !== undefined ? { submitLabel } : {})}
        {...(cancelLabel !== undefined ? { cancelLabel } : {})}
        {...(onCancel !== undefined ? { onCancel } : {})}
        {...(loading !== undefined ? { loading } : {})}
        submitting={isSubmitting}
        dirtyFields={dirtyFields as Record<string, boolean>}
      />
    </form>
  );
}

export interface FieldGroupProps {
  label: string;
  description?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FieldGroup({ label, description, required, children, className }: FieldGroupProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label>
        {label}
        {required && (
          <span className="text-destructive ml-1" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      {children}
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}

export interface ConditionalFieldProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  watchName: Path<T>;
  equals: unknown;
  children: (form: UseFormReturn<T>) => React.ReactNode;
}

export function ConditionalField<T extends FieldValues>({
  form,
  watchName,
  equals,
  children,
}: ConditionalFieldProps<T>) {
  const value = form.watch(watchName);
  const shouldShow = Array.isArray(equals) ? equals.includes(value) : value === equals;

  if (!shouldShow) return null;

  return <>{children(form)}</>;
}

export interface FormErrorSummaryProps {
  errors: Record<string, { message?: string }>;
  className?: string;
}

export function FormErrorSummary({ errors, className }: FormErrorSummaryProps) {
  const errorEntries = Object.entries(errors).filter(([, error]) => error?.message);

  if (errorEntries.length === 0) return null;

  return (
    <Alert variant="destructive" className={cn("mb-4", className)}>
      <AlertCircle className="h-4 w-4" />
      <AlertDescription>
        <p className="font-medium mb-2">O formulário contém erros:</p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          {errorEntries.map(([field, error]) => (
            <li key={field}>{error.message}</li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
}

export interface FormSuccessMessageProps {
  message: string;
  className?: string;
}

export function FormSuccessMessage({ message, className }: FormSuccessMessageProps) {
  return (
    <Alert variant="success" className={cn("mb-4", className)}>
      <CheckCircle className="h-4 w-4" />
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
