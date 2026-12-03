package com.aquasense.api;
import com.aquasense.api.Models.*;
import com.aquasense.core.UsageAnalytics;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api")
public class WaterController {
 private final WaterService service;
 public WaterController(WaterService service) { this.service=service; }
 @GetMapping("/health") public Map<String,String> health() { return Map.of("status","UP","application","AquaSense"); }
 @GetMapping("/locations") public List<Location> locations() { return service.locations(); }
 @PostMapping("/locations") @ResponseStatus(HttpStatus.CREATED)
 public Location addLocation(@RequestBody LocationInput input) { return service.addLocation(input); }
 @PutMapping("/locations/{id}/target") public Location target(@PathVariable long id,@RequestBody TargetInput input) { return service.target(id,input); }
 @PostMapping("/readings") @ResponseStatus(HttpStatus.CREATED)
 public Reading create(@RequestBody ReadingInput input) { return service.save(null,input); }
 @PutMapping("/readings/{id}") public Reading update(@PathVariable long id,@RequestBody ReadingInput input) { return service.save(id,input); }
 @DeleteMapping("/readings/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
 public void delete(@PathVariable long id) { service.delete(id); }
 @GetMapping("/readings") public List<Reading> readings(@RequestParam LocalDate from,@RequestParam LocalDate to,@RequestParam(required=false) Long locationId) { return service.readings(from,to,locationId); }
 @GetMapping("/analytics/daily") public UsageAnalytics.Daily daily(@RequestParam LocalDate date) { return service.history(date,date).get(0); }
 @GetMapping("/analytics/history") public List<UsageAnalytics.Daily> history(@RequestParam LocalDate from,@RequestParam LocalDate to) { return service.history(from,to); }
 @GetMapping("/analytics/locations") public List<LocationSummary> summaries(@RequestParam LocalDate from,@RequestParam LocalDate to) { return service.summaries(from,to); }
}
