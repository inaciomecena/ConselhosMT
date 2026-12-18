import { test, expect } from "@playwright/test";

test.describe("Design System - DataTable flows", () => {
  test("consultar, filtrar, ordenar e paginar tabela", async ({ page }) => {
    await page.goto("/design-system");

    // Navigate to DataTable section
    await page.click('text="DataTable Avançado"');

    // Verify table renders
    await expect(page.getByText("João Silva")).toBeVisible();
    await expect(page.getByText("Maria Santos")).toBeVisible();

    // Test search
    await page.click('input[aria-label="Buscar na tabela"]');
    await page.fill('input[aria-label="Buscar na tabela"]', "João");
    await expect(page.getByText("João Silva")).toBeVisible();
    await expect(page.queryByText("Maria Santos")).not.toBeVisible();

    // Clear search
    await page.click('input[aria-label="Buscar na tabela"]');
    await page.fill('input[aria-label="Buscar na tabela"]', "");
    await expect(page.getByText("Maria Santos")).toBeVisible();

    // Test sorting
    await page.click('th:has-text("Nome")');
    await expect(page.getByText("João Silva")).toBeVisible();

    // Test pagination
    await page.click('button[aria-label="Próxima página"]');
    await expect(page.getByText("Página 2")).toBeVisible();
  });
});

test.describe("Design System - Calendar flows", () => {
  test("navegar pelo calendário e consultar detalhes de um evento", async ({ page }) => {
    await page.goto("/design-system");

    await page.click('text="Calendário Avançado"');

    // Verify calendar renders
    await expect(page.getByText("Reunião de Planejamento")).toBeVisible();
    await expect(page.getByText("Prazo de Entrega")).toBeVisible();

    // Navigate between periods
    await page.click('button:has-text("Próximo mês")');
    await expect(page.getByText("Reunião de Planejamento")).toBeVisible();

    // Click on event to open details
    await page.click('text="Reunião de Planejamento"');
    await expect(page.getByText("Descrição")).toBeVisible();
  });

  test("alternar entre visualizações mensal, semanal, diária e lista", async ({ page }) => {
    await page.goto("/design-system");
    await page.click('text="Calendário Avançado"');

    // Check month view is default
    await expect(page.getByText("Mês")).toBeVisible();

    // Switch to week view
    await page.click('text="Semana"');
    await expect(page.getByText("Semana")).toBeVisible();

    // Switch to day view
    await page.click('text="Dia"');
    await expect(page.getByText("Dia")).toBeVisible();

    // Switch to list view
    await page.click('text="Lista"');
    await expect(page.getByText("Lista")).toBeVisible();
  });
});

test.describe("Design System - File components", () => {
  test("selecionar arquivos válidos e inválidos", async ({ page }) => {
    await page.goto("/design-system");
    await page.click('text="Documentos Avançados"');

    // Verify upload zone
    await expect(page.getByText("Arraste e solte ou clique para selecionar")).toBeVisible();

    // Verify file type icon renders
    await expect(page.getByText("documento.pdf")).toBeVisible();
  });
});

test.describe("Design System - Navigation flows", () => {
  test("interagir com menus e navegação mobile", async ({ page }) => {
    await page.goto("/design-system");
    await page.click('text="Navegação Avançada"');

    // Verify navigation menu
    await expect(page.getByText("Início")).toBeVisible();
    await expect(page.getByText("Conselhos")).toBeVisible();

    // Test mobile navigation (hamburger menu)
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('[aria-label="Menu"]');
    await expect(page.getByText("Dashboard")).toBeVisible();

    // Test council switcher
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.click('text="Selecionar conselho"');
    await expect(page.getByText("Conselho de Saúde")).toBeVisible();
  });
});

test.describe("Design System - Form flows", () => {
  test("preencher, validar e submeter formulário demonstrativo", async ({ page }) => {
    await page.goto("/design-system");
    await page.click('text="Formulário Avançado"');

    // Fill required fields
    await page.click('input[label="Nome Completo"]');
    await page.fill('input[label="Nome Completo"]', "João Silva");
    await page.click('input[label="E-mail"]');
    await page.fill('input[label="E-mail"]', "joao@test.com");
    await page.click('text="Aceito os termos"');

    // Submit
    await page.click('button:has-text("Salvar")');

    // Should show success message
    await expect(page.getByText("Operação realizada com sucesso")).toBeVisible();
  });

  test("bloquear submissão inválida", async ({ page }) => {
    await page.goto("/design-system");
    await page.click('text="Formulário Avançado"');

    // Try to submit without filling required fields
    await page.click('button:has-text("Salvar")');

    // Should show validation errors
    await expect(page.getByText("Nome é obrigatório")).toBeVisible();
  });
});

test.describe("Design System - Theme switching", () => {
  test("alternar entre tema claro e escuro", async ({ page }) => {
    await page.goto("/design-system");

    // Check light theme by default
    await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");

    // Find and click theme toggle
    await page.click('[aria-label="Alternar tema"]');
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // Switch back
    await page.click('[aria-label="Alternar tema"]');
    await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
  });
});

test.describe("Design System - Dialog, Sheet, Toast, Confirm", () => {
  test("interagir com Dialog, Sheet, Toast e confirmações", async ({ page }) => {
    await page.goto("/design-system");

    // Test Dialog
    await page.click('text="Diálogo"');
    await expect(page.getByRole("dialog")).toBeVisible();

    // Test Sheet
    await page.click('text="Painel Lateral"');
    await expect(page.getByRole("dialog")).toBeVisible();

    // Test Toast
    await page.click('text="Notificação"');
    await expect(page.getByRole("alert")).toBeVisible();

    // Test ConfirmDialog
    await page.click('text="Confirmação"');
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});

test.describe("Design System - Breakpoints", () => {
  const breakpoints = [
    { width: 375, height: 667, name: "mobile" },
    { width: 768, height: 1024, name: "tablet" },
    { width: 1024, height: 768, name: "desktop" },
    { width: 1440, height: 900, name: "desktop-lg" },
    { width: 1920, height: 1080, name: "desktop-xl" },
  ];

  for (const bp of breakpoints) {
    test(`validar layout em ${bp.name} (${bp.width}x${bp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto("/design-system");

      // Page should load without errors
      await expect(page.getByText("Design System")).toBeVisible();

      // Check for horizontal overflow
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = bp.width;
      expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 20); // Allow small tolerance
    });
  }
});

test.describe("Design System - Accessibility E2E", () => {
  test("navegação por teclado", async ({ page }) => {
    await page.goto("/design-system");

    // Tab through interactive elements
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");

    // Verify focus is visible
    const focused = await page.locator(":focus");
    await expect(focused).toBeVisible();
  });

  test("fechamento por Escape", async ({ page }) => {
    await page.goto("/design-system");

    // Open a dialog
    await page.click('text="Diálogo"');
    await expect(page.getByRole("dialog")).toBeVisible();

    // Press Escape to close
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();
  });
});
