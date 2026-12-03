package com.aquasense.core;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Objects;
/** A daily consumption total, not a cumulative meter counter. */
public final class WaterReading {
 private final long id;
 private final LocalDate date;
 private final BigDecimal usageLitres;
 private final long locationId;
 public WaterReading(long id, LocalDate date, BigDecimal usageLitres, long locationId) {
  this.id = id; this.date = Objects.requireNonNull(date, "Date is required");
  this.usageLitres = Rules.amount(usageLitres, true); this.locationId = locationId;
  if (locationId <= 0) throw new IllegalArgumentException("Location ID must be positive");
 }
 public long getId() { return id; }
 public LocalDate getDate() { return date; }
 public BigDecimal getUsageLitres() { return usageLitres; }
 public long getLocationId() { return locationId; }
}
