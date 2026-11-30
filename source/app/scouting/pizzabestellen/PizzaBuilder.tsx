"use client";

import { useEffect, useRef, useState } from "react";
import { INGREDIENTS, type IngredientId } from "./ingredients";
import PizzaSvg from "./PizzaSvg";
import styles from "./page.module.css";

const EXTRA_CHEESE_HOLD_MS = 500;
const MAX_EXTRA_CHEESE_LAYERS = 20;

export interface PizzaOrder {
  name: string;
  toppings: IngredientId[];
  extraCheeseLayers: number;
}

/**
 * Placeholder for future submit logic (e.g. Google Form, Formspree, or API).
 */
function submitPizzaOrder(order: PizzaOrder) {
  console.info("Pizza bestelling klaar om te versturen:", order);
}

export default function PizzaBuilder() {
  const [selectedToppings, setSelectedToppings] = useState<IngredientId[]>([]);
  const [extraCheeseLayers, setExtraCheeseLayers] = useState(0);
  const [customerName, setCustomerName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<PizzaOrder | null>(null);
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
    return () => stopCheeseHold();
  }, []);

  useEffect(() => {
    if (!submittedOrder) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSubmittedOrder(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [submittedOrder]);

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
    setSelectedToppings([]);
    setExtraCheeseLayers(0);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmedName = customerName.trim();
    if (!trimmedName) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }

    setNameError(false);
    const order: PizzaOrder = {
      name: trimmedName,
      toppings: selectedToppings,
      extraCheeseLayers,
    };
    submitPizzaOrder(order);
    setSubmittedOrder(order);
  }

  const selectedLabels = INGREDIENTS.filter((item) =>
    submittedOrder?.toppings.includes(item.id)
  );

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

            <div className={styles.actionRow}>
              <button
                type="button"
                onClick={handleReset}
                disabled={selectedToppings.length === 0}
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

              <button type="submit" className={styles.submitButton}>
                Pizza insturen
              </button>
            </div>
          </form>
        </section>
      </main>

      {submittedOrder && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSubmittedOrder(null);
            }
          }}
        >
          <div className={styles.modalCard}>
            <h2 id="modal-title" className={styles.modalTitle}>
              Pizza van {submittedOrder.name}
            </h2>
            <p className={styles.modalSubtitle}>
              Je pizza is klaargezet! (Versturen koppelen we later.)
            </p>

            <PizzaSvg
              selectedIds={submittedOrder.toppings}
              extraCheeseLayers={submittedOrder.extraCheeseLayers}
              className={styles.modalPizza}
            />

            <ul className={styles.summaryList}>
              <li className={styles.summaryChip}>Tomatensaus &amp; basiskaas</li>
              {selectedLabels.map((item) => (
                <li key={item.id} className={styles.summaryChip}>
                  {item.id === "extra-kaas" &&
                  submittedOrder.extraCheeseLayers > 0
                    ? `${item.label} (+${submittedOrder.extraCheeseLayers}x)`
                    : item.label}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setSubmittedOrder(null)}
              className={styles.modalCloseButton}
            >
              Nog aanpassen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
