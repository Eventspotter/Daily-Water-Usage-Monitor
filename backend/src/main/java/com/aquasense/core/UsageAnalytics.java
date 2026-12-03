package com.aquasense.core;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
public final class UsageAnalytics {
 public record Assessment(boolean excess, BigDecimal excessLitres, BigDecimal percentOfTarget, String warning) {}
 public record Daily(LocalDate date, BigDecimal totalLitres, BigDecimal averageLitresPerReportingLocation, int reportingLocations) {}
 public Assessment assess(BigDecimal usage, BigDecimal target) {
  Rules.amount(usage,true); Rules.amount(target,false);
  BigDecimal excess = usage.subtract(target).max(BigDecimal.ZERO).setScale(2);
  boolean high = excess.signum() > 0;
  return new Assessment(high, excess, usage.multiply(new BigDecimal("100")).divide(target,2,RoundingMode.HALF_UP),
    high ? "Usage exceeds the configured daily target" : null);
 }
 public Daily daily(LocalDate date, List<WaterReading> readings) {
  var matching = readings.stream().filter(r -> r.getDate().equals(date)).toList();
  BigDecimal total = matching.stream().map(WaterReading::getUsageLitres).reduce(BigDecimal.ZERO, BigDecimal::add).setScale(2);
  BigDecimal average = matching.isEmpty() ? new BigDecimal("0.00") : total.divide(BigDecimal.valueOf(matching.size()),2,RoundingMode.HALF_UP);
  return new Daily(date,total,average,matching.size());
 }
}
