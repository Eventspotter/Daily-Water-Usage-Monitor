import com.aquasense.core.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
public class CoreChecks {
 private static int checks;
 private static BigDecimal n(String value) { return new BigDecimal(value); }
 private static void check(boolean condition, String message) {
  checks++; if(!condition) throw new AssertionError(message);
 }
 private static void rejects(Runnable action) {
  checks++; try { action.run(); } catch(IllegalArgumentException ex) { return; }
  throw new AssertionError("Expected invalid input rejection");
 }
 public static void main(String[] args) {
  var analytics=new UsageAnalytics(); var date=LocalDate.of(2026,12,1);
  var readings=List.of(new WaterReading(1,date,n("100.25"),1),new WaterReading(2,date,n("200.50"),2),new WaterReading(3,date.minusDays(1),n("999"),1));
  var daily=analytics.daily(date,readings);
  check(daily.totalLitres().compareTo(n("300.75"))==0,"Daily total excludes other dates");
  check(daily.averageLitresPerReportingLocation().compareTo(n("150.38"))==0,"Rounded average");
  check(daily.reportingLocations()==2,"Reporting locations");
  check(analytics.daily(date.plusDays(1),readings).totalLitres().signum()==0,"Empty total");
  check(analytics.daily(date.plusDays(1),readings).averageLitresPerReportingLocation().signum()==0,"Empty average");
  check(!analytics.assess(n("100"),n("100")).excess(),"Equal target is not excess");
  check(!analytics.assess(n("0"),n("100")).excess(),"Zero usage allowed");
  var excess=analytics.assess(n("136"),n("100"));
  check(excess.excess() && excess.excessLitres().compareTo(n("36"))==0,"Excess litres");
  check(excess.percentOfTarget().compareTo(n("136.00"))==0,"Percentage of target");
  check(excess.warning()!=null,"Warning present");
  check(Rules.key("  Hostel   A  ").equals("hostel a"),"Normalized names");
  check(Rules.amount(n("9999999999.99"),true).compareTo(n("9999999999.99"))==0,"Maximum accepted");
  rejects(() -> Rules.amount(n("-1"),true));
  rejects(() -> Rules.amount(n("0"),false));
  rejects(() -> Rules.amount(n("1.001"),true));
  rejects(() -> Rules.amount(n("10000000000"),true));
  rejects(() -> Rules.amount(null,true));
  rejects(() -> Rules.name("  "));
  rejects(() -> Rules.name("a".repeat(81)));
  rejects(() -> Rules.date(date.plusDays(1),date));
  rejects(() -> Rules.date(null,date));
  rejects(() -> Rules.range(date,date.minusDays(1)));
  rejects(() -> Rules.range(date,date.plusDays(366)));
  rejects(() -> new WaterReading(1,date,n("10"),0));
  Rules.range(date,date.plusDays(365)); checks++;
  Rules.date(date,date); checks++;
  System.out.println("PASS: " + checks + " core checks");
 }
}
