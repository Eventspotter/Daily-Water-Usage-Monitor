package com.aquasense.api;
import com.aquasense.api.Models.*;
import com.aquasense.core.*;
import com.aquasense.data.WaterRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import static org.springframework.http.HttpStatus.NOT_FOUND;
@Service
@Transactional
public class WaterService {
 private final WaterRepository repository;
 private final UsageAnalytics analytics = new UsageAnalytics();
 public WaterService(WaterRepository repository) { this.repository = repository; }
 public List<Location> locations() { return repository.locations(); }
 public Location location(long id) { return locations().stream().filter(l -> l.id()==id).findFirst().orElseThrow(() -> new ResponseStatusException(NOT_FOUND,"Location not found")); }
 public Location addLocation(LocationInput input) {
  String name = Rules.name(input.name()); BigDecimal target = Rules.amount(input.targetLitres(),false);
  return location(repository.addLocation(name,Rules.key(name),target));
 }
 public Location target(long id, TargetInput input) {
  BigDecimal target = Rules.amount(input.targetLitres(),false);
  if(repository.target(id,target)==0) throw new ResponseStatusException(NOT_FOUND,"Location not found");
  return location(id);
 }
 public Reading save(Long id, ReadingInput input) {
  Rules.date(input.date(),LocalDate.now(ZoneId.of("Asia/Kolkata")));
  if (input.locationId()==null) throw new IllegalArgumentException("Location ID is required");
  Location location = location(input.locationId()); BigDecimal usage = Rules.amount(input.usageLitres(),true);
  if(id==null) id=repository.addReading(input.date(),location.id(),usage);
  else if(repository.updateReading(id,input.date(),location.id(),usage)==0) throw new ResponseStatusException(NOT_FOUND,"Reading not found");
  return view(new WaterReading(id,input.date(),usage,location.id()),location);
 }
 public void delete(long id) { if(repository.deleteReading(id)==0) throw new ResponseStatusException(NOT_FOUND,"Reading not found"); }
 private Reading view(WaterReading r, Location l) {
  return new Reading(r.getId(),r.getDate(),l.id(),l.name(),r.getUsageLitres(),l.targetLitres(),analytics.assess(r.getUsageLitres(),l.targetLitres()));
 }
 public List<Reading> readings(LocalDate from, LocalDate to, Long locationId) {
  Rules.range(from,to); if(locationId!=null) location(locationId);
  var locations = locations().stream().collect(java.util.stream.Collectors.toMap(Location::id,l->l));
  return repository.readings(from,to).stream().filter(r -> locationId==null || r.getLocationId()==locationId)
   .map(r -> view(r,locations.get(r.getLocationId()))).toList();
 }
 public List<UsageAnalytics.Daily> history(LocalDate from, LocalDate to) {
  Rules.range(from,to); var readings = repository.readings(from,to);
  return from.datesUntil(to.plusDays(1)).map(d -> analytics.daily(d,readings)).toList();
 }
 public List<LocationSummary> summaries(LocalDate from, LocalDate to) {
  Rules.range(from,to); var readings = repository.readings(from,to);
  return locations().stream().map(l -> {
   var local = readings.stream().filter(r -> r.getLocationId()==l.id()).toList();
   BigDecimal total=local.stream().map(WaterReading::getUsageLitres).reduce(new BigDecimal("0.00"),BigDecimal::add);
   BigDecimal average=local.isEmpty() ? new BigDecimal("0.00") : total.divide(BigDecimal.valueOf(local.size()),2,RoundingMode.HALF_UP);
   int excess=(int)local.stream().filter(r -> analytics.assess(r.getUsageLitres(),l.targetLitres()).excess()).count();
   return new LocationSummary(l.id(),l.name(),l.targetLitres(),total,average,local.size(),excess);
  }).toList();
 }
}
