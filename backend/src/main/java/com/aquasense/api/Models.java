package com.aquasense.api;
import java.math.BigDecimal;
import java.time.LocalDate;
import com.aquasense.core.UsageAnalytics;
public final class Models {
 private Models() {}
 public record Location(long id, String name, BigDecimal targetLitres) {}
 public record LocationInput(String name, BigDecimal targetLitres) {}
 public record TargetInput(BigDecimal targetLitres) {}
 public record ReadingInput(LocalDate date, Long locationId, BigDecimal usageLitres) {}
 public record Reading(long id, LocalDate date, long locationId, String location, BigDecimal usageLitres,
   BigDecimal targetLitres, UsageAnalytics.Assessment assessment) {}
 public record LocationSummary(long locationId, String location, BigDecimal targetLitres, BigDecimal totalLitres,
   BigDecimal averageLitresPerRecordedDay, int recordedDays, int excessDays) {}
}
