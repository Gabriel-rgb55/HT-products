"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkPassword, createSession, destroySession, isAdmin } from "@/lib/admin-auth";
import { getPool } from "@/lib/db";
import { isRateLimited } from "@/lib/rate-limit";

export type FormState = { error?: string } | undefined;

const TEN_MINUTES = 10 * 60 * 1000;

// Varje ändring kontrollerar inloggningen igen, eftersom Server Actions kan anropas direkt.
async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

function text(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function whole(value: FormDataEntryValue | null, max = 1_000_000) {
  const number = Number(value);
  return Number.isInteger(number) && number >= 0 && number <= max ? number : null;
}

export async function login(_state: FormState, formData: FormData): Promise<FormState> {
  const forwarded = (await headers()).get(process.env.TRUSTED_IP_HEADER || "x-forwarded-for");
  const ip = forwarded?.split(",").pop()?.trim() || "unknown";

  if (isRateLimited(`admin:${ip}`, 5, TEN_MINUTES) || isRateLimited("admin:global", 30, TEN_MINUTES)) {
    return { error: "För många försök. Vänta en stund och försök igen." };
  }

  const password = formData.get("password");
  if (typeof password !== "string" || !checkPassword(password)) {
    return { error: "Fel lösenord." };
  }

  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function addItem(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();

  const name = text(formData.get("name"), 120);
  const size = text(formData.get("size"), 40);
  const category = text(formData.get("category"), 60);
  const quantity = whole(formData.get("quantity"));
  const minLevel = whole(formData.get("min_level"));

  if (!name) return { error: "Ange ett produktnamn." };
  if (quantity === null || minLevel === null) return { error: "Antal och varningsgräns måste vara heltal från 0." };

  try {
    await getPool().query(
      `INSERT INTO inventory_items (name, size, category, quantity, min_level)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (name, size) DO UPDATE
         SET quantity = inventory_items.quantity + EXCLUDED.quantity,
             category = CASE WHEN EXCLUDED.category = '' THEN inventory_items.category ELSE EXCLUDED.category END,
             min_level = EXCLUDED.min_level,
             updated_at = now()`,
      [name, size, category, quantity, minLevel],
    );
  } catch {
    return { error: "Kunde inte spara. Kontrollera databasanslutningen." };
  }

  revalidatePath("/admin");
}

// Identifierar en lagerrad. Raden skapas först när den ändras, så hela sortimentet kan visas utan att fyllas i.
function itemFrom(formData: FormData) {
  const name = text(formData.get("name"), 120);
  const size = text(formData.get("size"), 40);
  const category = text(formData.get("category"), 60);
  return name ? { name, size, category } : null;
}

// Ändrar saldot relativt (+/-) så att två samtidiga ändringar inte skriver över varandra.
export async function adjustQuantity(formData: FormData) {
  await requireAdmin();

  const item = itemFrom(formData);
  const delta = Number(formData.get("delta"));
  if (!item || !Number.isInteger(delta) || Math.abs(delta) > 1_000_000) return;

  await getPool().query(
    `INSERT INTO inventory_items (name, size, category, quantity)
     VALUES ($1, $2, $3, GREATEST($4::int, 0))
     ON CONFLICT (name, size) DO UPDATE
       SET quantity = GREATEST(inventory_items.quantity + $4::int, 0), updated_at = now()`,
    [item.name, item.size, item.category, delta],
  );

  revalidatePath("/admin");
}

export async function setQuantity(formData: FormData) {
  await requireAdmin();

  const item = itemFrom(formData);
  const quantity = whole(formData.get("quantity"));
  if (!item || quantity === null) return;

  await getPool().query(
    `INSERT INTO inventory_items (name, size, category, quantity)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (name, size) DO UPDATE SET quantity = EXCLUDED.quantity, updated_at = now()`,
    [item.name, item.size, item.category, quantity],
  );

  revalidatePath("/admin");
}

export async function setMinLevel(formData: FormData) {
  await requireAdmin();

  const item = itemFrom(formData);
  const minLevel = whole(formData.get("min_level"));
  if (!item || minLevel === null) return;

  await getPool().query(
    `INSERT INTO inventory_items (name, size, category, min_level)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (name, size) DO UPDATE SET min_level = EXCLUDED.min_level, updated_at = now()`,
    [item.name, item.size, item.category, minLevel],
  );

  revalidatePath("/admin");
}

// Bara för egna varor som inte finns i sortimentet.
export async function deleteItem(formData: FormData) {
  await requireAdmin();

  const id = whole(formData.get("id"), 2_147_483_647);
  if (id === null) return;

  await getPool().query("DELETE FROM inventory_items WHERE id = $1", [id]);

  revalidatePath("/admin");
}
