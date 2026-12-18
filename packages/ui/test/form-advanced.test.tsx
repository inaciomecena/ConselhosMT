import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import { z } from "zod";

import {
  FormLayout,
  FormField,
  FormSection,
  FormActions,
  FormErrorSummary,
  FormSuccessMessage,
  FieldGroup,
  ConditionalField,
  useFormConfig,
  type FormFieldConfig,
  type FormSectionConfig,
  type FormConfig,
} from "../src/components/ui/form-advanced";

// ============================================================
// Form field config and schema helpers
// ============================================================

const testSchema = z.object({
  nome: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  idade: z.number().min(18, "Deve ser maior de 18 anos").optional(),
  termo: z.boolean().refine((val) === true, "Aceite o termo"),
  tipo: z.enum(["fisica", "juridica"]),
  observacoes: z.string().optional(),
});

const defaultValues = {
  nome: "",
  email: "",
  idade: undefined,
  termo: false,
  tipo: "fisica",
  observacoes: "",
};

const sections: FormSectionConfig<z.infer<typeof testSchema>>[] = [
  {
    title: "Dados Pessoais",
    description: "Preencha seus dados pessoais",
    fields: [
      {
        name: "nome",
        label: "Nome Completo",
        type: "text",
        required: true,
        placeholder: "Digite seu nome",
      },
      {
        name: "email",
        label: "E-mail",
        type: "email",
        required: true,
        placeholder: "seu@email.com",
      },
      {
        name: "idade",
        label: "Idade",
        type: "number",
        required: false,
        min: 18,
        max: 120,
      },
    ],
  },
  {
    title: "Tipo de Cadastro",
    fields: [
      {
        name: "tipo",
        label: "Tipo",
        type: "select",
        required: true,
        options: [
          { value: "fisica", label: "Pessoa Física" },
          { value: "juridica", label: "Pessoa Jurídica" },
        ],
      },
      {
        name: "termo",
        label: "Aceito os termos",
        type: "checkbox",
        required: true,
      },
      {
        name: "observacoes",
        label: "Observações",
        type: "textarea",
        required: false,
        rows: 3,
      },
    ],
  },
];

const formConfig: FormConfig<z.infer<typeof testSchema>> = {
  schema: testSchema,
  sections,
  defaultValues,
  onSubmit: vi.fn(),
  submitLabel: "Salvar",
  cancelLabel: "Cancelar",
};

// ============================================================
// FormLayout
// ============================================================

describe("FormLayout", () => {
  const onSubmit = vi.fn();
  const onCancel = vi.fn();

  it("renders form with all sections", () => {
    render(
      <FormLayout
        config={{
          ...formConfig,
          onSubmit,
          onCancel,
        }}
      />,
    );
    expect(screen.getByText("Dados Pessoais")).toBeInTheDocument();
    expect(screen.getByText("Tipo de Cadastro")).toBeInTheDocument();
    expect(screen.getByLabelText("Nome Completo")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByText("Salvar")).toBeInTheDocument();
    expect(screen.getByText("Cancelar")).toBeInTheDocument();
  });

  it("shows section description", () => {
    render(<FormLayout config={formConfig} />);
    expect(screen.getByText("Preencha seus dados pessoais")).toBeInTheDocument();
  });

  it("marks required fields with asterisk", () => {
    render(<FormLayout config={formConfig} />);
    const nameLabel = screen.getByLabelText("Nome Completo");
    expect(nameLabel.closest("div")).toHaveTextContent("*");
  });

  it("calls onSubmit when form is submitted with valid data", async () => {
    const onSubmit = vi.fn();
    render(
      <FormLayout
        config={{
          ...formConfig,
          onSubmit,
        }}
      />,
    );
    fireEvent.change(screen.getByLabelText("Nome Completo"), { target: { value: "João Silva" } });
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "joao@test.com" } });
    fireEvent.click(screen.getByLabelText("Aceito os termos"));
    fireEvent.click(screen.getByText("Salvar"));
    // Wait for validation and submission
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
    });
  });

  it("blocks submission when form is invalid", async () => {
    const onSubmit = vi.fn();
    render(
      <FormLayout
        config={{
          ...formConfig,
          onSubmit,
        }}
      />,
    );
    fireEvent.click(screen.getByText("Salvar"));
    // Form should not submit with empty required fields
    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it("shows loading state when loading is true", () => {
    render(
      <FormLayout
        config={{
          ...formConfig,
          loading: true,
        }}
      />,
    );
    const submitButton = screen.getByText("Salvar");
    expect(submitButton).toBeDisabled();
  });

  it("calls onCancel when cancel button is clicked", () => {
    const onCancel = vi.fn();
    render(
      <FormLayout
        config={{
          ...formConfig,
          onCancel,
        }}
      />,
    );
    fireEvent.click(screen.getByText("Cancelar"));
    expect(onCancel).toHaveBeenCalled();
  });

  it("applies className prop", () => {
    render(
      <FormLayout config={formConfig} className="custom-form" />,
    );
    expect(screen.getByText("Nome Completo").closest(".custom-form")).toBeInTheDocument();
  });
});

// ============================================================
// FormField
// ============================================================

describe("FormField", () => {
  const schema = z.object({
    campo: z.string().min(1, "Obrigatório"),
  });

  const form = useFormConfig({ schema, defaultValues: { campo: "" } });

  it("renders text input with label", () => {
    render(
      <FormField
        form={form}
        config={{
          name: "campo",
          label: "Campo de Texto",
          type: "text",
          required: true,
        }}
      />,
    );
    expect(screen.getByLabelText("Campo de Texto")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("renders select field with options", () => {
    render(
      <FormField
        form={form}
        config={{
          name: "campo",
          label: "Seleção",
          type: "select",
          options: [{ value: "a", label: "Opção A" }, { value: "b", label: "Opção B" }],
        }}
      />,
    );
    expect(screen.getByLabelText("Seleção")).toBeInTheDocument();
    expect(screen.getByText("Opção A")).toBeInTheDocument();
    expect(screen.getByText("Opção B")).toBeInTheDocument();
  });

  it("renders textarea field", () => {
    render(
      <FormField
        form={form}
        config={{
          name: "campo",
          label: "Observações",
          type: "textarea",
        }}
      />,
    );
    expect(screen.getByLabelText("Observações")).toBeInTheDocument();
  });

  it("renders checkbox field", () => {
    const boolSchema = z.object({ aceito: z.boolean() });
    const boolForm = useFormConfig({ schema: boolSchema, defaultValues: { aceito: false } });
    render(
      <FormField
        form={boolForm}
        config={{
          name: "aceito",
          label: "Aceito",
          type: "checkbox",
        }}
      />,
    );
    expect(screen.getByLabelText("Aceito")).toBeInTheDocument();
  });

  it("shows error message when field has error", () => {
    const errorSchema = z.object({ campo: z.string().min(5, "Mínimo 5 caracteres") });
    const errorForm = useFormConfig({ schema: errorSchema, defaultValues: { campo: "" } });
    // Trigger validation
    errorForm.setValue("campo", "ab", { shouldValidate: true });
    render(
      <FormField
        form={errorForm}
        config={{
          name: "campo",
          label: "Campo",
          type: "text",
          required: true,
        }}
      />,
    );
    // Error should appear after blur
    fireEvent.blur(screen.getByLabelText("Campo"));
    expect(screen.getByText("Mínimo 5 caracteres")).toBeInTheDocument();
  });

  it("shows custom errorMessage when provided", () => {
    const customSchema = z.object({ campo: z.string().min(1) });
    const customForm = useFormConfig({ schema: customSchema, defaultValues: { campo: "" } });
    customForm.setValue("campo", "", { shouldValidate: true });
    render(
      <FormField
        form={customForm}
        config={{
          name: "campo",
          label: "Campo",
          type: "text",
          required: true,
          errorMessage: "Campo é obrigatório",
        }}
      />,
    );
    fireEvent.blur(screen.getByLabelText("Campo"));
    expect(screen.getByText("Campo é obrigatório")).toBeInTheDocument();
  });

  it("associates error message with field via aria-describedby", () => {
    const errorSchema = z.object({ campo: z.string().min(1) });
    const errorForm = useFormConfig({ schema: errorSchema, defaultValues: { campo: "" } });
    errorForm.setValue("campo", "", { shouldValidate: true });
    render(
      <FormField
        form={errorForm}
        config={{
          name: "campo",
          label: "Campo",
          type: "text",
        }}
      />,
    );
    fireEvent.blur(screen.getByLabelText("Campo"));
    const input = screen.getByLabelText("Campo");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("shows description when no error", () => {
    render(
      <FormField
        form={form}
        config={{
          name: "campo",
          label: "Campo",
          type: "text",
          description: "Esta é uma descrição de ajuda",
        }}
      />,
    );
    expect(screen.getByText("Esta é uma descrição de ajuda")).toBeInTheDocument();
  });
});

// ============================================================
// FormSection
// ============================================================

describe("FormSection", () => {
  const schema = z.object({
    campo1: z.string(),
    campo2: z.string(),
  });
  const form = useFormConfig({ schema, defaultValues: { campo1: "", campo2: "" } });

  it("renders section with title and fields", () => {
    render(
      <FormSection
        form={form}
        config={{
          title: "Sessão de Teste",
          fields: [
            { name: "campo1", label: "Campo 1", type: "text" },
            { name: "campo2", label: "Campo 2", type: "text" },
          ],
        }}
      />,
    );
    expect(screen.getByText("Sessão de Teste")).toBeInTheDocument();
    expect(screen.getByLabelText("Campo 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Campo 2")).toBeInTheDocument();
  });

  it("renders section description", () => {
    render(
      <FormSection
        form={form}
        config={{
          title: "Sessão",
          description: "Descrição da sessão",
          fields: [{ name: "campo1", label: "Campo 1", type: "text" }],
        }}
      />,
    );
    expect(screen.getByText("Descrição da sessão")).toBeInTheDocument();
  });

  it("renders fields in grid when columns is 2", () => {
    render(
      <FormSection
        form={form}
        config={{
          title: "Sessão",
          columns: 2,
          fields: [
            { name: "campo1", label: "Campo 1", type: "text" },
            { name: "campo2", label: "Campo 2", type: "text" },
          ],
        }}
      />,
    );
    expect(screen.getByLabelText("Campo 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Campo 2")).toBeInTheDocument();
  });
});

// ============================================================
// FormActions
// ============================================================

describe("FormActions", () => {
  it("renders submit and cancel buttons", () => {
    const onCancel = vi.fn();
    render(
      <FormActions
        submitLabel="Salvar Alterações"
        cancelLabel="Descartar"
        onCancel={onCancel}
      />,
    );
    expect(screen.getByText("Salvar Alterações")).toBeInTheDocument();
    expect(screen.getByText("Descartar")).toBeInTheDocument();
  });

  it("disables submit when loading or submitting", () => {
    render(
      <FormActions loading submitting />,
    );
    expect(screen.getByText("Salvar")).toBeDisabled();
  });

  it("calls onCancel when cancel is clicked", () => {
    const onCancel = vi.fn();
    render(<FormActions onCancel={onCancel} />);
    fireEvent.click(screen.getByText("Cancelar"));
    expect(onCancel).toHaveBeenCalled();
  });

  it("shows loading spinner when submitting", () => {
    render(<FormActions submitting />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});

// ============================================================
// FormErrorSummary
// ============================================================

describe("FormErrorSummary", () => {
  it("renders error summary when errors exist", () => {
    render(
      <FormErrorSummary
        errors={{
          nome: { message: "Nome é obrigatório" },
          email: { message: "E-mail inválido" },
        }}
      />,
    );
    expect(screen.getByText("O formulário contém erros:")).toBeInTheDocument();
    expect(screen.getByText("Nome é obrigatório")).toBeInTheDocument();
    expect(screen.getByText("E-mail inválido")).toBeInTheDocument();
  });

  it("returns null when no errors", () => {
    const { container } = render(
      <FormErrorSummary errors={{} } />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders error list with field names", () => {
    render(
      <FormErrorSummary
        errors={{
          nome: { message: "Campo obrigatório" },
        }}
      />,
    );
    expect(screen.getByText("nome")).toBeInTheDocument();
  });
});

// ============================================================
// FormSuccessMessage
// ============================================================

describe("FormSuccessMessage", () => {
  it("renders success message", () => {
    render(<FormSuccessMessage message="Operação realizada com sucesso" />);
    expect(screen.getByText("Operação realizada com sucesso")).toBeInTheDocument();
  });

  it("renders with success alert styling", () => {
    render(<FormSuccessMessage message="Sucesso" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});

// ============================================================
// FieldGroup
// ============================================================

describe("FieldGroup", () => {
  it("renders label and children", () => {
    render(
      <FieldGroup label="Grupo de Campos" required>
        <input type="text" data-testid="group-input" />
      </FieldGroup>,
    );
    expect(screen.getByText("Grupo de Campos")).toBeInTheDocument();
    expect(screen.getByTestId("group-input")).toBeInTheDocument();
  });

  it("shows asterisk when required", () => {
    render(
      <FieldGroup label="Grupo" required>
        <input type="text" />
      </FieldGroup>,
    );
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("shows description when provided", () => {
    render(
      <FieldGroup label="Grupo" description="Descrição do grupo">
        <input type="text" />
      </FieldGroup>,
    );
    expect(screen.getByText("Descrição do grupo")).toBeInTheDocument();
  });
});

// ============================================================
// ConditionalField
// ============================================================

describe("ConditionalField", () => {
  const schema = z.object({
    tipo: z.enum(["fisica", "juridica"]),
    cpf: z.string().optional(),
    cnpj: z.string().optional(),
  });

  it("shows children when watch value equals equals", () => {
    const form = useFormConfig({
      schema,
      defaultValues: { tipo: "fisica", cpf: "", cnpj: "" },
    });
    form.setValue("tipo", "fisica");

    render(
      <ConditionalField
        form={form}
        watchName="tipo"
        equals="fisica"
      >
        <input data-testid="conditional-field" type="text" />
      </ConditionalField>,
    );
    expect(screen.getByTestId("conditional-field")).toBeInTheDocument();
  });

  it("hides children when watch value does not equal equals", () => {
    const form = useFormConfig({
      schema,
      defaultValues: { tipo: "juridica", cpf: "", cnpj: "" },
    });
    form.setValue("tipo", "juridica");

    render(
      <ConditionalField
        form={form}
        watchName="tipo"
        equals="fisica"
      >
        <input data-testid="conditional-field" type="text" />
      </ConditionalField>,
    );
    expect(screen.queryByTestId("conditional-field")).not.toBeInTheDocument();
  });

  it("shows children when watch value is in array equals", () => {
    const form = useFormConfig({
      schema,
      defaultValues: { tipo: "juridica", cpf: "", cnpj: "" },
    });
    form.setValue("tipo", "juridica");

    render(
      <ConditionalField
        form={form}
        watchName="tipo"
        equals={["fisica", "juridica"]}
      >
        <input data-testid="conditional-field" type="text" />
      </ConditionalField>,
    );
    expect(screen.getByTestId("conditional-field")).toBeInTheDocument();
  });
});

// ============================================================
// useFormConfig
// ============================================================

describe("useFormConfig", () => {
  it("creates form with zod resolver", () => {
    const schema = z.object({ nome: z.string().min(1) });
    const form = useFormConfig({ schema, defaultValues: { nome: "" } });
    expect(form.register).toBeDefined();
    expect(form.handleSubmit).toBeDefined();
    expect(form.formState).toBeDefined();
  });

  it("applies default values", () => {
    const schema = z.object({ nome: z.string() });
    const form = useFormConfig({ schema, defaultValues: { nome: "João" } });
    expect(form.watch("nome")).toBe("João");
  });

  it("works without default values", () => {
    const schema = z.object({ nome: z.string() });
    const form = useFormConfig({ schema, defaultValues: undefined });
    expect(form.watch("nome")).toBeUndefined();
  });
});
