package com.aquasense.core;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.Locale;
public final class Rules {
 private Rules() {}
 public static BigDecimal amount(BigDecimal amount, boolean allowZero) {
  if (amount == null || amount.signum() < 0 || (!allowZero && amount.signum() == 0)
      || amount.compareTo(new BigDecimal("9999999999.99")) > 0)
   throw new IllegalArgumentException("Litres must be " + (allowZero ? "non-negative" : "positive") + " and at most 9999999999.99");
  try { return amount.setScale(2, RoundingMode.UNNECESSARY); }
  catch (ArithmeticException ex) { throw new IllegalArgumentException("Litres support at most two decimal places"); }
 }
 public static String name(String name) {
  if (name == null || name.isBlank() || name.strip().length() > 80)
   throw new IllegalArgumentException("Location name must contain 1 to 80 characters");
  return name.strip().replaceAll("\\s+", " ");
 }
 public static String key(String name) { return name(name).toLowerCase(Locale.ROOT); }
 public static void date(LocalDate date, LocalDate today) {
  if (date == null || date.isAfter(today)) throw new IllegalArgumentException("Date is required and cannot be in the future");
 }
 public static void range(LocalDate from, LocalDate to) {
  if (from == null || to == null || from.isAfter(to) || java.time.temporal.ChronoUnit.DAYS.between(from,to) > 365)
   throw new IllegalArgumentException("Use an ordered date range of at most 366 days");
 }
}
