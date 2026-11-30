"use client";

import { useEffect, useRef, useState } from "react";
import {
  GOOGLE_FORM_CONFIG,
  isGoogleFormConfigured,
} from "./googleFormConfig";
import { INGREDIENTS, type IngredientId } from "./ingredients";
import PizzaSvg from "./PizzaSvg";
import styles from "./page.module.css";

const EXTRA_CHEESE_HOLD_MS = 500;
const MAX_EXTRA_CHEESE_LAYERS = 20;
const SESSION_SENT_KEY = "scouting_pizza_last_sent";

export interface PizzaOrder {
  name: string;
  toppings: IngredientId[];
  extraCheeseLayers: number;
}

interface StoredSubmission {
  signature: string;
  name: string;
}

function getCanonicalToppings(toppings: IngredientId[]): IngredientId[] {
  const selected = new Set(toppings);
  return INGREDIENTS.filter((item) => selected.has(item.id)).map(
    (item) => item.id
  );
}

function buildOrderSignature(order: PizzaOrder): string {
  return JSON.stringify({
    name: order.name.trim().toLowerCase(),
    toppings: getCanonicalToppings(order.toppings),
    extraCheeseLayers: order.extraCheeseLayers,
  });
}

function buildOrderSummary(order: PizzaOrder): string {
  const toppingLabels = INGREDIENTS.filter((item) =>
    order.toppings.includes(item.id)
  ).map((item) =>
    item.id === "extra-kaas" && order.extraCheeseLayers > 0
      ? `${item.label} (+${order.extraCheeseLayers}x)`
      : item.label
  );

  if (toppingLabels.length === 0) {
    return "Alleen tomatensaus & basiskaas";
  }

  return `Tomatensaus, basiskaas, ${toppingLabels.join(", ")}`;
}

async function submitPizzaOrder(order: PizzaOrder): Promise<"sent" | "demo"> {
  const selectedLabels = INGREDIENTS.filter((item) =>
    order.toppings.includes(item.id)
  ).map((item) => item.label);
  const summary = buildOrderSummary(order);

  if (!isGoogleFormConfigured()) {
    console.info("Google Form nog niet ingesteld; demo-verzending:", {
      ...order,
      selectedLabels,
      summary,
    });
    return "demo";
  }

  const { actionUrl, fields } = GOOGLE_FORM_CONFIG;
  const body = new URLSearchParams();
  body.append(fields.name, order.name);
  for (const label of selectedLabels) {
    body.append(fields.ingredients, label);
  }
  body.append(fields.extraCheeseLayers, String(order.extraCheeseLayers));
  body.append(fields.summary, summary);

  await fetch(actionUrl, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
    },
    body: body.toString(),
  });

  return "sent";
}

export default function PizzaBuilder() {
  const [selectedToppings, setSelectedToppings] = useState<IngredientId[]>([]);
  const [extraCheeseLayers, setExtraCheeseLayers] = useState(0);
  const [customerName, setCustomerName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSent, setLastSent] = useState<StoredSubmission | null>(null);
  const [modalState, setModalState] = useState<{
    order: PizzaOrder;
    mode: "sent" | "demo";
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const cheeseIntervalRef = useRef<number | null>(null);
  const didHoldCheeseRef = useRef(false);

  function stopCheeseHold() {
    if (cheeseIntervalRef.current !== null) {
      window.clearInterval(cheeseIntervalRef.current);
      cheeseIntervalRef.current = null;
    }
  }

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_SENT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredSubmission;
        if (parsed?.signature && parsed?.name) {
          setLastSent(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
    return () => stopCheeseHold();
  }, []);

  useEffect(() => {
    if (!modalState) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalState(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalState]);

  function startCheeseHold(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    stopCheeseHold();
    didHoldCheeseRef.current = false;

    cheeseIntervalRef.current = window.setInterval(() => {
      didHoldCheeseRef.current = true;
      setSelectedToppings((prev) =>
        prev.includes("extra-kaas") ? prev : [...prev, "extra-kaas"]
      );
      setExtraCheeseLayers((prev) =>
        Math.min(prev + 1, MAX_EXTRA_CHEESE_LAYERS)
      );
    }, EXTRA_CHEESE_HOLD_MS);
  }

  function handleIngredientClick(id: IngredientId) {
    if (id === "extra-kaas" && didHoldCheeseRef.current) {
      didHoldCheeseRef.current = false;
      return;
    }

    setSubmitError(null);
    setSelectedToppings((prev) => {
      const exists = prev.includes(id);
      if (id === "extra-kaas" && exists) {
        setExtraCheeseLayers(0);
      }
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  }

  function handleReset() {
    stopCheeseHold();
    setSubmitError(null);
    setSelectedToppings([]);
    setExtraCheeseLayers(0);
  }

  const currentSignature = buildOrderSignature({
    name: customerName,
    toppings: selectedToppings,
    extraCheeseLayers,
  });
  const isDuplicateOfSent =
    lastSent !== null && lastSent.signature === currentSignature;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isSubmitting || isDuplicateOfSent) return;

    const trimmedName = customerName.trim();
    if (!trimmedName) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }

    setNameError(false);
    setSubmitError(null);
    setIsSubmitting(true);

    const order: PizzaOrder = {
      name: trimmedName,
      toppings: getCanonicalToppings(selectedToppings),
      extraCheeseLayers,
    };

    try {
      const mode = await submitPizzaOrder(order);
      const stored: StoredSubmission = {
        signature: buildOrderSignature(order),
        name: order.name,
      };
      setLastSent(stored);
      try {
        window.sessionStorage.setItem(SESSION_SENT_KEY, JSON.stringify(stored));
      } catch {
        // Ignore storage errors.
      }
      setModalState({ order, mode });
    } catch {
      setSubmitError(
        "Versturen mislukt. Controleer je internetverbinding en probeer het opnieuw."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const selectedLabels = INGREDIENTS.filter((item) =>
    modalState?.order.toppings.includes(item.id)
  );

  const submitButtonLabel = isSubmitting
    ? "Bezig met insturen..."
    : isDuplicateOfSent
    ? "✓ Verstuurd"
    : lastSent
    ? "Aangepaste pizza insturen"
    : "Pizza insturen";

  return (
    <div className={styles.page}>
      <div className={styles.awning} aria-hidden="true" />

      <header className={styles.header}>
        <h1 className={styles.title}>Bouw je eigen pizza</h1>
        <span className={styles.baseNote}>
          Altijd met tomatensaus en basiskaas
        </span>
      </header>

      <main className={styles.workspace}>
        <section className={styles.pizzaStage} aria-label="Pizzavoorbeeld">
          <PizzaSvg
            selectedIds={selectedToppings}
            extraCheeseLayers={extraCheeseLayers}
            className={styles.pizzaSvg}
          />
        </section>

        <section className={styles.controlsPanel} aria-label="Ingrediënten kiezen">
          <div className={styles.ingredientGrid}>
            {INGREDIENTS.map((ingredient) => {
              const isSelected = selectedToppings.includes(ingredient.id);
              const isExtraCheese = ingredient.id === "extra-kaas";
              return (
                <button
                  key={ingredient.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleIngredientClick(ingredient.id)}
                  onPointerDown={isExtraCheese ? startCheeseHold : undefined}
                  onPointerUp={isExtraCheese ? stopCheeseHold : undefined}
                  onPointerLeave={isExtraCheese ? stopCheeseHold : undefined}
                  onPointerCancel={isExtraCheese ? stopCheeseHold : undefined}
                  onContextMenu={
                    isExtraCheese ? (e) => e.preventDefault() : undefined
                  }
                  className={`${styles.ingredientCard} ${
                    isSelected ? styles.ingredientCardSelected : ""
                  }`}
                >
                  {isSelected && (
                    <span className={styles.checkBadge} aria-hidden="true">
                      {isExtraCheese && extraCheeseLayers > 0
                        ? `✓ +${extraCheeseLayers}`
                        : "✓"}
                    </span>
                  )}
                  <span className={styles.ingredientIcon}>
                    {ingredient.renderIcon()}
                  </span>
                  <span className={styles.ingredientLabel}>
                    {ingredient.label}
                  </span>
                </button>
              );
            })}
          </div>

          <form className={styles.orderBox} onSubmit={handleSubmit} noValidate>
            <div className={styles.nameField}>
              <label htmlFor="pizza-name" className={styles.nameLabel}>
                Jouw naam
              </label>
              <input
                ref={nameInputRef}
                id="pizza-name"
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  setSubmitError(null);
                  if (nameError && e.target.value.trim()) {
                    setNameError(false);
                  }
                }}
                placeholder="Bijv. Sam"
                maxLength={40}
                className={styles.nameInput}
              />
              {nameError && (
                <p className={styles.nameError} role="alert">
                  Vul eerst je naam in!
                </p>
              )}
            </div>

            {lastSent && (
              <p className={styles.sentBanner} role="status">
                {isDuplicateOfSent
                  ? `✓ Je pizza voor ${lastSent.name} is al verstuurd! Pas iets aan als je een wijziging wilt sturen.`
                  : `Je hebt al een pizza voor ${lastSent.name} verstuurd. Wil je deze aangepaste pizza toch sturen?`}
              </p>
            )}

            {submitError && (
              <p className={styles.nameError} role="alert">
                {submitError}
              </p>
            )}

            <div className={styles.actionRow}>
              <button
                type="button"
                onClick={handleReset}
                disabled={selectedToppings.length === 0 || isSubmitting}
                className={styles.resetButton}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                Opnieuw
              </button>

              <button
                type="submit"
                disabled={isSubmitting || isDuplicateOfSent}
                className={styles.submitButton}
              >
                {submitButtonLabel}
              </button>
            </div>
          </form>
        </section>
      </main>

      {modalState && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalState(null);
            }
          }}
        >
          <div className={styles.modalCard}>
            <h2 id="modal-title" className={styles.modalTitle}>
              Bedankt, {modalState.order.name}!
            </h2>
            <p className={styles.modalSubtitle}>
              {modalState.mode === "sent"
                ? "Je pizza is verstuurd!"
                : "Je pizza is klaargezet! (Vul nog de Google Form-gegevens in.)"}
            </p>

            <PizzaSvg
              selectedIds={modalState.order.toppings}
              extraCheeseLayers={modalState.order.extraCheeseLayers}
              className={styles.modalPizza}
            />

            <ul className={styles.summaryList}>
              <li className={styles.summaryChip}>Tomatensaus &amp; basiskaas</li>
              {selectedLabels.map((item) => (
                <li key={item.id} className={styles.summaryChip}>
                  {item.id === "extra-kaas" &&
                  modalState.order.extraCheeseLayers > 0
                    ? `${item.label} (+${modalState.order.extraCheeseLayers}x)`
                    : item.label}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setModalState(null)}
              className={styles.modalCloseButton}
            >
              Sluiten
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
