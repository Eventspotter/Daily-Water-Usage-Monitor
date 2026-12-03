package com.aquasense;
import com.aquasense.core.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
class UsageAnalyticsTest {
 @Test void dailyTotalsUseOnlyReportingLocationsAndRequestedDate() {
  var day=LocalDate.of(2020,1,1); var analytics=new UsageAnalytics();
  var readings=List.of(new WaterReading(1,day,new BigDecimal("100.25"),1),
   new WaterReading(2,day,new BigDecimal("200.50"),2),
   new WaterReading(3,day.minusDays(1),new BigDecimal("999"),1));
  var result=analytics.daily(day,readings);
  assertEquals(new BigDecimal("300.75"),result.totalLitres());
  assertEquals(new BigDecimal("150.38"),result.averageLitresPerReportingLocation());
  assertEquals(2,result.reportingLocations());
 }
 @Test void equalityAndEmptyDataAreNotExcess() {
  var analytics=new UsageAnalytics();
  assertFalse(analytics.assess(new BigDecimal("100"),new BigDecimal("100")).excess());
  assertEquals(new BigDecimal("0.00"),analytics.daily(LocalDate.of(2020,1,1),List.of()).averageLitresPerReportingLocation());
 }
 @Test void invalidAmountsAndRangesAreRejected() {
  assertThrows(IllegalArgumentException.class,()->Rules.amount(new BigDecimal("-0.01"),true));
  assertThrows(IllegalArgumentException.class,()->Rules.amount(BigDecimal.ZERO,false));
  assertThrows(IllegalArgumentException.class,()->Rules.amount(new BigDecimal("0.001"),true));
  var day=LocalDate.of(2020,1,1);
  assertThrows(IllegalArgumentException.class,()->Rules.range(day,day.minusDays(1)));
 }
}
